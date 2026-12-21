/* 端到端页面测试（jsdom）：身份 → 首页 → 答题 → 成绩 → 教师端
 * 运行：NODE_PATH=<jsdom 所在 node_modules> node tools/test-e2e.js
 */
const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');
const ROOT = path.resolve(__dirname, '..');
const vc = new VirtualConsole();
vc.on('jsdomError', e => console.log('!! JSDOM ERROR:', e.message, (e.detail && e.detail.stack || '').slice(0, 600)));
vc.on('error', (...a) => console.log('!! CONSOLE ERROR:', ...a));
const bank = require('./bank.source.js');
const advExtra = require('./adv.extra.js');
const solutions = {};
bank.weeks.forEach(w => w.problems.forEach(p => { if (p.solution) solutions[p.id] = p.solution; }));
Object.keys(advExtra).forEach(w => advExtra[w].forEach(p => { if (p.solution) solutions[p.id] = p.solution; }));

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const dom = new JSDOM(html, { runScripts: 'outside-only', url: 'http://localhost/cpp-oj/', pretendToBeVisual: true, virtualConsole: vc });
const win = dom.window, doc = win.document;
win.addEventListener('unhandledrejection', e => console.log('!! UNHANDLED REJECTION:', e.reason && (e.reason.stack || e.reason.message)));

// 浏览器全局补齐（jsdom 缺少的部分）
win.TextDecoder = TextDecoder;
win.atob = s => Buffer.from(s, 'base64').toString('binary');
win.scrollTo = () => {};
win.confirm = () => true;
delete win.Worker;   // 走判题降级路径
win.fetch = function () { return Promise.reject(new Error('offline-test')); };  // jsdom 无 fetch，云同步走离线分支
['vendor/jscpp.js', 'js/data.js', 'js/hash.js', 'js/roster.js', 'js/answers.js', 'js/secure.js', 'js/judge.js',
  'js/store.js', 'js/cloud-config.js', 'js/cloud.js']
  .forEach(f => win.eval(fs.readFileSync(path.join(ROOT, f), 'utf8')));
