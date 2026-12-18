/* 题库源文件（教师用，含标准答案）
 * 改题后运行：node tools/build.js
 * 会重新生成 js/data.js（部署用，已剥离答案）与 tools/answer-key.md（教师答案）
 *
 * 这是「信息竞赛入门」配套题库（选拔班），目前做前两课，约 20 题。
 * 聚焦：熟悉代码框架、输入输出、声明变量；题目为入门题 + 趣味数学题。
 * 全部代码用万能头 #include <bits/stdc++.h>（判题端会自动展开，学生照抄即可）。
 * 题目 id 用 c1-/c2- 前缀，与原 cpp-oj 的 w1-/w2- 完全隔离，互不串成绩。
 *
 * 判题引擎 JSCPP（已改造为 BigInt 内核，完整支持 64 位 long long）支持：
 * cin/cout、int/double/char、long long、if、for/while、数组、函数、递归、
 * iomanip、cmath、cstdio、三目；仍不支持 string / vector / sort 等 STL。
 * long long 可精确到 9.2×10¹⁸（含字面量与四则运算），见 c2-12、c2-13。
 *
 * 题型 type:
 *   choice  单选  options[] + answer(下标)
 *   judge   判断  answer(true/false)
 *   output  读程序写结果  snippet + answer(字符串，多行用 \n)
 *   fill    代码填空  snippet(含 ___) + answer(字符串数组，去空白比对)
 *   code    编程题  starter + tests[{in}] + solution(标准答案)
 *   figure  题面配图（相对 oj 目录的图片路径，如 img/star-tower.svg）
 */
