/* 题库构建脚本（教师本地运行：node tools/build.js）
 * 1. 用部署时同一份 vendor/jscpp.js 实跑每道编程题的标准答案，生成测试点期望输出
 * 2. 校验每道「读程序写结果」题的答案与真实运行输出一致
 * 3. 生成 js/data.js（部署用，已剥离标准答案代码）
 * 4. 生成 tools/answer-key.md（教师参考答案）
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

// 加载与网页完全相同的解释器
// 新版 jscpp bundle 会在「无 document」环境下走 Web Worker 分支（挂 onmessage），
// 而构建脚本运行在 Node 里，需要一个最小的 document/window stub 让它走浏览器分支，
// 把 JSCPP 导出到全局。真实判题在浏览器 Web Worker 中不受影响。
const bundle = fs.readFileSync(path.join(ROOT, 'vendor/jscpp.js'), 'utf8');
const JSCPP = (function () {
  const savedDocument = globalThis.document;
  const savedWindow = globalThis.window;
  globalThis.document = globalThis.document || {};
  globalThis.window = globalThis.window || globalThis;
  try {
    eval(bundle);
    return globalThis.JSCPP;
  } finally {
    if (savedDocument === undefined) delete globalThis.document;
    else globalThis.document = savedDocument;
    if (savedWindow === undefined) delete globalThis.window;
    else globalThis.window = savedWindow;
  }
})();

// 与网页判题一致：把万能头展开成解释器认识的头文件集合
const UNIVERSAL_HEADER = '#include <iostream>\n#include <iomanip>\n#include <cstdio>\n#include <cmath>\n#include <cstring>\n#include <cstdlib>\n';
function expandUniversalHeader(code) {
  return String(code == null ? '' : code)
    .replace(/^[ \t]*#include\s*[<"]bits\/stdc\+\+\.h[>"][ \t]*\r?\n?/gmi, UNIVERSAL_HEADER);
}

function runCpp(code, input, timeout) {
  const out = [];
  try {
    JSCPP.run(expandUniversalHeader(code), input || '', {
      stdio: { write: s => out.push(s) },
      maxTimeout: timeout || 1500
    });
    return { ok: true, out: out.join('') };
  } catch (e) {
    return { ok: false, err: String(e && e.message || e) };
  }
}

function normalize(s) {
  return String(s == null ? '' : s)
    .replace(/\r\n/g, '\n').replace(/\r/g, '\n')
    .split('\n').map(l => l.replace(/\s+$/, '')).join('\n')
    .replace(/\n+$/, '');
}

const bank = require('./bank.source.js');
// 合并进阶题扩展包：每周原有 a1 + 扩展 a2/a3 = 3 道进阶挑战（难度递增、做一题解锁一题）
const advExtra = require('./adv.extra.js');
Object.keys(advExtra).forEach(function (wid) {
  const w = bank.weeks.find(function (x) { return x.id === Number(wid); });
  if (w) advExtra[wid].forEach(function (p) { w.problems.push(p); });
});
const problems = bank.weeks.flatMap(w => w.problems);
const errors = [];
const ids = new Set();
let codeTasks = 0, outputChecks = 0;

for (const p of problems) {
  if (ids.has(p.id)) errors.push(`题目 id 重复: ${p.id}`);
  ids.add(p.id);
  if (p.type === 'code') {
    if (!p.solution) { errors.push(`${p.id} 缺少 solution`); continue; }
    if (!p.tests || !p.tests.length) { errors.push(`${p.id} 缺少测试用例`); continue; }
    p.tests.forEach((t, i) => {
      const r = runCpp(p.solution, t.in, 2000);
      if (!r.ok) errors.push(`${p.id} 标准答案在测试点 ${i + 1} 运行失败: ${r.err.split('\n')[0]}`);
      else t.out = r.out;
      codeTasks++;
    });
  } else if (p.type === 'output') {
    const r = runCpp(p.snippet, '', 2000);
    if (!r.ok) errors.push(`${p.id} 读程序题代码无法运行: ${r.err.split('\n')[0]}`);
    else {
      outputChecks++;
      if (normalize(r.out) !== normalize(p.answer)) {
        errors.push(`${p.id} 答案不一致: 题目写的是 ${JSON.stringify(p.answer)}，实际运行是 ${JSON.stringify(normalize(r.out))}`);
      }
    }
  } else if (p.type === 'choice') {
    if (!Array.isArray(p.options) || !Number.isInteger(p.answer) || p.answer < 0 || p.answer >= p.options.length)
      errors.push(`${p.id} 选择题答案或选项有误`);
  } else if (p.type === 'judge') {
    if (typeof p.answer !== 'boolean') errors.push(`${p.id} 判断题答案必须是 true/false`);
  } else if (p.type === 'fill') {
    if (!Array.isArray(p.answer) || !p.answer.length) errors.push(`${p.id} 填空题缺少答案`);
  } else {
    errors.push(`${p.id} 未知题型 ${p.type}`);
  }
}

// 生成部署用数据：题干留在 data.js，答案/期望输出/讲评打包进 answers.js
const publicBank = JSON.parse(JSON.stringify(bank));
const answers = {};
publicBank.weeks.forEach(w => w.problems.forEach(p => {
  delete p.solution;               // 标准答案代码绝不进入网站
  const a = { outs: [] };
  if ('answer' in p) { a.answer = p.answer; delete p.answer; }
  if ('analysis' in p) { a.analysis = p.analysis; delete p.analysis; }
  if (p.tests) {
    a.outs = p.tests.map(t => t.out);
    p.tests.forEach(t => { delete t.out; });
  }
  answers[p.id] = a;
}));
const totalPoints = problems.reduce((s, p) => s + p.points, 0);
publicBank.meta.totalProblems = problems.length;
publicBank.meta.totalPoints = totalPoints;
// 教师密码不进发布文件：本机首次进入教师端时由使用者设置（见 js/app.js）
delete publicBank.meta.teacherPassword;
fs.writeFileSync(
  path.join(ROOT, 'js', 'data.js'),
  '/* 由 tools/build.js 自动生成，请勿直接编辑；改题请改 tools/bank.source.js 后重新构建 */\n' +
  'window.OJ_DATA = ' + JSON.stringify(publicBank, null, 2) + ';\n',
  'utf8'
);
// 答案数据做 Base64 打包（避免直接翻源码一眼看到答案；不是加密，测评仍需现场管理）
fs.writeFileSync(
  path.join(ROOT, 'js', 'answers.js'),
  '/* 由 tools/build.js 自动生成：判题答案数据 */\n' +
  'window.OJ_ANSWERS_B64 = ' + JSON.stringify(Buffer.from(JSON.stringify(answers), 'utf8').toString('base64')) + ';\n',
  'utf8'
);