// 注入测试用名单（覆盖真实名单：真实学生不应出现在测试数据里）
win.eval('window.OJ_ROSTER = {v:3, h:[window.OJHash.of("测试同学",1,12), window.OJHash.of("机房同学",2,5)]};');
win.eval(fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8'));

let pass = 0, fail = 0;
function assert(name, cond, extra) {
  if (cond) { console.log('  ✓ ' + name); pass++; }
  else { console.log('  ✗ ' + name + (extra ? '  → ' + extra : '')); fail++; }
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
function click(sel) { const e = doc.querySelector(sel); if (!e) throw new Error('找不到元素: ' + sel); e.click(); }
// 设置 hash 后等待 jsdom 自己的 hashchange 也派发完，避免提交过程中页面被二次渲染
async function hash(h) {
  win.location.hash = h;
  win.dispatchEvent(new win.HashChangeEvent('hashchange'));
  await sleep(30);
}

(async function () {
  console.log('\n[1] 首次进入：身份登记');
  assert('弹出身份登记', doc.querySelector('#modal').classList.contains('show'));
  assert('名单不含明文姓名', !JSON.stringify(win.OJ_ROSTER).includes('测试同学'));
  assert('显示站点标题', doc.body.textContent.includes('信息科技C++ OJ'));
  assert('登录框为姓名/班级/学号三栏', !!doc.querySelector('#identity-form [name=klassNo]') && !!doc.querySelector('#identity-form [name=no]') && !doc.querySelector('#identity-form [name=klass]'));
  assert('班级是数字输入框', doc.querySelector('#identity-form [name=klassNo]').type === 'number');
  const gs = doc.querySelector('#identity-form [name=grade]');
  assert('登录框有年级下拉', !!gs && gs.tagName === 'SELECT');
  assert('年级下拉六个选项', gs && gs.options.length === 6, gs && gs.options.length);
  assert('年级选项齐全', gs && ['初2029级', '初2028级', '初2027级', '高2029级', '高2028级', '高2027级'].every(function (g) { return Array.from(gs.options).some(function (o) { return o.value === g; }); }));
  assert('年级默认初2029级', gs && gs.value === '初2029级', gs && gs.value);
  const form = doc.querySelector('#identity-form');
  // 名单校验：姓名 + 班号 + 学号 三者命中同一摘要才放行
  form.querySelector('[name=name]').value = '路人甲';
  form.querySelector('[name=klassNo]').value = '1';
  form.querySelector('[name=no]').value = '12';
  form.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  assert('名单外姓名被拒绝', doc.querySelector('#modal').classList.contains('show') && !win.OJStore.current());
  form.querySelector('[name=name]').value = '测试同学';
  form.querySelector('[name=no]').value = '99';
  form.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  assert('学号填错被拒绝', doc.querySelector('#modal').classList.contains('show') && !win.OJStore.current());
  form.querySelector('[name=klassNo]').value = '2';
  form.querySelector('[name=no]').value = '12';
  form.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  assert('班级填错被拒绝', doc.querySelector('#modal').classList.contains('show') && !win.OJStore.current());
  form.querySelector('[name=klassNo]').value = '1';
  form.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  assert('名单内三项一致登录成功', win.OJStore.current() && win.OJStore.current().name === '测试同学');
  assert('登录后身份弹窗关闭', !doc.querySelector('#modal').classList.contains('show'));
  assert('顶栏显示姓名', doc.querySelector('.user-btn').textContent.includes('测试同学'));
  assert('学生端顶栏不可切换身份', !doc.querySelector('[data-act=identity]'));
  assert('学生端姓名是不可点文本', doc.querySelector('.user-static') && !doc.querySelector('.user-static').hasAttribute('data-act'));
  assert('学生端退出是独立按钮', !!doc.querySelector('.exit-btn[data-act=logout]'));

  console.log('\n[2] 首页：16 周卡片');
  assert('渲染 16 张周卡片', doc.querySelectorAll('.week-card').length === 16, String(doc.querySelectorAll('.week-card').length));
  assert('期中/期末测评标记', doc.querySelectorAll('.week-card.exam').length === 2);
  assert('显示 2340 分（含进阶）', doc.body.textContent.includes('2340'));

  console.log('\n[3] 周详情：基础任务与进阶挑战');
  await hash('#/week/1');
  assert('第 1 周 7 道题（4 基础 + 3 进阶）', doc.querySelectorAll('.prob-row').length === 7);
  assert('有基础任务区', doc.body.textContent.includes('基础任务'));
  assert('有进阶挑战区', doc.body.textContent.includes('进阶挑战'));
  assert('进阶挑战标注逐题解锁', doc.body.textContent.includes('逐题解锁'));
  assert('3 道题带进阶标签', doc.querySelectorAll('.adv-tag').length === 3);
  assert('a1 可点，a2/a3 锁定', doc.querySelectorAll('.prob-row.locked').length === 2, String(doc.querySelectorAll('.prob-row.locked').length));
  assert('锁定题显示未解锁', doc.querySelectorAll('.pr-lock').length === 2);
  assert('显示本周知识点', doc.body.textContent.includes('main() 是程序入口'));

  console.log('\n[3.2] 进阶题直接访问拦截');
  await hash('#/problem/w1-a2');
  assert('未解锁进阶题不显示答题区', !doc.querySelector('#code-editor'));
  assert('提示完成上一道后解锁', doc.body.textContent.includes('完成上一道进阶挑战后解锁'));
  assert('提供返回本周入口', !!doc.querySelector('a[href="#/week/1"]'));

  console.log('\n[3.5] 进阶编程题提交');
  await hash('#/problem/w1-a1');
  assert('进阶题页面有进阶标签', doc.querySelectorAll('.adv-tag').length === 1);

  // 编辑器增强：工具栏按钮、状态栏、括号补全、草稿保存
  assert('编辑器有字号/全屏按钮', !!doc.querySelector('[data-act=font-plus]') && !!doc.querySelector('[data-act=font-minus]') && !!doc.querySelector('[data-act=editor-full]'));
  assert('编辑器有行列状态栏', !!doc.querySelector('#editor-status') && doc.querySelector('#editor-status').textContent.includes('行'));
  const ed = doc.querySelector('#code-editor');
  ed.value = ''; ed.selectionStart = ed.selectionEnd = 0;
  ed.dispatchEvent(new win.KeyboardEvent('keydown', { key: '(', bubbles: true, cancelable: true }));
  assert('输入左括号自动补全右括号', ed.value === '()' && ed.selectionStart === 1, JSON.stringify(ed.value));
  ed.value = ''; ed.selectionStart = ed.selectionEnd = 0;
  ed.dispatchEvent(new win.KeyboardEvent('keydown', { key: '{', bubbles: true, cancelable: true }));
  assert('输入左花括号自动补全', ed.value === '{}');
  click('[data-act=editor-full]');
  assert('全屏按钮生效', doc.querySelector('#editor-wrap').classList.contains('fullscreen'));
  click('[data-act=editor-full]');
  assert('再点全屏退出', !doc.querySelector('#editor-wrap').classList.contains('fullscreen'));
  ed.value = 'int x;'; ed.dispatchEvent(new win.Event('input', { bubbles: true }));
  assert('草稿自动保存到本机', win.localStorage.getItem('cpp_draft_w1-a1') === 'int x;');

  doc.querySelector('#code-editor').value = solutions['w1-a1'];
  click('[data-act=submit]');
  await sleep(1600);
  const advRp = doc.querySelector('#result-area').textContent;
  assert('进阶题判为 AC', advRp.includes('AC'), advRp.slice(0, 160));
  assert('进阶题满分', win.OJStore.current().submissions['w1-a1'].bestScore === 30);

  console.log('\n[3.6] 做一题解锁一题');
  await hash('#/week/1');
  assert('a1 通过后 a2 解锁', doc.querySelectorAll('.prob-row.locked').length === 1, String(doc.querySelectorAll('.prob-row.locked').length));
  assert('仅剩 a3 显示未解锁', doc.querySelectorAll('.pr-lock').length === 1);
  await hash('#/problem/w1-a3');
  assert('a3 仍被拦截', !doc.querySelector('#code-editor') && doc.body.textContent.includes('完成上一道进阶挑战后解锁'));
  await hash('#/problem/w1-a2');
  assert('a2 已可正常作答', !!doc.querySelector('#code-editor'));

  console.log('\n[3.8] 题目内容禁止复制');
  assert('题干容器带 no-copy', !!doc.querySelector('.pc-desc.no-copy'));
  assert('周页知识点带 no-copy', !!(await hash('#/week/1'), doc.querySelector('.knowledge.no-copy')));
  await hash('#/problem/w1-1');
  assert('选项区带 no-copy', !!doc.querySelector('.options.no-copy'));
  const copyEvt = new win.Event('copy', { bubbles: true, cancelable: true });
  doc.querySelector('.pc-desc').dispatchEvent(copyEvt);
  assert('题干复制被拦截', copyEvt.defaultPrevented);
  await hash('#/problem/w1-a1');
  const editEvt = new win.Event('copy', { bubbles: true, cancelable: true });
  doc.querySelector('#code-editor').dispatchEvent(editEvt);
  assert('代码编辑区复制放行', !editEvt.defaultPrevented);
  await hash('#/problem/w1-1');

  console.log('\n[4] 单选题提交（正确）');
  assert('渲染 4 个选项', doc.querySelectorAll('.option').length === 4);
  const firstOpt = doc.querySelector('.option');
  assert('选项内勾选框在字母左侧', firstOpt.children[0].tagName === 'INPUT' && firstOpt.children[1].classList.contains('opt-key') && firstOpt.children[2].textContent.length > 0, Array.from(firstOpt.children).map(x => x.tagName + '.' + x.className).join(' | '));
  const tryB = doc.querySelector('input[name=answer][value="1"]');
  tryB.checked = true; tryB.dispatchEvent(new win.Event('change', { bubbles: true }));
  assert('选 B 后只有 B 高亮', doc.querySelectorAll('.option')[1].classList.contains('selected') && !doc.querySelectorAll('.option')[0].classList.contains('selected'));
  const opt = doc.querySelector('input[name=answer][value="0"]');
  opt.checked = true; opt.dispatchEvent(new win.Event('change', { bubbles: true }));
  click('[data-act=submit]');
  await sleep(200);
  assert('结果面板显示 AC', (doc.querySelector('#result-area') || {}).textContent?.includes('AC'));
  assert('得分 10 分', (doc.querySelector('#result-area') || {}).textContent?.includes('10 / 10'));
  assert('成绩已写入本地存储', win.OJStore.current().submissions['w1-1'].bestScore === 10);

  console.log('\n[5] 单选题提交（错误，取历史最高分）');
  const opt2 = doc.querySelector('input[name=answer][value="1"]');
  opt2.checked = true;
  click('[data-act=submit]');
  await sleep(150);
  assert('重复提交不掉分', win.OJStore.current().submissions['w1-1'].bestScore === 10);

  console.log('\n[6] 编程题提交（标准答案 → AC）');
  await hash('#/problem/w2-4');
  assert('渲染代码编辑器', !!doc.querySelector('#code-editor'));
  doc.querySelector('#code-editor').value = solutions['w2-4'];
  click('[data-act=submit]');
  await sleep(1600);
  const rp = doc.querySelector('#result-area').textContent;
  assert('编程题判为 AC', rp.includes('AC'), rp.slice(0, 160));
  assert('4 个测试点全通过', rp.includes('4/4'), rp.slice(0, 160));
  assert('累计 60 分（含进阶 30）', win.OJStore.current().submissions['w2-4'].bestScore === 20 && win.OJStore.progress(win.OJStore.current()).score === 60);

  console.log('\n[6.5] 自测输入占位提示跟随当前题示例');
  await hash('#/problem/w3-4');
  const ri = doc.querySelector('#run-input');
  assert('自测输入框存在', !!ri);
  assert('占位提示使用本题示例输入 123', ri && ri.getAttribute('placeholder') === '123', ri && ri.getAttribute('placeholder'));
  assert('标签标注示例 123', /示例：\s*123/.test(doc.querySelector('.self-run-box').textContent));
  assert('不再写死 3 5', !(ri && ri.getAttribute('placeholder') === '3 5'));

  console.log('\n[7] 测评周：隐藏详细反馈');
  await hash('#/problem/w8-5');
  doc.querySelector('#code-editor').value = '#include <iostream>\nusing namespace std;\nint main(){ cout<<999<<endl; return 0; }';
  click('[data-act=submit]');
  await sleep(1400);
  assert('测评模式提示', doc.querySelector('#result-area').textContent.includes('测评模式'));
  assert('不显示测试点期望输出', !doc.querySelector('#result-area').textContent.includes('期望输出'));

  console.log('\n[8] 成绩页与排行榜');
  await hash('#/progress');
  assert('成绩页显示累计得分', doc.body.textContent.includes('累计得分'));
  assert('列出未满分题目', doc.body.textContent.includes('未满分'));
  await hash('#/board');
  // 注入一名别班学生，验证排行榜只看本班
  const meId = win.OJStore.current().id;
  win.OJStore.ensureStudent('别班同学', '初一(2)班 5号', 5);
  win.OJStore.switchStudent(meId);
  await hash('#/home'); await hash('#/board');
  assert('标题为本班排行', doc.body.textContent.includes('本班排行'));
  assert('排行榜含本班学生', doc.querySelector('.table').textContent.includes('测试同学'));
  assert('排行榜不含别班学生', !doc.querySelector('.table').textContent.includes('别班同学'));
  const bClassCells = Array.from(doc.querySelectorAll('.table tbody tr td:nth-child(3)')).map(function (td) { return td.textContent.trim(); });
  assert('排行榜班级列不带学号', bClassCells.length > 0 && bClassCells.every(function (x) { return !/\d+\s*号/.test(x); }), bClassCells.join(' | '));

  console.log('\n[9] 学生端退出登录');
  win.confirm = () => false;
  doc.querySelector('[data-act=logout]').click();
  assert('取消确认时不退出', !!win.OJStore.current());
  win.confirm = () => true;
  doc.querySelector('[data-act=logout]').click();
  assert('退出后回到身份登记', doc.querySelector('#identity-form') && doc.querySelector('#modal').classList.contains('show'));
  assert('退出后当前身份清空', !win.OJStore.current());
  assert('学生退出后无切换名单', !doc.querySelector('.identity-existing'));
  const again = doc.querySelector('#identity-form');
  again.querySelector('[name=name]').value = '测试同学';
  again.querySelector('[name=klassNo]').value = '1';
  again.querySelector('[name=no]').value = '12';
  again.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  assert('重新登录成功且复用原学生记录', win.OJStore.current() && win.OJStore.current().name === '测试同学' && win.OJStore.data.students.length >= 1, String(win.OJStore.data.students.length));
  assert('重新登录后成绩仍在', win.OJStore.progress(win.OJStore.current()).score > 0, String(win.OJStore.progress(win.OJStore.current()).score));

  console.log('\n[9.5] 严格白名单：名单外班级/错误学号一律拒绝');
  doc.querySelector('[data-act=logout]').click();
  const third = doc.querySelector('#identity-form');
  // 名单外班级：拒绝
  third.querySelector('[name=name]').value = '新班同学';
  third.querySelector('[name=klassNo]').value = '3';
  third.querySelector('[name=no]').value = '8';
  third.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  assert('名单外班号被拒绝', !win.OJStore.current());
  // 名单内班级但学号错误：拒绝
  third.querySelector('[name=name]').value = '名单外';
  third.querySelector('[name=klassNo]').value = '1';
  third.querySelector('[name=no]').value = '999';
  third.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  assert('名单内班级错误学号被拒绝', !win.OJStore.current());
  // 注：名单内正确身份放行已在 [1] 覆盖；名单外学生由教师端 CSV 导入制造（不受登录白名单限制）
  // 换回测试同学，供后续教师端测试使用
  const back = doc.querySelector('#identity-form');
  back.querySelector('[name=name]').value = '测试同学';
  back.querySelector('[name=klassNo]').value = '1';
  back.querySelector('[name=no]').value = '12';
  back.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  assert('换回测试同学', win.OJStore.current() && win.OJStore.current().name === '测试同学');

  console.log('\n[10] 教师端');
  // 学生端没有教师入口，直连 #/teacher 也会回到课程；必须用 admin/0/0 登录
  doc.querySelector('[data-act=logout]').click();
  const teacherEntry = doc.querySelector('#identity-form');
  teacherEntry.querySelector('[name=name]').value = 'admin';
  teacherEntry.querySelector('[name=klassNo]').value = '0';
  teacherEntry.querySelector('[name=no]').value = '0';
  teacherEntry.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  await sleep(20);
  assert('学生直连 #/teacher 不显示教师登录', !!(await hash('#/teacher'), doc.querySelector('#teacher-login, #teacher-setup')));
  assert('admin/0/0 进入教师端', !!doc.querySelector('#teacher-setup'));
  assert('发布数据不含教师密码', !('teacherPassword' in win.OJ_DATA.meta));
  assert('首次进入要求设置本机密码', !!doc.querySelector('#teacher-setup [name=pwd2]'));
  const setup = doc.querySelector('#teacher-setup');
  setup.querySelector('[name=pwd]').value = 'cqbz2026';
  setup.querySelector('[name=pwd2]').value = 'cqbz2026';
  setup.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  await sleep(20);
  assert('进入教师端设置页', doc.body.textContent.includes('课程设置'));
  const pwdField = doc.querySelector('#settings-form [name=teacherPassword]');
  assert('设置页密码框为password类型', pwdField && pwdField.type === 'password');
  assert('设置页不回显当前密码', pwdField && pwdField.value === '' && pwdField.placeholder.includes('留空'));
  assert('成绩表含导入导出按钮', !!doc.querySelector('[data-act=export-detail]'));
  // jsdom 里 fetch 被替换成恒失败，云状态可能是「本机」或「同步失败」，两者都表示没拉到云端全班数据
  assert('教师端标注非云端数据', /本机|同步失败/.test(doc.querySelector('.page-title').textContent), doc.querySelector('.page-title').textContent);
  assert('教师端顶栏可切换身份', !!doc.querySelector('[data-act=identity]'));
  doc.querySelector('[data-act=identity]').click();
  assert('教师端身份弹窗列出可切换身份', doc.querySelectorAll('.identity-existing .chip').length >= 1);
  assert('切换身份有班级筛选下拉', !!doc.querySelector('#switch-class'));
  assert('班级下拉含全部班级选项', doc.querySelector('#switch-class').querySelector('option[value=""]').textContent.includes('全部班级'));
  doc.querySelector('.identity-existing .chip').click();
  await sleep(20);
  assert('切换身份后进入学生视角', doc.body.textContent.includes('16 周课程') && !doc.querySelector('#import-file'));
  // 学生视角无教师入口；顶栏保留教师解锁态的「切换身份」按钮，用它回 admin/0/0
  doc.querySelector('[data-act=identity]').click();
  await sleep(20);
  const backTeacher = doc.querySelector('#identity-form');
  backTeacher.querySelector('[name=name]').value = 'admin';
  backTeacher.querySelector('[name=klassNo]').value = '0';
  backTeacher.querySelector('[name=no]').value = '0';
  backTeacher.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  await sleep(20);
  doc.querySelector('#teacher-login [name=pwd]').value = 'cqbz2026';
  doc.querySelector('#teacher-login').dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  await sleep(30);
  assert('导入支持一次多选', doc.querySelector('#import-file').hasAttribute('multiple'));
  assert('生成本机标识', !!win.OJStore.machineId);
  const csv = win.OJStore.exportDetailCSV();
  assert('明细 CSV 可导出', csv.includes('w2-4') && csv.includes('测试同学'));
  const merged = win.OJStore.importDetailCSV(csv);
  assert('CSV 合并无错误', !merged.error, merged.error);
  const before = win.OJStore.data.students.find(x => x.name === '测试同学').submissions['w2-4'].bestScore;
  const other = [
    '姓名,班级,题目ID,状态,最高分,满分,尝试次数,提交时间',
    '测试同学,初一(1)班,w2-4,WA,1,10,2,2026/12/3 10:00:00',
    '机房同学,初一(2)班,w1-1,AC,5,5,1,2026/12/3 11:00:00',
    '三班同学,初一(3)班,w1-1,AC,3,5,1,2026/12/3 12:00:00'
  ].join('\n');
  const multi = win.OJStore.importDetailCSV(other);
  assert('另一台电脑的记录可合并', !multi.error && multi.added === 2, multi.error);
  const after = win.OJStore.data.students.find(x => x.name === '测试同学').submissions['w2-4'].bestScore;
  assert('低分不覆盖已有最高分', after === before, `${before} -> ${after}`);
  const remote = win.OJStore.data.students.find(x => x.name === '机房同学').submissions['w1-1'];
  assert('保留原始提交时间', remote.lastAt < Date.now() - 60000);

  console.log('\n[11] 教师端切换身份：按班级筛选');
  doc.querySelector('[data-act=identity]').click();
  const totalChips = doc.querySelectorAll('.identity-existing .chip').length;
  const selCls = doc.querySelector('#switch-class');
  const opts = Array.from(selCls.options).map(o => o.value).filter(Boolean);
  assert('三个班各出现在下拉里', opts.length === 3, opts.join('|'));
  const twoKey = opts.find(k => k.endsWith('|2')) || opts[opts.length - 1];
  selCls.value = twoKey;
  selCls.dispatchEvent(new win.Event('change', { bubbles: true }));
  const filteredChips = doc.querySelectorAll('.identity-existing .chip');
  assert('筛选后数量减少', filteredChips.length >= 1 && filteredChips.length < totalChips, `${totalChips} -> ${filteredChips.length}`);
  assert('筛选后仅显示该班学生', Array.from(filteredChips).every(c => c.textContent.includes('初2029级(2)班')), Array.from(filteredChips).map(c => c.textContent).join('|'));

  console.log('\n[12] 教师密码哈希存储');
  const storedBefore = win.OJStore.settings.teacherPassword;
  assert('存储的密码是哈希非明文', storedBefore !== 'cqbz2026' && /^[0-9a-f]{8}$/.test(storedBefore), storedBefore);
  await hash('#/teacher');
  const sf = doc.querySelector('#settings-form');
  sf.querySelector('[name=teacherPassword]').value = 'newpass123';
  sf.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  const storedAfter = win.OJStore.settings.teacherPassword;
  assert('改密码后仍存哈希', storedAfter !== 'newpass123' && /^[0-9a-f]{8}$/.test(storedAfter), storedAfter);
  assert('新密码与旧哈希不同', storedAfter !== storedBefore);
  assert('留空不修改密码', (function () {
    const before = win.OJStore.settings.teacherPassword;
    const f = doc.querySelector('#settings-form');
    f.querySelector('[name=teacherPassword]').value = '';
    f.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
    return win.OJStore.settings.teacherPassword === before;
  })());

  console.log('\n[13] 教师专用账号 admin/0/0');
  doc.querySelector('[data-act=identity]').click();
  const tf = doc.querySelector('#identity-form');
  // 浏览器原生校验会先于 submit 事件：min="1" 会拦住 0/0，教师账号根本提交不了
  const minKlass = tf.querySelector('[name=klassNo]'), minNo = tf.querySelector('[name=no]');
  assert('班级输入框允许填 0', minKlass.getAttribute('min') === '0');
  assert('学号输入框允许填 0', minNo.getAttribute('min') === '0');
  tf.querySelector('[name=name]').value = 'admin';
  tf.querySelector('[name=klassNo]').value = '0';
  tf.querySelector('[name=no]').value = '0';
  assert('教师账号 0/0 通过表单原生校验', tf.checkValidity());
  tf.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  await sleep(40);
  assert('教师账号进入教师密码页', !!doc.querySelector('#teacher-login'));
  assert('教师账号无学生身份', win.OJStore.current() === null);
  assert('教师账号不写入学生名单', !win.OJStore.data.students.some(x => x.name === 'admin'));
  assert('教师态顶栏显示教师', doc.body.textContent.includes('教师'));
  assert('教师态导航只保留教师端', doc.querySelectorAll('.nav a').length === 1, String(doc.querySelectorAll('.nav a').length));
  doc.querySelector('#teacher-login [name=pwd]').value = 'wrong-pass';
  doc.querySelector('#teacher-login').dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  assert('密码错误仍停在登录页', !!doc.querySelector('#teacher-login'));
  doc.querySelector('#teacher-login [name=pwd]').value = 'newpass123';  // [12] 刚改过的新密码
  doc.querySelector('#teacher-login').dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  await sleep(50);
  assert('正确密码进入成绩页', doc.body.textContent.includes('成绩报表'));
  assert('成绩表不含 admin 记录', !(doc.querySelector('.table') || { textContent: '' }).textContent.includes('admin'));
  doc.querySelector('[data-act=teacher-logout]').click();
  await sleep(40);
  assert('退出教师端回到身份页', !!doc.querySelector('#identity-form'));
  const f2 = doc.querySelector('#identity-form');
  f2.querySelector('[name=name]').value = 'admin';
  f2.querySelector('[name=klassNo]').value = '3';
  f2.querySelector('[name=no]').value = '8';
  f2.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  assert('学生冒用 admin 被拒', !!doc.querySelector('#identity-form') && win.OJStore.current() === null);
  const f3 = doc.querySelector('#identity-form');
  f3.querySelector('[name=name]').value = '张三';
  f3.querySelector('[name=klassNo]').value = '0';
  f3.querySelector('[name=no]').value = '5';
  f3.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  assert('学生班级 0 被拒', !!doc.querySelector('#identity-form') && win.OJStore.current() === null);

  console.log('\n[13.5] 测试学生账号 测试/0/0');
  const testForm = doc.querySelector('#identity-form');
  assert('测试账号 0/0 通过表单原生校验', testForm && testForm.checkValidity());
  testForm.querySelector('[name=name]').value = '测试';
  testForm.querySelector('[name=klassNo]').value = '0';
  testForm.querySelector('[name=no]').value = '0';
  testForm.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  await sleep(40);
  const testUser = win.OJStore.current();
  assert('测试账号进入学生视角', !!testUser && testUser.name === '测试' && !doc.querySelector('#teacher-login'));
  assert('学生视角导航无教师入口', !doc.querySelector('.nav a[href="#/teacher"]'), doc.querySelector('.nav').textContent);
  await hash('#/teacher');
  await sleep(20);
  assert('学生直连 #/teacher 回到课程页', doc.body.textContent.includes('16 周课程') && !doc.querySelector('#teacher-login'));
  assert('测试账号显示学生首页', doc.body.textContent.includes('16 周课程'));
  assert('测试账号不需要教师密码', win.OJStore.data.students.some(x => x.name === '测试'));
  doc.querySelector('[data-act=logout]').click();
  await sleep(30);
  assert('测试账号可正常退出', win.OJStore.current() === null && !!doc.querySelector('#identity-form'));

  console.log('\n[14] 教师端班级筛选与排序');
  const tf4 = doc.querySelector('#identity-form');
  tf4.querySelector('[name=name]').value = 'admin';
  tf4.querySelector('[name=klassNo]').value = '0';
  tf4.querySelector('[name=no]').value = '0';
  tf4.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  await sleep(40);
  doc.querySelector('#teacher-login [name=pwd]').value = 'newpass123';
  doc.querySelector('#teacher-login').dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  await sleep(50);
  assert('教师页有班级筛选下拉', !!doc.querySelector('#teacher-class'));
  assert('独立学号列存在', Array.from(doc.querySelectorAll('.table thead th')).some(function (th) { return th.textContent.trim() === '学号'; }));
  assert('学号表头可排序', !!(doc.querySelector('th[data-act=tsort][data-key=no]')));
  assert('成绩表完成度列可排序', !!(doc.querySelector('th[data-act=tsort][data-key=completion]')));
  assert('成绩表无得分列', !Array.from(doc.querySelectorAll('.table thead th')).some(function (th) { return th.textContent.trim() === '得分'; }));
  assert('无完成题数列', !Array.from(doc.querySelectorAll('.table thead th')).some(function (th) { return th.textContent.includes('完成题数'); }));
  assert('成绩表有完成度列（原逐周完成）', Array.from(doc.querySelectorAll('.table thead th')).some(function (th) { return th.textContent.replace(/[↑↓\s]/g, '').trim() === '完成度'; }));
  // 注入 2 班三名学生 + 18 班一名学生，得分各不相同
  [['甲甲', '初一(2)班 1号', 1, 10], ['丙丙', '初一(2)班 2号', 2, 5], ['丁丁', '初一(2)班 20号', 20, 8], ['乙乙', '初一(18)班 3号', 3, 0]].forEach(function (d) {
    win.OJStore.ensureStudent(d[0], d[1], d[2]);
    if (d[3]) win.OJStore.current().submissions['w1-1'] = { status: 'AC', score: d[3], bestScore: d[3], bestStatus: 'AC', maxScore: 10, tries: 1, lastAt: Date.now() };
  });
  win.OJStore.save();
  // 点击学号表头 → 触发重渲染，班号+学号升序
  doc.querySelector('th[data-act=tsort][data-key=no]').click();
  await sleep(30);
  let names = Array.from(doc.querySelectorAll('.table tbody tr td:first-child')).map(function (td) { return td.textContent.trim(); });
  assert('按学号升序（同班内）', names.indexOf('甲甲') !== -1 && names.indexOf('甲甲') < names.indexOf('丙丙') && names.indexOf('丙丙') < names.indexOf('丁丁'), names.join(','));
  // 完成度排序（按周计）：某周基础全完成记1、进阶全完成记2；单题完成不计
  {
    function ac(pid, pts) { return { status: 'AC', score: pts, bestScore: pts, bestStatus: 'AC', maxScore: pts, tries: 1, lastAt: Date.now() }; }
    // 学生A：只做 w1 全部基础 → 完成度 1
    const a = win.OJStore.ensureStudent('周基础全', '初一(2)班 31号', 31);
    [['w1-1', 10], ['w1-2', 10], ['w1-3', 10], ['w1-4', 20]].forEach(function (x) { a.submissions[x[0]] = ac(x[0], x[1]); });
    // 学生B：只做 w1 全部进阶 → 完成度 2
    const b = win.OJStore.ensureStudent('周进阶全', '初一(2)班 32号', 32);
    ['w1-a1', 'w1-a2', 'w1-a3'].forEach(function (pid) { b.submissions[pid] = ac(pid, 30); });
    // 学生C：只做单题基础（未满一周）→ 完成度 0
    win.OJStore.ensureStudent('仅单题', '初一(2)班 33号', 33).submissions['w1-1'] = ac('w1-1', 10);
    win.OJStore.save();
  }
  doc.querySelector('th[data-act=tsort][data-key=completion]').click();
  await sleep(30);
  const orderAfterSort = Array.from(doc.querySelectorAll('.table tbody tr td:first-child')).map(function (td) { return td.textContent.trim(); });
  const iBas = orderAfterSort.indexOf('周基础全'), iAdv = orderAfterSort.indexOf('周进阶全'), iOne = orderAfterSort.indexOf('仅单题');
  assert('按周完成度排序：进阶全(2) > 基础全(1) > 单题(0)', iAdv !== -1 && iBas !== -1 && iOne !== -1 && iAdv < iBas && iBas < iOne, orderAfterSort.join(','));
  const classCells = Array.from(doc.querySelectorAll('.table tbody tr td:nth-child(2)')).map(function (td) { return td.textContent.trim(); });
  assert('班级列不含学号', classCells.length > 0 && classCells.every(function (x) { return !/\d+\s*号/.test(x); }), classCells.join(' | '));
  assert('完成度列即周格列（含16格）', Array.from(doc.querySelectorAll('.table tbody tr td:nth-child(4) .wk')).length >= 16 * 4);
  assert('最近提交列在最右侧', (function () {
    const hs = Array.from(doc.querySelectorAll('.table thead th')).map(function (th) { return th.textContent.trim(); });
    return hs[hs.length - 1] === '最近提交';
  })());
  const weekCells = Array.from(doc.querySelectorAll('.table tbody tr td:nth-child(4) .wk'));
  assert('每行有 16 个周格', weekCells.length >= 16 * 4, String(weekCells.length));
  assert('有部分完成周格(wk-part)', !!doc.querySelector('.wk-part'));
  assert('周格有得分提示', (doc.querySelector('.wk') || {}).title && doc.querySelector('.wk').title.includes('周'));
  // 基础全完成（4 道基础满分）但进阶未做 → 该周格应显示灰色 wk-basic
  {
    const s = win.OJStore.ensureStudent('基础全对', '初一(2)班 30号', 30);
    [['w1-1', 10], ['w1-2', 10], ['w1-3', 10], ['w1-4', 20]].forEach(function (pair) {
      s.submissions[pair[0]] = { status: 'AC', score: pair[1], bestScore: pair[1], bestStatus: 'AC', maxScore: pair[1], tries: 1, lastAt: Date.now() };
    });
    win.OJStore.save();
    doc.querySelector('th[data-act=tsort][data-key=no]').click();
    await sleep(30);
    const row = Array.from(doc.querySelectorAll('.table tbody tr')).find(function (tr) { return tr.querySelector('td') && tr.querySelector('td').textContent.includes('基础全对'); });
    const firstWeekCell = row && row.querySelectorAll('.wk')[0];
    assert('基础全完成显示灰色格(wk-basic)', !!firstWeekCell && firstWeekCell.classList.contains('wk-basic'), firstWeekCell ? firstWeekCell.className : 'no row');
    assert('灰色格提示含基础已完成', !!firstWeekCell && firstWeekCell.title.includes('基础') && firstWeekCell.title.includes('已完成'), firstWeekCell ? firstWeekCell.title : '');
  }
  // 班级筛选 2 班 → 只剩 2 班学生
  const sel = doc.querySelector('#teacher-class');
  const t2 = sel && Array.from(sel.options).map(function (o) { return o.value; }).find(function (v) { return v.endsWith('|2'); });
  assert('下拉含 2 班选项', !!t2);
  sel.value = t2;
  sel.dispatchEvent(new win.Event('change', { bubbles: true }));
  await sleep(30);
  names = Array.from(doc.querySelectorAll('.table tbody tr td:first-child')).map(function (td) { return td.textContent.trim(); });
  assert('筛选 2 班后不含 18 班学生', names.length > 0 && names.every(function (n) { return n !== '乙乙'; }), names.join(','));
  // 清空筛选回到全部
  const sel2 = doc.querySelector('#teacher-class');
  sel2.value = '';
  sel2.dispatchEvent(new win.Event('change', { bubbles: true }));
  await sleep(30);
  assert('恢复全部班级', !!doc.querySelector('#teacher-class option[value=""]'));
  doc.querySelector('[data-act=teacher-logout]').click();
  await sleep(40);
  assert('教师退出回身份页', !!doc.querySelector('#identity-form'));

  console.log('\n[15] 年级隔离：同名同班同学号跨年级不串');
  {
    const st = win.OJStore;
    const before = st.data.students.length;
    const a = st.ensureStudent('同名人', '初2029级(7)班 3号', 3);
    a.submissions['w1-1'] = { status: 'AC', score: 5, bestScore: 5, tries: 1, lastAt: Date.now() };
    st.save();
    const b = st.ensureStudent('同名人', '高2029级(7)班 3号', 3);
    assert('跨年级同名不合并为一人', st.data.students.length === before + 2, String(st.data.students.length - before));
    assert('跨年级身份主键不同', a.id !== b.id);
    assert('高年级无初中的成绩', !b.submissions['w1-1']);
    assert('gradeOf 识别年级', st.gradeOf('初2029级(7)班 3号') === '初2029级' && st.gradeOf('高2029级(7)班 3号') === '高2029级');
    assert('canonKlass 兼容老键', st.canonKlass('初2029级(7)班 3号') === '初一(7)班 3号');
    assert('老数据归一到初2029级', st.gradeOf('初一(7)班 3号') === '初2029级');
  }

  console.log(`\n结果：${pass} 通过，${fail} 失败\n`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error('测试异常：', e); process.exit(1); });
