/* 把 WorkBuddy Cloud 导出的历史成绩导入 Supabase（node tools/import-to-supabase.cjs）
 * 前置：先在 Supabase SQL Editor 执行 tools/supabase-web.sql 建表；
 *       并把导出数据放在 .wb-export.json（由导出流程生成）。
 * 使用匿名 publishable key 调用 RPC 逐条追加，避免直接写表。 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const rows = JSON.parse(fs.readFileSync(path.join(ROOT, '.wb-export.json'), 'utf8'));
const cfg = { url: 'https://xpnhjoktlkhonqvxpxmw.supabase.co', anonKey: 'sb_publishable_8-_NHhDmth9KRiB_leRN0Q_MpmvIUB1' };
const headers = { 'apikey': cfg.anonKey, 'Content-Type': 'application/json', 'Prefer': 'return=minimal' };

async function send(rec, attempt = 0) {
  const body = {
    p_name: String(rec.name || ''), p_klass: String(rec.klass || ''), p_pid: String(rec.pid || ''),
    p_score: Number(rec.score) || 0, p_max: Number(rec.max_score) || 0,
    p_status: String(rec.status || ''), p_tries: Number(rec.tries) || 1,
    p_machine: '', p_at: rec.submitted_at
  };
  try {
    const r = await fetch(cfg.url + '/rest/v1/rpc/oj_web_submit', { method: 'POST', headers, body: JSON.stringify(body) });
    if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + (await r.text()).slice(0, 120));
    return true;
  } catch (e) {
    if (attempt < 3) { await new Promise(res => setTimeout(res, 300 * (attempt + 1))); return send(rec, attempt + 1); }
    throw e;
  }
}

(async () => {
  console.log('待导入:', rows.length, '条');
  let ok = 0, fail = 0;
  // 串行 + 小并发，避免限流
  const CONC = 8;
  for (let i = 0; i < rows.length; i += CONC) {
    const batch = rows.slice(i, i + CONC);
    const results = await Promise.all(batch.map(r => send(r).then(() => 1).catch(e => { if (fail++ < 3) console.error('失败:', e.message); return 0; })));
    ok += results.reduce((a, b) => a + b, 0);
    if ((i / CONC) % 50 === 0) console.log('进度', ok + '/' + rows.length);
  }
  console.log('完成: 成功', ok, '失败', fail);
})().catch(e => { console.error('FATAL', e); process.exit(1); });
