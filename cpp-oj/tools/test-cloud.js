/* 云同步逻辑测试（jsdom + 模拟 SDK）：写入 / 读回 / 聚合 / 队列 / 离线降级
 * 运行：NODE_PATH=<jsdom 所在 node_modules> node tools/test-cloud.js
 */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const ROOT = path.resolve(__dirname, '..');

let pass = 0, fail = 0;
function assert(name, cond, extra) {
  if (cond) { console.log('  ✓ ' + name); pass++; }
  else { console.log('  ✗ ' + name + (extra ? '  → ' + extra : '')); fail++; }
}

const rows = [];
let MOCK_CAP = Infinity; // 模拟服务端单次查询行数上限（真实环境为 1000）
function makeDB() {
  return {
    from() {
      const b = {
        _eq: null, _gt: null, _limit: Infinity,
        select() { return this; },
        eq(c, v) { this._eq = [c, v]; return this; },
        gt(c, v) { this._gt = [c, v]; return this; },
        order() { return this; },
        limit(n) { this._limit = n; return this; },
        insert(row) { rows.push(Object.assign({}, row, { id: rows.length + 1 })); return Promise.resolve({ error: null }); },
        then(res, rej) {
          let d = rows.slice();
          if (this._eq) d = d.filter(r => r[this._eq[0]] === this._eq[1]);
          if (this._gt) d = d.filter(r => Number(r[this._gt[0]]) > Number(this._gt[1]));
          d = d.slice(0, Math.min(this._limit, MOCK_CAP));
          return Promise.resolve({ data: d, error: null }).then(res, rej);
        }
      };
      return b;
    }
  };
}

const dom = new JSDOM('<!DOCTYPE html><html><head></head><body><div id="app"></div><div id="modal"></div><div id="toast"></div></body></html>',
  { runScripts: 'outside-only', url: 'http://localhost/' });
const win = dom.window;
win.atob = s => Buffer.from(s, 'base64').toString('binary');
win.TextDecoder = TextDecoder;
win.scrollTo = () => {};
win.confirm = () => true;
delete win.Worker;
win.WorkBuddyCloud = { createWorkBuddyCloud: () => ({ database: makeDB() }) };

['js/data.js', 'js/store.js', 'js/cloud-config.js', 'js/cloud.js']
  .forEach(f => win.eval(fs.readFileSync(path.join(ROOT, f), 'utf8')));

