/* 判题核心回归测试（Node 中模拟浏览器全局环境）
 * 运行：node tools/test-judge.js
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

global.window = global;
delete global.Worker;                 // 强制走主线程降级路径，模拟无 Worker 环境
function load(f) { (0, eval)(fs.readFileSync(path.join(ROOT, f), 'utf8')); }
['vendor/jscpp.js', 'js/data.js', 'js/answers.js', 'js/secure.js', 'js/judge.js'].forEach(load);

const J = window.OJJudge;
const A = window.OJAnswers;
const DATA = window.OJ_DATA;
const bank = require('./bank.source.js');
const advExtra = require('./adv.extra.js');
const solutions = {};
bank.weeks.forEach(w => w.problems.forEach(p => { if (p.solution) solutions[p.id] = p.solution; }));
Object.keys(advExtra).forEach(w => advExtra[w].forEach(p => { if (p.solution) solutions[p.id] = p.solution; }));
const problems = DATA.weeks.flatMap(w => w.problems.map(p => Object.assign({ week: w.id, exam: !!w.exam }, p)));
const byId = Object.fromEntries(problems.map(p => [p.id, p]));

let pass = 0, fail = 0;
function assert(name, cond, extra) {
  if (cond) { console.log('  ✓ ' + name); pass++; }
  else { console.log('  ✗ ' + name + (extra ? '  → ' + extra : '')); fail++; }
}

(async function () {
  console.log('\n[1] 答案数据解码');
  assert('118 题答案均已加载', Object.keys(problems).length === 118 && !!A.get('w1-1').analysis);
  assert('选择题答案可读', A.get('w1-1').answer === 0);
  assert('编程题期望输出可读', A.outs('w2-4').length === 4 && A.outs('w2-4')[0] === '8\n', JSON.stringify(A.outs('w2-4')));
  assert('题库文件不含明文答案', !fs.readFileSync(path.join(ROOT, 'js/data.js'), 'utf8').includes('"answer"'));

  console.log('\n[2] 20 道编程题：标准答案应全部 AC 满分');
  const codeProblems = problems.filter(p => p.type === 'code');
  for (const p of codeProblems) {
    const r = await J.judgeCode(p, solutions[p.id]);
    assert(`${p.id} ${p.title} → AC ${r.score}/${p.points} (${r.passed}/${r.total})`,
      r.status === 'AC' && r.score === p.points && r.passed === r.total,
      JSON.stringify({ status: r.status, score: r.score, first: r.details[0] }).slice(0, 260));
  }

  console.log('\n[3] 错误代码分类');
  const p2 = byId['w2-4'];
  let r = await J.judgeCode(p2, '#include <iostream>\nusing namespace std;\nint main(){int a,b;cin>>a>>b;cout<<a-b<<endl;return 0;}');
  // 「0 0」这一组差值恰好也是 0，会过 1 个测试点 → 应判 WA 并按比例给部分分
  assert('部分测试点通过 → WA 且按比例给分', r.status === 'WA' && r.score > 0 && r.score < p2.points, r.status + ' ' + r.score);

  r = await J.judgeCode(p2, '#include <iostream>\nusing namespace std;\nint main(){int a,b;cin>>a>>b;cout<<999<<endl;return 0;}');
  assert('全部测试点错误 → WA 且 0 分', r.status === 'WA' && r.score === 0, r.status + ' ' + r.score);

  r = await J.judgeCode(p2, '#include <iostream>\nusing namespace std;\nint main(){ cout<< <<endl; return 0; }');
  assert('语法错误 → CE', r.status === 'CE', r.status + ' ' + (r.details[0].error || ''));

  r = await J.judgeCode(p2, '#include <iostream>\nusing namespace std;\nint main(){ while(true){} return 0; }');
  assert('死循环 → TLE', r.status === 'TLE', r.status);

  r = await J.judgeCode(p2, '#include <iostream>\nusing namespace std;\nint main(){ cout<<unknownVar<<endl; return 0; }');
  assert('运行期错误 → CE/RE', r.status === 'CE' || r.status === 'RE', r.status);

  console.log('\n[4] 输出比对容错');
  assert('行尾空格忽略', J.compareOutput('8  \n', '8\n'));
  assert('末尾空行忽略', J.compareOutput('8\n\n\n', '8'));
  assert('浮点 2.00 == 2.0', J.compareOutput('2.00\n', '2.0\n'));
  assert('多词逐词比较', J.compareOutput('3 1 3.5\n', '3 1 3.50\n'));
  assert('错误值不通过', !J.compareOutput('9\n', '8\n'));
  assert('少一行不通过', !J.compareOutput('*\n**\n', '*\n**\n***\n'));

  console.log('\n[5] 客观题判题');
  assert('单选正确', J.checkAnswer(byId['w1-1'], '0').pass);
  assert('单选错误', !J.checkAnswer(byId['w1-1'], '1').pass);
  assert('判断正确', J.checkAnswer(byId['w1-2'], 'true').pass);
  assert('判断错误', !J.checkAnswer(byId['w1-2'], 'false').pass);
  assert('读程序多行答案', J.checkAnswer(byId['w1-3'], 'Hello\nC++').pass);
  assert('读程序答案错误', !J.checkAnswer(byId['w1-3'], 'Hello C++').pass);
  assert('填空等价写法', J.checkAnswer(byId['w6-3'], ' i <= n ').pass);
  assert('填空错误', !J.checkAnswer(byId['w6-3'], 'i<n').pass);

  console.log('\n[6] 直接运行 / 自测运行');
  r = await J.runCode('#include <iostream>\nusing namespace std;\nint main(){int a;cin>>a;cout<<a*2<<endl;return 0;}', '21\n');
  assert('runCode 捕获 stdout', r.status === 'OK' && r.output === '42\n', JSON.stringify(r));

  console.log(`\n结果：${pass} 通过，${fail} 失败\n`);
  process.exit(fail ? 1 : 0);
})();