// 教师参考答案
let md = `# 教师参考答案\n\n`;
md += `共 ${bank.weeks.length} 周 / ${problems.length} 题 / ${totalPoints} 分。\n\n`;
for (const w of bank.weeks) {
  md += `## 第 ${w.id} 周 ${w.title}${w.exam ? '（测评）' : ''}\n\n`;
  for (const p of w.problems) {
    md += `### ${p.id} ${p.title}（${p.type}，${p.points} 分）\n\n`;
    if (p.type === 'choice') md += `答案：${String.fromCharCode(65 + p.answer)}. ${p.options[p.answer]}\n\n`;
    if (p.type === 'judge') md += `答案：${p.answer ? '正确' : '错误'}\n\n`;
    if (p.type === 'output') md += `答案：\`${String(p.answer).replace(/\n/g, ' / ')}\`\n\n`;
    if (p.type === 'fill') md += `答案：${p.answer.map(a => '`' + a + '`').join(' 或 ')}\n\n`;
    if (p.type === 'code') md += '标准答案：\n\n```cpp\n' + p.solution + '\n```\n\n';
    if (p.analysis) md += `讲评：${p.analysis}\n\n`;
  }
}
fs.writeFileSync(path.join(__dirname, 'answer-key.md'), md, 'utf8');

console.log(`题库校验：${problems.length} 题，${codeTasks} 个测试点已生成期望输出，${outputChecks} 道读程序题已实跑核对`);
if (errors.length) {
  console.error('\n发现 ' + errors.length + ' 个问题：');
  errors.forEach(e => console.error('  - ' + e));
  process.exit(1);
}
console.log('已生成 js/data.js 与 tools/answer-key.md');