(async function () {
  const C = win.OJCloud, S = win.OJStore;
  console.log('\n[1] 初始化');
  assert('SDK 就绪后 init 成功', C.init() === true && C.available === true);
  const cloudSrc = fs.readFileSync(path.join(ROOT, 'js/cloud.js'), 'utf8');
  assert('SDK 从本地 vendor 加载（不依赖外网 CDN）',
    /SDK_URL\s*=\s*'vendor\/cloud-sdk\.js/.test(cloudSrc) && !/jsdelivr/.test(cloudSrc));
  assert('本地 SDK 文件存在', fs.existsSync(path.join(ROOT, 'vendor/cloud-sdk.js')));

  const base = {
    name: '张三', klass: '初一(1)班', pid: 'w1-1', status: 'AC',
    score: 10, maxScore: 10, tries: 1, machineId: 'm1',
    at: Date.parse('2026-12-04T10:00:00+08:00')
  };

  console.log('\n[2] 写入与读回');
  let r = await C.push(base);
  assert('提交写入云端', r.ok, r.reason);
  r = await C.push(Object.assign({}, base, { pid: 'w1-2', score: 6, status: 'WA' }));
  assert('第二题写入', r.ok, r.reason);
  r = await C.push(Object.assign({}, base, { name: '李四', pid: 'w1-1' }));
  assert('另一名学生写入', r.ok, r.reason);
  r = await C.pullMine('张三', '初一(1)班');
  assert('按学生读回 2 条', r.ok && r.rows.length === 2, JSON.stringify(r.reason));
  r = await C.pullAll();
  assert('教师端读回全班 3 条', r.ok && r.rows.length === 3, JSON.stringify(r.reason));
  assert('读回记录含姓名与题目', r.rows[0].name === '张三' && r.rows[0].pid === 'w1-1');

  console.log('\n[3] 聚合取最高分');
  await C.push(Object.assign({}, base, { score: 3, status: 'WA', tries: 2 }));
  const merged = S.mergeCloudRows((await C.pullAll()).rows);
  const zh = S.data.students.find(s => s.name === '张三');
  const li = S.data.students.find(s => s.name === '李四');
  assert('合并新增 2 名学生', merged.added === 2, JSON.stringify(merged));
  assert('同一题低分不覆盖最高分', zh.submissions['w1-1'].bestScore === 10);
  assert('部分得分题目保留', zh.submissions['w1-2'].bestScore === 6);
  assert('另一学生记录独立', li && li.submissions['w1-1'].bestScore === 10);
  assert('通过状态按满分判定', zh.submissions['w1-2'].bestStatus === 'WA');
  const again = S.mergeCloudRows((await C.pullAll()).rows);
  assert('重复合并不再新增学生', again.added === 0);

  console.log('\n[4] 断网补传队列');
  const id = S.queuePush(base);
  assert('提交进入待上报队列', S.pending().length === 1);
  const okPush = await C.push(S.pending()[0]);
  assert('队列记录可正常上报', okPush.ok, okPush.reason);
  S.dropPending([id]);
  assert('上报成功后移出队列', S.pending().length === 0);

  console.log('\n[5] 离线降级');
  delete win.WorkBuddyCloud;
  win.eval(fs.readFileSync(path.join(ROOT, 'js/cloud.js'), 'utf8'));
  const C2 = win.OJCloud;
  const off = await C2.push(base);
  assert('SDK 缺失时写入静默降级', off.ok === false && off.reason === 'offline', JSON.stringify(off));
  const off2 = await C2.pullAll();
  assert('拉取静默降级且返回空数组', off2.ok === false && off2.rows.length === 0);
  assert('离线不影响本机成绩', S.data.students.length === 2);

  console.log('\n[6] 教师端全量分页拉取（服务端单次上限）');
  win.WorkBuddyCloud = { createWorkBuddyCloud: () => ({ database: makeDB() }) };
  win.eval(fs.readFileSync(path.join(ROOT, 'js/cloud.js'), 'utf8'));
  const C3 = win.OJCloud;
  C3.init();
  const before = rows.length;
  MOCK_CAP = 2; // 单次最多 2 行，逼出分页循环
  for (let i = 1; i <= 3; i++) {
    await C3.push({ name: '分页' + i, klass: '初一(9)班 ' + i + '号', pid: 'w9-1', status: 'AC', score: 10, maxScore: 10, tries: 1, machineId: 'mx', at: Date.now() + i });
  }
  const all = await C3.pullAll();
  assert('分页循环拉全超过单次上限的行', all.ok && all.rows.length === before + 3, '实际 ' + all.rows.length + ' / 期望 ' + (before + 3));
  assert('最新一行（id 最大）未被截掉', all.ok && all.rows.some(r => r.name === '分页3'), '');
  MOCK_CAP = Infinity;

  console.log('\n[7] 同名学生重复行合并');
  S.resetAll();
  const old = S.ensureStudent('许世源', '初一一十八班', null);
  old.submissions['w1-1'] = { status: 'AC', score: 14, bestScore: 14, bestStatus: 'AC', maxScore: 14, tries: 2, lastAt: 1000 };
  S.save();
  S.mergeCloudRows([{
    student_key: 'x', name: '许世源', klass: '初一(18)班', pid: 'w1-2', status: 'AC',
    score: 20, max_score: 20, tries: 1, submitted_at: '2026-12-07T14:30:00+08:00'
  }]);
  const xus = S.data.students.filter(s => s.name === '许世源');
  assert('同一学生只保留一行', xus.length === 1, JSON.stringify(xus.map(s => s.klass)));
  assert('重复行合并后成绩不丢失', xus.length === 1 && xus[0].submissions['w1-1'] && xus[0].submissions['w1-2']);

  console.log(`\n结果：${pass} 通过，${fail} 失败\n`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error('测试异常：', e); process.exit(1); });
