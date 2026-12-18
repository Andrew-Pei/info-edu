/* 判题核心回归测试（Node 中模拟浏览器全局环境）
 * 运行：node tools/test-judge.js
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

global.window = global;
global.document = global.document || {};  // 让 JSCPP bundle 走浏览器分支（导出 window.JSCPP），而非 Web Worker 分支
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
  assert(`${problems.length} 题答案均已加载`, problems.every(p => !!A.get(p.id).analysis));
  assert('选择题答案可读', A.get('c1-1').answer === 3);
  assert('编程题期望输出可读', A.outs('c2-7').length === 8 && A.outs('c2-7')[0] === '8\n', JSON.stringify(A.outs('c2-7')));
  assert('题库文件不含明文答案', !fs.readFileSync(path.join(ROOT, 'js/data.js'), 'utf8').includes('"answer"'));

  console.log('\n[2] 编程题：标准答案应全部 AC 满分');
  const codeProblems = problems.filter(p => p.type === 'code');
  for (const p of codeProblems) {
    const r = await J.judgeCode(p, solutions[p.id]);
    assert(`${p.id} ${p.title} → AC ${r.score}/${p.points} (${r.passed}/${r.total})`,
      r.status === 'AC' && r.score === p.points && r.passed === r.total,
      JSON.stringify({ status: r.status, score: r.score, first: r.details[0] }).slice(0, 260));
  }

  console.log('\n[3] 错误代码分类');
  const p2 = byId['c2-7'];
  let r = await J.judgeCode(p2, '#include <iostream>\nusing namespace std;\nint main(){int a,b;cin>>a>>b;cout<<a-b<<endl;return 0;}');
  // A+B 题的 4 组测试点里写减法只在「0 0」这组侥幸通过 → 应判 WA 并按比例给部分分
  assert('部分测试点通过 → WA 且按比例给分', r.status === 'WA' && r.score > 0 && r.score < p2.points, r.status + ' ' + r.score);

  r = await J.judgeCode(p2, '#include <iostream>\nusing namespace std;\nint main(){int a,b;cin>>a>>b;cout<<999<<endl;return 0;}');
  assert('全部测试点错误 → WA 且 0 分', r.status === 'WA' && r.score === 0, r.status + ' ' + r.score);

  r = await J.judgeCode(p2, '#include <iostream>\nusing namespace std;\nint main(){ cout<< <<endl; return 0; }');
  assert('语法错误 → CE', r.status === 'CE', r.status + ' ' + (r.details[0].error || ''));

  r = await J.judgeCode(p2, '#include <iostream>\nusing namespace std;\nint main(){ while(true){} return 0; }');
  assert('死循环 → TLE', r.status === 'TLE', r.status);

  r = await J.judgeCode(p2, '#include <iostream>\nusing namespace std;\nint main(){ cout<<unknownVar<<endl; return 0; }');
  assert('运行期错误 → CE/RE', r.status === 'CE' || r.status === 'RE', r.status);

  // 编译报错的行号要映射回学生原文，而不是展开 bits 头文件后的行号
  const pGreet = byId['c1-7'];
  r = await J.judgeCode(pGreet, '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "Hello, OI!" << endl;\n    Return 0;\n}');
  assert('关键字大小写写错 → CE 且指向第 5 行', r.status === 'CE' && /第 5 行/.test(r.details[0].error || '') && /Return 0;/.test(r.details[0].error || '') && !/line 10/.test(r.details[0].error || ''), r.details[0].error || '');
  r = await J.judgeCode(pGreet, '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "Hello, OI!" << endl\n    return 0;\n}');
  assert('漏分号 → CE 且行号映射回原文', r.status === 'CE' && /第 5 行/.test(r.details[0].error || '') && /return 0;/.test(r.details[0].error || '') && !/line 10/.test(r.details[0].error || ''), r.details[0].error || '');
  r = await J.judgeCode(pGreet, '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "Hello, OI!" << endl\n    Return 0;\n}');
  assert('两处都写错 → CE 且指向第 5 行', r.status === 'CE' && /第 5 行/.test(r.details[0].error || '') && !/line 10/.test(r.details[0].error || ''), r.details[0].error || '');
  r = await J.judgeCode(pGreet, '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "Hello, OI!" << endl;\n    return 0;\n}');
  assert('改对后 → AC 满分', r.status === 'AC' && r.score === pGreet.points, r.status + ' ' + r.score);

  console.log('\n[3.5] 图形题：严格逐字比对');
  const pA2 = byId['c1-a2'];
  r = await J.judgeCode(pA2, '#include <iostream>\nusing namespace std;\nint main(){cout<<"*"<<endl;cout<<"***"<<endl;cout<<"*****"<<endl;cout<<"*******"<<endl;return 0;}');
  assert('等腰三角形丢掉前导空格 → WA 0 分', r.status === 'WA' && r.score === 0, r.status + ' ' + r.score);
  r = await J.judgeCode(pA2, solutions['c1-a2']);
  assert('等腰三角形标准答案 → AC 满分', r.status === 'AC' && r.score === pA2.points, r.status + ' ' + r.score);

  console.log('\n[4] 输出比对容错');
  assert('行尾空格忽略', J.compareOutput('8  \n', '8\n'));
  assert('末尾空行忽略', J.compareOutput('8\n\n\n', '8'));
  assert('浮点 2.00 == 2.0', J.compareOutput('2.00\n', '2.0\n'));
  assert('多词逐词比较', J.compareOutput('3 1 3.5\n', '3 1 3.50\n'));
  assert('错误值不通过', !J.compareOutput('9\n', '8\n'));
  assert('少一行不通过', !J.compareOutput('*\n**\n', '*\n**\n***\n'));
  assert('严格模式：逐字相同通过', J.compareOutput('  *  \n', '  *\n', true));
  assert('严格模式：丢掉前导空格不通过', !J.compareOutput('*\n', '  *\n', true));
  assert('严格模式：中间空格数不同不通过', !J.compareOutput('* *\n', '*  *\n', true));
  assert('普通数值题仍忽略多余空格', J.compareOutput('8   15\n', '8 15\n'));

  console.log('\n[5] 客观题判题');
  assert('单选正确', J.checkAnswer(byId['c1-1'], '3').pass);
  assert('单选错误', !J.checkAnswer(byId['c1-1'], '0').pass);
  assert('判断正确', J.checkAnswer(byId['c1-3'], 'true').pass);
  assert('判断错误', !J.checkAnswer(byId['c1-3'], 'false').pass);
  assert('读程序答案正确', J.checkAnswer(byId['c1-5'], 'Hello OI\nHello\nOI\nHello OI').pass);
  assert('读程序答案错误', !J.checkAnswer(byId['c1-5'], 'Hello OI\nHello OI').pass);

  console.log('\n[6] 直接运行 / 自测运行');
  r = await J.runCode('#include <iostream>\nusing namespace std;\nint main(){int a;cin>>a;cout<<a*2<<endl;return 0;}', '21\n');
  assert('runCode 捕获 stdout', r.status === 'OK' && r.output === '42\n', JSON.stringify(r));

  console.log(`\n结果：${pass} 通过，${fail} 失败\n`);
  process.exit(fail ? 1 : 0);
})();