module.exports = {
  meta: {
    title: '信息竞赛入门 OJ',
    school: '重庆八中',
    version: 1
  },
  weeks: [
    {
      id: 1, title: '走进信息竞赛', topic: '竞赛流程 · 代码框架 · 第一个程序',
      knowledge: [
        '信息学竞赛分初赛（单选/判断/读程序/完善程序，全是选择题）和复赛（编程题）',
        '路线：CSP-J → CSP-S → 省选 → NOI；CSP-S 及以后基本都是编程题',
        'C++ 程序有固定框架：#include <bits/stdc++.h>、using namespace std;、int main()',
        'cout << 内容 << endl; 输出并换行；语句末尾要有英文分号',
        '输出只给答案，多一个字都会判错'
      ],
      problems: [
        { id: 'c1-1', type: 'choice', title: '程序从哪里开始', points: 10,
          desc: '一个标准的 C++ 程序，总是从下面哪个函数开始执行？',
          options: ['main()', 'include()', 'cout()', 'start()'], answer: 0,
          analysis: 'main 函数是 C++ 程序唯一的入口，无论它写在文件哪里，都从 main 的第一条语句开始执行。' },
        { id: 'c1-2', type: 'choice', title: '初赛考什么', points: 10,
          desc: '信息学竞赛的初赛，题型主要是下面哪一类？',
          options: ['全是选择题（单选、判断、读程序、完善程序）', '全是编程题', '只考打字速度', '只考面试'], answer: 0,
          analysis: '初赛是笔试，题型为单选、判断、读程序、完善程序，都是选择题；复赛才是上机编程题。' },
        { id: 'c1-3', type: 'judge', title: '复赛的题型', points: 10,
          desc: '信息学竞赛的复赛（包括 CSP-J、CSP-S 的复赛）考的是编程题。', answer: true,
          analysis: '复赛上机写程序解决算法题；CSP-S 及更高级别的比赛基本都是编程题。' },
        { id: 'c1-4', type: 'judge', title: '输出不能多写字', points: 10,
          desc: '题目只要求输出一个数字时，多写"答案是"三个字仍然算通过。', answer: false,
          analysis: '评测严格比对输出，多余文字会导致答案错误。竞赛输出只要答案本身。' },
        { id: 'c1-5', type: 'output', title: '读程序：两行输出', points: 10,
          desc: '写出下面程序的运行结果（如果有两行，请分两行填写）。',
          snippet: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "Hello" << endl;\n    cout << "OI";\n    return 0;\n}',
          answer: 'Hello\nOI',
          analysis: '第一行输出 Hello 后换行；第二行输出 OI，没有换行。' },
        { id: 'c1-6', type: 'output', title: '读程序：算一算', points: 10,
          desc: '写出下面程序的运行结果。',
          snippet: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << 2026 << endl;\n    cout << 1 + 1 << endl;\n    return 0;\n}',
          answer: '2026\n2',
          analysis: '第一行输出 2026；第二行输出表达式 1+1 的结果 2。' },
        { id: 'c1-7', type: 'code', title: '输出问候语', points: 20,
          desc: '不用读入任何数据，直接输出一行：Hello, OI!（末尾要换行）。',
          snippet: '输出：Hello, OI!',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 在这里输出 Hello, OI! 并换行\n\n    return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "Hello, OI!" << endl;\n    return 0;\n}',
          analysis: '一行 cout 就够了。注意逗号后有个空格，引号和分号都要用英文半角。' },
        { id: 'c1-8', type: 'code', title: '打印星号塔', points: 20,
          desc: '不用读入数据，只用 cout 输出右侧这样的 3 行星号塔，每行末尾都要换行。',
          figure: 'img/star-tower.svg',
          snippet: '*\n**\n***',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 输出 3 行：*、**、***\n\n    return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "*" << endl;\n    cout << "**" << endl;\n    cout << "***" << endl;\n    return 0;\n}',
          analysis: '每行一个 cout，末尾加 endl 换行。先照着框架写，把三行输出摆进 main 里。' },
        { id: 'c1-9', type: 'code', title: '我的竞赛名片', points: 20,
          desc: '不用读入数据，输出三行：第一行 I love OI，第二行 C++ rules，第三行 2026。每行都要换行。',
          snippet: '输出：\nI love OI\nC++ rules\n2026',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 输出三行，注意空格和大小写\n\n    return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "I love OI" << endl;\n    cout << "C++ rules" << endl;\n    cout << 2026 << endl;\n    return 0;\n}',
          analysis: '三行三个 cout。注意 "I love OI" 里空格的位置，以及 C++ 的两个加号。' },
        { id: 'c1-a1', type: 'code', adv: true, title: '输出一个方形', points: 30,
          desc: '不用读入数据，只用 cout 输出下面这个 3 行、每行 3 个星号的方形，每行末尾换行。',
          snippet: '***\n***\n***',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 三行，每行三个星号\n\n    return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "***" << endl;\n    cout << "***" << endl;\n    cout << "***" << endl;\n    return 0;\n}',
          analysis: '还是只用 cout。每行输出三个星号再换行，重复三次。' }
      ]
    },
    {
      id: 2, title: '变量与输入输出', topic: '声明变量 · cin/cout · A+B 与入门题',
      knowledge: [
        '变量是内存中有名字的盒子，用来装数据',
        '先声明再使用：int a; 申请一个叫 a 的整数盒子；a = 5; 把值放进去',
        '声明是为了给数据起名、留位置，让电脑认识它；类型决定能装什么（int 整数、double 小数）',
        'cin >> 读输入，cout << 出输出，方向相反',
        'A+B 的套路：声明 → 读入 → 计算 → 输出'
      ],
      problems: [
        { id: 'c2-1', type: 'choice', title: '声明变量', points: 10,
          desc: '语句 `int a;` 做了什么？',
          options: ['声明一个名为 a 的整型变量', '把 a 的值设为 0', '输出 a', '定义一个函数 a'], answer: 0,
          analysis: 'int a; 申请一个能放整数的空间，名字叫 a。想给初值应写 int a = 0;。' },
        { id: 'c2-2', type: 'choice', title: '为什么要声明', points: 10,
          desc: '使用变量前要先声明，最主要的原因是什么？',
          options: ['让电脑先知道有这个变量、给它留好位置', '为了让程序跑得更快', '为了让代码更好看', '没有原因，可以不声明'], answer: 0,
          analysis: '声明就是告诉编译器：有一个叫这个名字、这种类型的变量，请为它分配空间。之后才能给它赋值、使用它。' },
        { id: 'c2-3', type: 'judge', title: '连续输入', points: 10,
          desc: '`cin >> a >> b;` 可以一次读入两个数，输入时用空格或换行隔开。', answer: true,
          analysis: 'cin 会自动跳过空格、换行、制表符，所以两种输入方式都可以。' },
        { id: 'c2-4', type: 'judge', title: '赋值不是等于', points: 10,
          desc: '在 C++ 里，`a = 5;` 表示把 5 放进变量 a，而不是判断 a 是否等于 5。', answer: true,
          analysis: '单个等号是赋值，把右边的值放进左边的变量；判断相等要另外的写法，后面课会学。' },
        { id: 'c2-5', type: 'output', title: '读程序：赋值覆盖', points: 10,
          desc: '写出程序的运行结果。',
          snippet: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int x = 5;\n    x = 10;\n    cout << x << endl;\n    return 0;\n}',
          answer: '10',
          analysis: 'x = 10; 把盒子里的 5 换成了 10，所以输出 10。' },
        { id: 'c2-6', type: 'output', title: '读程序：表达式', points: 10,
          desc: '写出程序的运行结果（两个数之间有一个空格）。',
          snippet: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a = 3, b = 5;\n    cout << a + b << " " << a * b;\n    return 0;\n}',
          answer: '8 15',
          analysis: 'a+b=8，a*b=15，中间输出一个空格，所以结果是「8 15」。' },
        { id: 'c2-7', type: 'code', title: 'A + B 问题', points: 20,
          desc: '输入两个整数 a、b（-1000 ≤ a,b ≤ 1000），输出它们的和。这是竞赛最经典的入门题。',
          snippet: '输入：3 5\n输出：8',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 输出 a+b\n\n    return 0;\n}',
          tests: [{ in: '3 5\n' }, { in: '0 0\n' }, { in: '-4 9\n' }, { in: '100 250\n' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    cout << a + b << endl;\n    return 0;\n}',
          analysis: '先 cin 读入，再 cout 输出表达式 a+b；不要写提示语。' },
        { id: 'c2-8', type: 'code', title: '两倍的数', points: 20,
          desc: '输入一个整数 x（-1000 ≤ x ≤ 1000），输出它的 2 倍。',
          snippet: '输入：7\n输出：14',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int x;\n    cin >> x;\n    // 输出 x 的 2 倍\n\n    return 0;\n}',
          tests: [{ in: '7\n' }, { in: '0\n' }, { in: '-3\n' }, { in: '1000\n' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int x;\n    cin >> x;\n    cout << x * 2 << endl;\n    return 0;\n}',
          analysis: '读入 x 后输出 x*2。x+x 也可以，但乘法更直接。' },
        { id: 'c2-9', type: 'code', title: '三个数的和', points: 20,
          desc: '输入三个整数 a、b、c，输出它们的和。',
          snippet: '输入：1 2 3\n输出：6',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b, c;\n    cin >> a >> b >> c;\n    // 输出三个数的和\n\n    return 0;\n}',
          tests: [{ in: '1 2 3\n' }, { in: '10 20 30\n' }, { in: '-1 5 -2\n' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b, c;\n    cin >> a >> b >> c;\n    cout << a + b + c << endl;\n    return 0;\n}',
          analysis: '读三个数，输出 a+b+c。练的就是"声明多个变量 → 一次读入 → 输出"。' },
        { id: 'c2-10', type: 'code', title: '交换输出', points: 20,
          desc: '输入两个整数 a、b，先输出 b，再输出 a，两个数之间用一个空格隔开。',
          snippet: '输入：3 8\n输出：8 3',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 先输出 b，再输出 a\n\n    return 0;\n}',
          tests: [{ in: '3 8\n' }, { in: '0 5\n' }, { in: '-2 -1\n' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    cout << b << " " << a << endl;\n    return 0;\n}',
          analysis: '不用真的交换变量，输出时把顺序倒过来即可：先输出 b，再输出 a。' },
        { id: 'c2-11', type: 'code', title: '长方形周长', points: 20,
          desc: '输入长方形的长 a 和宽 b（都是整数），输出它的周长。',
          snippet: '输入：3 5\n输出：16',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 周长 = (长 + 宽) × 2\n\n    return 0;\n}',
          tests: [{ in: '3 5\n' }, { in: '1 1\n' }, { in: '10 20\n' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    cout << (a + b) * 2 << endl;\n    return 0;\n}',
          analysis: '周长 = (a+b)*2。注意括号，先算和再乘 2。这是一道简单的数学应用题。' },
        { id: 'c2-a1', type: 'code', adv: true, title: '鸡兔同笼（趣味）', points: 30,
          desc: '输入总头数 h 和总脚数 f，输出兔子的只数和鸡的只数（空格隔开）。保证有解。',
          snippet: '输入：35 94\n输出：12 23',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int h, f;\n    cin >> h >> f;\n    // 兔 4 脚、鸡 2 脚；先算兔，再用总头数减出鸡\n\n    return 0;\n}',
          tests: [{ in: '35 94\n' }, { in: '10 32\n' }, { in: '1 4\n' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int h, f;\n    cin >> h >> f;\n    int rabbit = (f - 2 * h) / 2;\n    int chicken = h - rabbit;\n    cout << rabbit << " " << chicken << endl;\n    return 0;\n}',
          analysis: '假设全是鸡有 2h 只脚，多出的脚 f-2h 都是兔子多出的 2 只脚，兔 = (f-2h)/2，鸡 = h-兔。古老趣味题，一步算出。' },
        { id: 'c2-12', type: 'code', title: '大数读出来（long long）', points: 20,
          desc: 'int 最大约 21 亿，装不下更大的整数。输入一个可能很大的整数 n（最大到 9×10¹⁸），原样输出它。提示：把变量声明为 long long。',
          snippet: '输入：10000000000\n输出：10000000000',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    long long n;\n    cin >> n;\n    // 原样输出 n\n\n    return 0;\n}',
          tests: [{ in: '10000000000\n' }, { in: '9007199254740993\n' }, { in: '1000000000000000000\n' }, { in: '-9223372036854775807\n' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    long long n;\n    cin >> n;\n    cout << n << endl;\n    return 0;\n}',
          analysis: 'int 只有约 21 亿的范围，更大的数要用 long long（约 9.2×10¹⁸）。cin/cout 读写 long long 和 int 写法完全一样，只是变量类型换成 long long。' },
        { id: 'c2-13', type: 'code', title: '大数相乘（CSP-J 真题考点）', points: 20,
          desc: '输入两个整数 a、b（都在 10⁹ 以内），输出它们的乘积。注意：a*b 的结果会超过 int 范围，两个乘数都要先声明为 long long。这是 CSP-J 复赛的高频考点。',
          snippet: '输入：100000 100000\n输出：10000000000',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    long long a, b;\n    cin >> a >> b;\n    // 输出 a * b\n\n    return 0;\n}',
          tests: [{ in: '100000 100000\n' }, { in: '1000000000 1000000000\n' }, { in: '123456 1000000\n' }, { in: '-100000 100000\n' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    long long a, b;\n    cin >> a >> b;\n    cout << a * b << endl;\n    return 0;\n}',
          analysis: '10⁹ × 10⁹ = 10¹⁸，远超 int 的 21 亿，必须用 long long。关键：乘号两边的变量都要是 long long；如果只把结果赋给 long long、而 a、b 还是 int，右边会先按 int 算错再赋值，这就是经典的"爆 int"。CSP-J 2022 复赛第一题《乘方》考的就是这个。' }
      ]
    }
  ]
};
