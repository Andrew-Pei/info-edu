/* Supabase 版云同步测试（mock fetch）：写入 RPC / 分页拉取 / 聚合 / 离线降级
 * 运行：NODE_PATH=<jsdom 所在 node_modules> node tools/test-cloud-supabase.js */
const fs = require('fs');
const path = require('path');
// 不依赖 jsdom：手写最小 window，避免 XHR worker 依赖
const ROOT = path.resolve(__dirname, '..');

let pass = 0, fail = 0;
function assert(name, cond, extra) {
  if (cond) { console.log('  ✓ ' + name); pass++; }
  else { console.log('  ✗ ' + name + (extra ? '  → ' + extra : '')); fail++; }
}

// mock 云端表
const rows = [];
let nextId = 1;
let MOCK_CAP = Infinity;
let failNext = 0;

function makeResponse(ok, data) {
  return {
    ok,
    status: ok ? 200 : 500,
    text: () => Promise.resolve(typeof data === 'string' ? data : JSON.stringify(data))
  };
}

function mockFetch(url, opts) {
  return Promise.resolve().then(() => {
    if (failNext > 0) { failNext--; return makeResponse(false, 'boom'); }
    // RPC 写入
    if (url.indexOf('/rpc/oj_web_submit') >= 0) {
      const b = JSON.parse(opts.body);
      rows.push({
        id: nextId++, student_key: b.p_name + '|' + b.p_klass,
        name: b.p_name, klass: b.p_klass, pid: b.p_pid, status: b.p_status,
        score: b.p_score, max_score: b.p_max, tries: b.p_tries,
        submitted_at: b.p_at
      });
      return makeResponse(true, '');
    }
    // 表查询：解析 offset/limit / student_key 过滤
    const u = new URL(url);
    const offset = Number(u.searchParams.get('offset') || 0);
    let limit = Number(u.searchParams.get('limit') || 100000);
    limit = Math.min(limit, MOCK_CAP);
    const eqKey = u.searchParams.get('student_key');
    let d = rows.slice();
    if (eqKey && eqKey.startsWith('eq.')) d = d.filter(r => r.student_key === eqKey.slice(3));
    d = d.slice(offset, offset + limit);
    return makeResponse(true, d);
  });
}

const vm = require('vm');
const store = {};
const win = {
  fetch: mockFetch,
  TextDecoder, TextEncoder,
  atob: s => Buffer.from(s, 'base64').toString('binary'),
  btoa: s => Buffer.from(s, 'binary').toString('base64'),
  crypto: require('crypto').webcrypto,
  localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; }, removeItem: k => { delete store[k]; } },
  location: { origin: 'https://andrew-pei.github.io', hash: '' },
  setTimeout, clearTimeout, console, URL, Date, Math, JSON, Set, Promise,
  confirm: () => true
};
win.window = win;
vm.createContext(win);

['js/data.js', 'js/store.js', 'js/cloud-config.js', 'js/cloud.js']
  .forEach(f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), win, { filename: f }));

(async function () {
  const C = win.OJCloud, S = win.OJStore;
  console.log('\n[1] 初始化');
  assert('Supabase 配置就绪 init 成功', C.init() === true && C.available === true);
  const src = fs.readFileSync(path.join(ROOT, 'js/cloud.js'), 'utf8');
  assert('使用 Supabase REST（无旧的 WorkBuddy SDK）', /supabase/i.test(src) && !/createWorkBuddyCloud/.test(src));

  const base = { name: '张三', klass: '初一(1)班', pid: 'w1-1', status: 'AC', score: 10, maxScore: 10, tries: 1, machineId: 'm1', at: Date.parse('2026-12-04T10:00:00+08:00') };

  console.log('\n[2] 写入与读回');
  assert('提交写入', (await C.push(base)).ok);
  assert('第二题写入', (await C.push(Object.assign({}, base, { pid: 'w1-2', score: 6, status: 'WA' }))).ok);
  assert('另一学生写入', (await C.push(Object.assign({}, base, { name: '李四', pid: 'w1-1' }))).ok);

  let r = await C.pullMine('张三', '初一(1)班');
  assert('只拉本人记录', r.ok && r.rows.length === 2, JSON.stringify(r));
  assert('记录字段完整', r.rows.length > 0 && r.rows[0].pid && r.rows[0].score !== undefined);

  r = await C.pullAll();
  assert('全量拉取', r.ok && r.rows.length === 3, JSON.stringify(r));

  console.log('\n[3] 分页拉取（写入 1005 条触发多页）');
  rows.length = 0; nextId = 1;
  for (let i = 0; i < 1005; i++) rows.push({ id: nextId++, student_key: '学生' + i + '|初一(2)班', name: '学生' + i, klass: '初一(2)班', pid: 'w1-1', status: 'AC', score: 10, max_score: 10, tries: 1, submitted_at: new Date().toISOString() });
  r = await C.pullAll();
  assert('分页拉全超过 1000 行', r.ok && r.rows.length === 1005, '实际 ' + r.rows.length);
  assert('offset 分页未漏行', new Set(r.rows.map(x => x.id)).size === r.rows.length);

  console.log('\n[4] 失败重试');
  failNext = 1;
  r = await C.pullAll();
  assert('单次网络失败后重试成功', r.ok === true, JSON.stringify(r));

  console.log('\n[5] 聚合取最高分');
  S.mergeCloudRows(r.rows);
  assert('合并后学生数正确', S.leaderboard().length === 1005, '实际 ' + S.leaderboard().length);

  console.log('\n结果：' + pass + ' 通过，' + fail + ' 失败');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error('FATAL', e); process.exit(1); });
