/* 名单构建脚本（教师本地运行：node tools/build-roster.js）
 *
 * 输入：明文名单（姓名 / 班号 / 学号），只在教师本地，不进仓库
 *   1) ../.sheet-materials/<批次>/roster.json（由教师名单 xlsx 导出，优先）
 *   2) tools/roster.plain.json（本地备份，见 .gitignore）
 * 输出：js/roster.js —— 只保留「姓名 + 班号」的 SHA-256 摘要，不含姓名与学号
 *
 * 名单更新流程：更新 xlsx → 导出 roster.json → 重跑本脚本 → 重新发布网站
 * 注意：源文件可能滞后于线上名单。生成后会与现有 js/roster.js 的摘要合并，
 *       保留源文件缺失的记录，避免误删学生。
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const H = require('../js/hash.js');

const SOURCES = [
  path.resolve(ROOT, '..', '.sheet-materials', '20261207_roster', 'roster.json'),
  path.join(__dirname, 'roster.plain.json')
];

let list = null, used = '';
for (const src of SOURCES) {
  try {
    list = JSON.parse(fs.readFileSync(src, 'utf8'));
    used = src;
    break;
  } catch (e) { /* 试下一个 */ }
}
if (!list) {
  console.error('读取名单失败：以下位置都没有可用的明文名单\n  ' + SOURCES.join('\n  '));
  process.exit(1);
}
console.log('明文名单：' + used);

// 校验数据：姓名非空、班号为正整数、班内学号唯一
const seen = new Set();
let bad = 0;
list = list.filter(r => {
  const ok = r.n && String(r.n).trim() && Number.isInteger(r.c) && r.c > 0;
  if (!ok) { console.error('无效记录：' + JSON.stringify(r)); bad++; return false; }
  r.n = String(r.n).trim();
  if (Number.isInteger(r.k) && r.k > 0) {
    const key = r.c + '-' + r.k;
    if (seen.has(key)) console.error('提示：班内学号重复（不影响摘要，仅提醒核对）' + JSON.stringify(r));
    seen.add(key);
  }
  return true;
});

// 生成摘要（姓名 + 班号 + 学号，三者缺一不可）
const hashes = new Set(list.filter(r => Number.isInteger(r.k) && r.k > 0).map(r => H.of(r.n, r.c, r.k)));

// 与现有 js/roster.js 合并：源名单若滞后，保留其缺失的摘要
const OUT = path.join(ROOT, 'js', 'roster.js');
try {
  const txt = fs.readFileSync(OUT, 'utf8');
  const json = txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1);
  const cur = JSON.parse(json);
  if (cur && Array.isArray(cur.h)) {
    if (cur.v !== H.version) {
      console.log('旧名单摘要为算法 v' + cur.v + '，与当前 v' + H.version + ' 不通用，已忽略（不合并）');
    } else {
      const before = hashes.size;
      cur.h.forEach(h => hashes.add(h));
      if (hashes.size > before) console.log('合并旧名单额外 ' + (hashes.size - before) + ' 人（源名单未含）');
    }
  }
} catch (e) { /* 首次生成：无现有名单 */ }

const byClass = {};
list.forEach(r => { (byClass[r.c] = byClass[r.c] || []).push(r); });
console.log('名单：共 ' + list.length + ' 人（摘要 ' + hashes.size + ' 条）；各班人数 ' +
  Object.keys(byClass).sort((a, b) => a - b)
    .map(c => c + '班 ' + byClass[c].length + ' 人').join('，'));
if (bad) console.error('已跳过 ' + bad + ' 条无效记录');

fs.writeFileSync(
  OUT,
  '/* 由 tools/build-roster.js 自动生成：只存「姓名+班号+学号」的 SHA-256 摘要，不含三项明文。\n' +
  ' * 更新名单请改本地明文名单后重跑，勿直接编辑 */\n' +
  'window.OJ_ROSTER = ' + JSON.stringify({ v: 3, h: Array.from(hashes).sort() }) + ';\n',
  'utf8'
);
console.log('已生成 js/roster.js（' + Array.from(hashes).length + ' 条摘要）');