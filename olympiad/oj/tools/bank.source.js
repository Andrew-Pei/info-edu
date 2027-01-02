/* 题库源文件（教师用，含标准答案）
 * 改题后运行：node tools/build.js
 * 会重新生成 js/data.js（部署用，已剥离答案）与 tools/answer-key.md（教师答案）
 *
 * 这是「信息竞赛入门」配套题库（选拔班），目前做前两课：31 题 / 400 分；每课基础任务 100 分、进阶挑战 100 分。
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
 *   figure  题面配图（相对 oj 目录的图片路径，仅用于流程图等，不要放仿终端/输出窗口的图）
 *   exact   仅用于 code：true 时严格逐字比对（空格、缩进都不容错），
 *           用于图形排版、固定字符串等空格本身有意义的题；普通数值题不设置。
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
        '信息学竞赛分初赛（不用上机，考选择题和读程序）和复赛（上机写程序）',
        '路线：CSP-J → CSP-S → 省选 → NOI，再往上是国家队选拔、IOI 国际赛',
        'C++ 程序有固定框架：#include <bits/stdc++.h>、using namespace std;、int main()',
        '程序从 main 函数开始执行；语句结尾用英文分号，代码里的符号都用英文半角',
        'cout << 内容 << endl; 输出并换行；输出只给答案，多一个字都会判错'
      ],
      problems: [
        { id: 'c1-1', type: 'choice', title: '程序的入口', points: 10,
          desc: '一个 C++ 程序从哪里开始执行？',
          options: [
            '从文件里第一条能执行的语句开始',
            '从第一次出现 cout 的地方开始',
            '从 main 函数开始，而且 main 必须写在文件最前面',
            '从 main 函数开始，main 写在哪个位置都可以'
          ], answer: 3,
          analysis: 'C++ 程序总是从 main 函数开始执行。main 写在其他函数前面或后面都可以，cout 只是普通语句，程序不会从那里开始。' },
        { id: 'c1-2', type: 'choice', title: '晋级路线', points: 10,
          desc: '从入门一路打到全国赛，下面哪条路线的顺序是对的？',
          options: [
            'CSP-J → 省选 → CSP-S → NOI',
            'CSP-J → CSP-S → 省选 → NOI',
            'CSP-J → NOI → CSP-S → 省选',
            'CSP-S → CSP-J → 省选 → NOI'
          ], answer: 1,
          analysis: '先参加 CSP-J（入门级），再参加 CSP-S（提高级），之后是省选，进入省队后参加 NOI 全国赛。最后的国家队再参加 IOI 国际赛。' },
        { id: 'c1-3', type: 'judge', title: '初赛和复赛', points: 10,
          desc: 'CSP-J 和 CSP-S 都分初赛、复赛：初赛不用上机，复赛要上机写程序。', answer: true,
          analysis: '初赛（第一轮）考选择题和读程序，不用上机；复赛（第二轮）要上机写程序并提交，由评测机测试。' },
        { id: 'c1-4', type: 'judge', title: '多写提示语会怎样', points: 10,
          desc: '题目要求输出一个整数。小王在答案前面多输出了“答案是：”几个字，只要后面的数算对了，一样能通过评测。', answer: false,
          analysis: '评测机会把你的输出和标准答案逐字比对。多出的“答案是：”会导致答案错误，所以程序只能输出题目要求的答案。' },
        { id: 'c1-5', type: 'output', title: '读程序：endl 的位置', points: 10,
          desc: '写出下面程序的运行结果（每一行输出都要写出来）。',
          snippet: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "Hello" << " " << "OI" << endl;\n    cout << "Hello" << endl << "OI" << endl;\n    cout << "Hello ";\n    cout << "OI";\n    return 0;\n}',
          answer: 'Hello OI\nHello\nOI\nHello OI',
          analysis: 'endl 表示换行，写在哪里就在哪里结束当前行。第一条语句输出 Hello OI；第二条语句中途用 endl 把 Hello 和 OI 分成了两行；最后两条语句都没有再换行，Hello 后面有个空格，所以最后一行是 Hello OI。' },
        { id: 'c1-6', type: 'output', title: '读程序：数字和字符串', points: 10,
          desc: '写出下面程序的运行结果。',
          snippet: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << 1 + 2 << "3" << endl;\n    cout << "1" << 2 + 3 << endl;\n    cout << 10 - 4;\n    return 0;\n}',
          answer: '33\n15\n6',
          analysis: '双引号里的 "3" 是字符串，原样输出；没加引号的 1 + 2、2 + 3、10 - 4 是算式，会先算出结果再输出。第一行得到 3 和 "3" 拼成的 33，第二行得到 1 和 5 拼成的 15，第三行输出 6。' },
        { id: 'c1-7', type: 'code', title: '输出问候语', points: 20, exact: true,
          desc: '输出一行 Hello, OI!（逗号后面有一个空格，感叹号是英文的）。\n输入格式：没有输入。\n输出格式：一行文字 Hello, OI!，末尾换行。',
          snippet: '输出：Hello, OI!',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 在这里输出 Hello, OI! 并换行\n\n    return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "Hello, OI!" << endl;\n    return 0;\n}',
          analysis: '一条 cout 就够了。注意 Hello 后面的逗号、逗号后的空格、末尾的感叹号，全部要用英文半角。' },
        { id: 'c1-8', type: 'code', title: '打印星号塔', points: 20, exact: true,
          desc: '只用 cout 输出一个 3 行的星号塔：第 1 行 1 个星号，第 2 行 2 个，第 3 行 3 个。每行末尾都要换行。\n输入格式：没有输入。\n输出格式：3 行，第 i 行有 i 个星号 *，行首没有空格。',
          snippet: '*\n**\n***',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 输出三行：*、**、***\n\n    return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "*" << endl;\n    cout << "**" << endl;\n    cout << "***" << endl;\n    return 0;\n}',
          analysis: '每行一条 cout，末尾加 endl 换行。先照着框架写，再把三行输出放进 main 里面。' },
        { id: 'c1-a1', type: 'code', adv: true, title: '空心方框', points: 20, exact: true,
          desc: '只用 cout 输出一个 4 行 4 列的空心方框：四周是星号，里面是空格。每行末尾换行。\n输入格式：没有输入。\n输出格式：4 行，每行正好 4 个字符。',
          snippet: '****\n*  *\n*  *\n****',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 四行，中间两行的星号之间有两个空格\n\n    return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "****" << endl;\n    cout << "*  *" << endl;\n    cout << "*  *" << endl;\n    cout << "****" << endl;\n    return 0;\n}',
          analysis: '中间两行是「星号 + 两个空格 + 星号」，长度也是 4。空格也是输出的一部分，少打或多打都会判错。' },
        { id: 'c1-a2', type: 'code', adv: true, title: '等腰三角形', points: 20, exact: true,
          desc: '只用 cout 输出下面这个 4 行的等腰三角形，每行末尾换行。注意每行前面的空格也要原样输出。\n输入格式：没有输入。\n输出格式：4 行，第 1 行 1 个星号，往下每行多 2 个星号，并整体居中。',
          snippet: '   *\n  ***\n *****\n*******',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 每行先输出空格，再输出星号\n\n    return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "   *" << endl;\n    cout << "  ***" << endl;\n    cout << " *****" << endl;\n    cout << "*******" << endl;\n    return 0;\n}',
          analysis: '第 1 行先打 3 个空格再打 1 个星号；第 2 行 2 个空格、3 个星号；第 3 行 1 个空格、5 个星号；第 4 行 0 个空格、7 个星号。每行一共 7 个字符，这样才居中对齐。' },
        { id: 'c1-a3', type: 'code', adv: true, title: '文字卡片边框', points: 20, exact: true,
          desc: '只用 cout 输出下面这张文字卡片，边框、竖线和空格都要和样例完全一致，每行末尾换行。\n输入格式：没有输入。\n输出格式：4 行，上下是 + 和 - 组成的边框，中间两行两侧是竖线。',
          snippet: '+--------------+\n|  Hello, OI!  |\n|  CSP-J 2026  |\n+--------------+',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 先数好每行的字符数再下手：边框 16 个字符，框内每行 14 个字符\n\n    return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "+--------------+" << endl;\n    cout << "|  Hello, OI!  |" << endl;\n    cout << "|  CSP-J 2026  |" << endl;\n    cout << "+--------------+" << endl;\n    return 0;\n}',
          analysis: '先数清字符：加号之间是 14 个减号；中间两行两条竖线之间各是 14 个字符，文字左右各留 2 个空格。逐行对照样例检查，竖线也要对齐。' },
        { id: 'c1-a4', type: 'code', adv: true, title: '菱形', points: 20, exact: true,
          desc: '只用 cout 输出下面这个 5 行菱形。每行前面的空格也是输出的一部分，每行末尾换行。\n输入格式：没有输入。\n输出格式：5 行，第 1 行 2 个空格加 1 个星号，第 3 行 5 个星号。',
          snippet: '  *\n ***\n*****\n ***\n  *',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 上半部分：空格从 2 个减到 0 个，星号从 1 个加到 5 个；下半部分对称回来\n\n    return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "  *" << endl;\n    cout << " ***" << endl;\n    cout << "*****" << endl;\n    cout << " ***" << endl;\n    cout << "  *" << endl;\n    return 0;\n}',
          analysis: '前 3 行空格依次是 2、1、0 个，星号依次是 1、3、5 个；后 2 行与第 2、1 行对称。空格要写进字符串里面，例如两个空格加一个星号写成 "  *"。' },
        { id: 'c1-a5', type: 'code', adv: true, title: '沙漏', points: 20, exact: true,
          desc: '只用 cout 输出下面这个 5 行的沙漏：上下两行各 5 个星号，往里每层少 2 个星号，并居中。每行末尾换行，每行前面的空格也要原样输出。\n输入格式：没有输入。\n输出格式：5 行，第 1、5 行各 5 个星号，第 2、4 行是 1 个空格加 3 个星号，第 3 行是 2 个空格加 1 个星号。',
          snippet: '*****\n ***\n  *\n ***\n*****',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 五行：每行先打前面的空格，再打星号\n\n    return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "*****" << endl;\n    cout << " ***" << endl;\n    cout << "  *" << endl;\n    cout << " ***" << endl;\n    cout << "*****" << endl;\n    return 0;\n}',
          analysis: '先看每一行前面有几个空格、后面有几个星号：第 1 行 0 个空格 5 个星号，第 2 行 1 个空格 3 个星号，第 3 行 2 个空格 1 个星号，第 4、5 行再对称回去。空格要写在字符串里，例如 " ***" 前面有一个空格。' }
      ]
    },
    {
      id: 2, title: '变量与输入输出', topic: '声明变量 · cin/cout · A+B 与入门题',
      knowledge: [
        '变量是内存里一块有名字的空间，用来存数据；先声明，再赋值，然后才能使用',
        'int a; 申请一个存整数的空间 a；int a = 5; 在声明的同时存入 5',
        '类型决定能存什么：int 存整数（约 ±21 亿），double 存小数，long long 存更大的整数',
        'cin >> 读入数据，cout << 输出结果，方向相反',
        'A+B 的写法：声明 → 读入 → 计算 → 输出'
      ],
      problems: [
        { id: 'c2-1', type: 'choice', title: '刚声明的变量', points: 5,
          desc: '执行语句 `int a;` 之后，下面说法正确的是？',
          options: [
            'a 的值自动变成 0',
            'a 的值自动变成 0.0',
            '已经为 a 留好了空间，但里面还没有存值，使用前要先赋值',
            '这行语句什么也没做，a 还不存在'
          ], answer: 2,
          analysis: 'int a; 只是向电脑申请了一块存整数的空间并起名 a，不会自动放一个值进去。使用变量参与计算前必须先赋值；如果想一开始就是 0，要写成 int a = 0;。' },
        { id: 'c2-2', type: 'choice', title: '读入一个数', points: 5,
          desc: '已经声明了 `int a;`，要把输入的第一个整数存进 a，正确的写法是？',
          options: ['cin >> a;', 'cin << a;', 'cout >> a;', 'cin >> "a";'], answer: 0,
          analysis: 'cin 是输入，箭头朝变量（>>）；cout 是输出，箭头朝屏幕（<<）。cin 后面写变量名 a，不能加引号。' },
        { id: 'c2-3', type: 'judge', title: '一次读两个数', points: 5,
          desc: '执行 cin >> a >> b; 时，输入的两个数之间只能用空格隔开，不能用回车换行。', answer: false,
          analysis: 'cin 会自动跳过空格和换行。写成 3 5，或者把 3 和 5 分两行写，都能正确读进 a 和 b。' },
        { id: 'c2-4', type: 'judge', title: '用自己更新自己', points: 5,
          desc: '已声明 int a = 5;，再执行 a = a + 2;，语句执行后 a 的值变成 7。', answer: true,
          analysis: '先算右边：a + 2 = 7；再把 7 存回左边的 a。所以 a 从 5 变成了 7。' },
        { id: 'c2-5', type: 'output', title: '读程序：交换变量', points: 5,
          desc: '写出下面程序的运行结果（三个数之间各有一个空格）。',
          snippet: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a = 3, b = 5, t;\n    t = a;\n    a = b;\n    b = t;\n    cout << a << " " << b << " " << t;\n    return 0;\n}',
          answer: '5 3 3',
          analysis: 't 先存下 a 原来的值 3；a 变成 b 的值 5；b 再拿到 t 里的 3。交换完成后 a=5、b=3，而 t 里仍然是 3，所以输出 5 3 3。' },
        { id: 'c2-6', type: 'output', title: '读程序：一步步算', points: 5,
          desc: '写出下面程序的运行结果（两个数之间有一个空格）。',
          snippet: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a = 4;\n    a = a * 3;\n    int b = a - 5;\n    a = b + a;\n    cout << a << " " << b;\n    return 0;\n}',
          answer: '19 7',
          analysis: 'a 先变成 4×3=12；b = 12-5=7；最后 a = 7+12=19。每一步都用变量当时的值来算，所以结果是 19 7。' },
        { id: 'c2-7', type: 'code', title: 'A + B 问题', points: 10,
          desc: '输入两个整数 a 和 b，输出它们的和。\n输入格式：一行，两个整数 a、b，用空格隔开，-1000 ≤ a, b ≤ 1000。\n输出格式：一个整数，表示 a+b。',
          snippet: '输入：3 5\n输出：8',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 输出 a + b\n\n    return 0;\n}',
          tests: [
            { in: '3 5\n' }, { in: '0 0\n' }, { in: '-4 9\n' }, { in: '100 250\n' },
            { in: '1000 1000\n' }, { in: '-1000 -1000\n' }, { in: '  7   8  \n' }, { in: '12\n-30\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    cout << a + b << endl;\n    return 0;\n}',
          analysis: '先 cin 读入两个数，再输出表达式 a+b。只输出结果本身，不要写“和是”之类的提示语。' },
        { id: 'c2-8', type: 'code', title: '长方形的周长和面积', points: 10,
          desc: '输入长方形的长 a 和宽 b，输出它的周长和面积。\n输入格式：一行，两个整数 a、b（1 ≤ a, b ≤ 10000）。\n输出格式：两行，第一行是周长 (a+b)×2，第二行是面积 a×b。',
          snippet: '输入：3 5\n输出：16\n24',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 第一行输出周长，第二行输出面积\n\n    return 0;\n}',
          tests: [
            { in: '3 5\n' }, { in: '1 1\n' }, { in: '10 20\n' }, { in: '100 100\n' },
            { in: '999 1000\n' }, { in: '10000 10000\n' }, { in: '1 10000\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    cout << (a + b) * 2 << endl;\n    cout << a * b << endl;\n    return 0;\n}',
          analysis: '周长 =(a+b)*2，括号不能省，少了括号会先算 b*2；面积 = a*b。两行各用一条 cout 加 endl。' },
        { id: 'c2-9', type: 'code', title: '买文具', points: 10,
          desc: '笔记本每本 4 元，笔每支 3 元。小明买了 n 本笔记本和 m 支笔，付了一张 50 元纸币。请输出应付的金额和应找回的金额。\n输入格式：一行，两个整数 n、m（0 ≤ n, m ≤ 5）。\n输出格式：两行，第一行应付金额，第二行找零。',
          snippet: '输入：3 2\n输出：18\n32',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n, m;\n    cin >> n >> m;\n    // 先算总价，再算找零\n\n    return 0;\n}',
          tests: [
            { in: '3 2\n' }, { in: '0 0\n' }, { in: '5 5\n' }, { in: '1 0\n' },
            { in: '0 1\n' }, { in: '4 3\n' }, { in: '0 5\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n, m;\n    cin >> n >> m;\n    int total = 4 * n + 3 * m;\n    cout << total << endl;\n    cout << 50 - total << endl;\n    return 0;\n}',
          analysis: '先用一个变量存总价 total = 4*n + 3*m，再输出 total 和 50 - total。分两步写，比把长算式塞进一条 cout 更不容易错。' },
        { id: 'c2-10', type: 'code', title: '一共多少分钟', points: 10,
          desc: '输入小时数 h 和分钟数 m，输出一共是多少分钟。\n输入格式：一行，两个整数 h、m（0 ≤ h ≤ 24，0 ≤ m ≤ 59）。\n输出格式：一个整数，表示总分钟数。',
          snippet: '输入：2 30\n输出：150',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int h, m;\n    cin >> h >> m;\n    // 1 小时 = 60 分钟\n\n    return 0;\n}',
          tests: [
            { in: '2 30\n' }, { in: '0 45\n' }, { in: '10 0\n' }, { in: '24 59\n' },
            { in: '1 1\n' }, { in: '0 0\n' }, { in: '5 59\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int h, m;\n    cin >> h >> m;\n    cout << h * 60 + m << endl;\n    return 0;\n}',
          analysis: '先把小时换成分钟：h × 60，再加上现有的 m 分钟。写表达式时不用加括号，乘法本来就会先算。' },
        { id: 'c2-11', type: 'code', title: '找错：输入输出方向', points: 10,
          desc: '下面的程序想读入两个整数 a、b，并输出 a + b，但程序里有几处错误。请找出并改正，然后提交。\n输入格式：一行，两个整数 a、b，-1000 ≤ a, b ≤ 1000。\n输出格式：一个整数，表示 a+b。',
          snippet: '输入：3 5\n输出：8',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin << a << b;\n    cout >> a + b >> endl\n    return 0;\n}',
          tests: [
            { in: '3 5\n' }, { in: '0 0\n' }, { in: '-4 9\n' }, { in: '100 -100\n' },
            { in: '123 456\n' }, { in: '1000 -999\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    cout << a + b << endl;\n    return 0;\n}',
          analysis: 'cin 用 >> 把数据读进变量，cout 用 << 把结果送出去，两个方向正好相反；endl 后面的分号也不能漏。改对后程序应该输出 3 和 5 的和 8。' },
        { id: 'c2-12', type: 'code', title: '大数读出来（long long）', points: 10,
          desc: 'int 能存的最大整数约为 21 亿（2147483647），再大的数就装不下了。输入一个整数 n（9×10¹⁸ 以内），请原样输出它。\n输入格式：一行，一个整数 n，可能是很大的正数，也可能是绝对值很大的负数。\n输出格式：一个整数 n。\n提示：把变量声明为 long long。',
          snippet: '输入：10000000000\n输出：10000000000',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    long long n;\n    cin >> n;\n    // 原样输出 n\n\n    return 0;\n}',
          tests: [
            { in: '10000000000\n' }, { in: '9007199254740993\n' }, { in: '1000000000000000000\n' },
            { in: '-9223372036854775807\n' }, { in: '2147483648\n' }, { in: '0\n' },
            { in: '9000000000000000000\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    long long n;\n    cin >> n;\n    cout << n << endl;\n    return 0;\n}',
          analysis: 'int 大约只能存到 ±21 亿；更长的整数要用 long long，范围约 ±9.2×10¹⁸。用 cin、cout 读写 long long 和 int 的写法完全一样，只把类型换成 long long。' },
        { id: 'c2-13', type: 'code', title: '大数相乘', points: 10,
          desc: '输入两个整数 a、b（|a|, |b| ≤ 10⁹），输出 a × b。\n注意：10⁹ × 10⁹ = 10¹⁸，结果超过了 int 的范围，a、b 都要声明为 long long。\n输入格式：一行，两个整数 a、b。\n输出格式：一个整数，表示 a × b。',
          snippet: '输入：100000 100000\n输出：10000000000',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    long long a, b;\n    cin >> a >> b;\n    // 输出 a * b\n\n    return 0;\n}',
          tests: [
            { in: '100000 100000\n' }, { in: '1000000000 1000000000\n' }, { in: '123456 1000000\n' },
            { in: '-100000 100000\n' }, { in: '-1000000000 -1000000000\n' }, { in: '0 1000000000\n' },
            { in: '999999999 999999999\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    long long a, b;\n    cin >> a >> b;\n    cout << a * b << endl;\n    return 0;\n}',
          analysis: '10⁹ × 10⁹ = 10¹⁸，远超 int 的 21 亿，必须用 long long。乘号两边的变量都要是 long long：如果 a、b 还是 int，右边会先按 int 算错，再把错的结果存进 long long，这就是常说的“爆 int”。CSP-J 2022 复赛第一题《乘方》就考了这个知识点。' },
        { id: 'c2-a1', type: 'code', adv: true, title: '鸡兔同笼', points: 20,
          desc: '笼子里有若干只鸡和兔，一共 h 个头、f 只脚。输入 h 和 f，输出兔子的只数和鸡的只数，中间用空格隔开。保证输入有解。\n输入格式：一行，两个整数 h、f（1 ≤ h ≤ 10000）。\n输出格式：两个整数，依次是兔子的只数、鸡的只数。',
          snippet: '输入：35 94\n输出：12 23',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int h, f;\n    cin >> h >> f;\n    // 兔 4 只脚、鸡 2 只脚；先算兔，再用总头数减出鸡\n\n    return 0;\n}',
          tests: [
            { in: '35 94\n' }, { in: '10 32\n' }, { in: '1 4\n' }, { in: '5 10\n' },
            { in: '100 240\n' }, { in: '10000 20000\n' }, { in: '1 2\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int h, f;\n    cin >> h >> f;\n    int rabbit = (f - 2 * h) / 2;\n    int chicken = h - rabbit;\n    cout << rabbit << " " << chicken << endl;\n    return 0;\n}',
          analysis: '假设全是鸡，就只应该有 2h 只脚。实际多出的 f-2h 只脚，都是因为每只兔子比鸡多 2 只脚，所以兔 = (f-2h)÷2，鸡 = h-兔。注意输出顺序是先兔后鸡。' },
        { id: 'c2-a2', type: 'code', adv: true, title: '和差问题', points: 20,
          desc: '已知两个整数的和是 s，差是 d（大数减小数）。求这两个数，先输出较大的数，再输出较小的数，中间用空格隔开。\n输入格式：一行，两个整数 s、d（0 ≤ d ≤ s ≤ 100000），保证算出来是整数。\n输出格式：两个整数，依次是较大的数、较小的数。',
          snippet: '输入：20 4\n输出：12 8',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int s, d;\n    cin >> s >> d;\n    // 大数 = (和 + 差) / 2，小数 = (和 - 差) / 2\n\n    return 0;\n}',
          tests: [
            { in: '20 4\n' }, { in: '100 0\n' }, { in: '7 1\n' }, { in: '15 9\n' },
            { in: '0 0\n' }, { in: '1000 200\n' }, { in: '100000 100000\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int s, d;\n    cin >> s >> d;\n    int big = (s + d) / 2;\n    int small = (s - d) / 2;\n    cout << big << " " << small << endl;\n    return 0;\n}',
          analysis: '画线段图就能看出来：大数比小数多 d，如果把和再加上 d，正好是两个大数，所以大数 =(s+d)÷2，小数 =(s-d)÷2。题目保证能整除。' },
        { id: 'c2-a3', type: 'code', adv: true, title: '三位数的数字和', points: 20,
          desc: '输入一个三位正整数 n，输出它的百位、十位、个位数字之和。\n输入格式：一行，一个三位整数 n（100 ≤ n ≤ 999）。\n输出格式：一个整数，表示各位数字之和。\n提示：`/` 是整除，`%` 是取余数。例如 385 / 10 = 38，385 % 10 = 5。',
          snippet: '输入：385\n输出：16',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 分别取出百位、十位、个位\n\n    return 0;\n}',
          tests: [
            { in: '385\n' }, { in: '100\n' }, { in: '999\n' }, { in: '123\n' },
            { in: '909\n' }, { in: '250\n' }, { in: '707\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    int b = n / 100;\n    int s = n / 10 % 10;\n    int g = n % 10;\n    cout << b + s + g << endl;\n    return 0;\n}',
          analysis: '个位 = n % 10；十位 = n / 10 % 10，也就是先去掉个位，再取最后一位；百位 = n / 100。三个数字加起来输出即可。' },
        { id: 'c2-a4', type: 'code', adv: true, title: '秒数换算', points: 20,
          desc: '输入一个整数 s，表示一共过去了多少秒。把它换算成“小时 分钟 秒”输出，三个数用空格隔开。\n输入格式：一行，一个整数 s（0 ≤ s < 86400）。\n输出格式：三个整数 h、m、sec，依次表示小时、分钟、秒。\n提示：1 小时 = 3600 秒，1 分钟 = 60 秒，用 `/` 和 `%` 计算。',
          snippet: '输入：3725\n输出：1 2 5',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int s;\n    cin >> s;\n    // 先算小时，剩下的秒再分给分钟和秒\n\n    return 0;\n}',
          tests: [
            { in: '3725\n' }, { in: '0\n' }, { in: '59\n' }, { in: '60\n' },
            { in: '3599\n' }, { in: '3600\n' }, { in: '86399\n' }, { in: '7325\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int s;\n    cin >> s;\n    int h = s / 3600;\n    int m = s % 3600 / 60;\n    int sec = s % 60;\n    cout << h << " " << m << " " << sec << endl;\n    return 0;\n}',
          analysis: '先用 s / 3600 得到小时数 h；剩下的秒是 s % 3600，再除以 60 得到分钟数 m；最后 s % 60 就是秒数。也可以先算 m 再算 h，结果一样。' },
        { id: 'c2-a5', type: 'code', adv: true, title: '年龄问题', points: 20,
          desc: '今年小明 a 岁，爸爸 b 岁。请问多少年后，爸爸的年龄正好是小明的 2 倍？\n输入格式：一行，两个整数 a、b（1 ≤ a ≤ 100，2a ≤ b ≤ 1000），保证答案是整数。\n输出格式：一个整数，表示年数（今年正好是 2 倍时输出 0）。',
          snippet: '输入：10 32\n输出：12',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 过 x 年后：b + x = 2 * (a + x)，先解出 x 的表达式\n\n    return 0;\n}',
          tests: [
            { in: '10 32\n' }, { in: '5 10\n' }, { in: '1 10\n' }, { in: '20 50\n' },
            { in: '100 250\n' }, { in: '7 16\n' }, { in: '12 24\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    cout << b - 2 * a << endl;\n    return 0;\n}',
          analysis: '设 x 年后满足条件，那么 b + x = 2 × (a + x)，展开得 b + x = 2a + 2x，所以 x = b - 2a。把式子算出来直接输出即可。' }
      ]
    },
{
  "id": 4,
  "title": "数学思维与分支判断",
  "topic": "折半 · 周期与必败 · 黑白染色 · % 与 if",
  "knowledge": [
    "数学思维先想清楚，再让程序去算：折半、周期、染色都能把游戏变成算式",
    "折半：每问一次砍掉一半，满足 2^k ≥ n 的最小 k 就是最少次数（100 个数最多 7 次）",
    "必败局面：每次取 1~3 颗时，把局面凑成 4 的倍数，就能一直“跟着走”，n % 4 就是先手第一步该取几颗",
    "染色：1×2 骨牌永远盖一黑一白，所以黑白格数不相等时一定铺不满",
    "新工具 %：求余数，n % 4 == 0 表示 n 是 4 的倍数",
    "新工具 if/else：if (条件) 成立走前面，否则走 else；比较相等要写 ==，= 是赋值"
  ],
  "problems": [
    {
      "id": "c4-1",
      "type": "choice",
      "title": "猜数最少几次",
      "points": 10,
      "desc": "1 到 100 之间有一个整数，你每次报一个数，只被告知“大了”“小了”或“对了”。最少问几次，才能保证一定猜中？",
      "options": [
        "6 次",
        "7 次",
        "8 次",
        "50 次"
      ],
      "answer": 1,
      "analysis": "每问一次就把范围砍掉一半：100 → 50 → 25 → 13 → 7 → 4 → 2 → 1，一共 7 次。也可以看 2 的幂：2⁶ = 64 < 100，2⁷ = 128 ≥ 100，所以 7 次就够。"
    },
    {
      "id": "c4-2",
      "type": "choice",
      "title": "21 颗宝石的第一步",
      "points": 10,
      "desc": "桌上有 21 颗宝石，两人轮流拿，每次可以拿 1~3 颗，谁拿到最后一颗谁赢。先手第一次应该拿几颗，才能保证取胜？",
      "options": [
        "1 颗",
        "2 颗",
        "3 颗",
        "先手无论怎么拿都会输"
      ],
      "answer": 0,
      "analysis": "21 = 4 × 5 + 1。先手先拿 1 颗，之后对方拿 x 颗，你就拿 4 - x 颗，每一轮两人合计正好拿走 4 颗，最后第 21 颗一定落在你手上。先手第一步要拿的颗数就是 21 % 4 = 1。"
    },
    {
      "id": "c4-3",
      "type": "choice",
      "title": "切掉两格还能铺满吗",
      "points": 10,
      "desc": "8×8 的棋盘切掉左上角、右下角两个格子，还剩 62 格。用 31 块 1×2 骨牌（每块正好盖住相邻的两格）能不能正好铺满？",
      "options": [
        "能，62 是偶数，一定能铺满",
        "不能，切掉的两个角同色，剩下的黑白格数不相等",
        "能，从边上一块一块往里铺就行",
        "不能，因为棋盘太大，铺到中途一定不够"
      ],
      "answer": 1,
      "analysis": "相邻的两格一定一黑一白，所以一块骨牌永远盖住一黑一白。8×8 棋盘原来黑白各 32 格；左上角和右下角在棋盘上是同一种颜色，切掉后剩白 30 黑 32（或反过来），配不成 31 对，所以一定铺不满。这就是“染色”找不变量的思路。"
    },
    {
      "id": "c4-4",
      "type": "judge",
      "title": "n 天后的星期几",
      "points": 10,
      "desc": "今天是星期三，想知道 n 天后是星期几，可以用 (3 - 1 + n) % 7 + 1 这个式子算出来。",
      "answer": true,
      "analysis": "一星期 7 天一个循环。先把星期编号减 1 变成从 0 开始，加上 n 天，对 7 取余，再加 1 还原成 1~7。n = 0 时算出 (3-1+0) % 7 + 1 = 3，还是星期三，说明式子对得上。"
    },
    {
      "id": "c4-5",
      "type": "judge",
      "title": "= 和 ==",
      "points": 10,
      "desc": "要判断 n 是不是 4 的倍数，写成 if (n % 4 = 0) 和写成 if (n % 4 == 0) 效果一样。",
      "answer": false,
      "analysis": "= 是赋值（把右边的值存到左边），== 才是比较相等。写成 n % 4 = 0，编译时就会报错，程序根本跑不起来。判断“是不是”一律用 ==。"
    },
    {
      "id": "c4-6",
      "type": "output",
      "title": "读程序：取余与分支",
      "points": 10,
      "desc": "写出下面程序的运行结果（每一行输出都要写出来）。",
      "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a = 7, b = 3;\n    cout << a % b << \" \" << a / b << endl;\n    if (a % b == 0) {\n        cout << \"能整除\" << endl;\n    } else {\n        cout << \"不能整除\" << endl;\n    }\n    return 0;\n}",
      "answer": "1 2\n不能整除",
      "analysis": "7 % 3 = 1（余数），7 / 3 = 2（两个整数相除只留整数部分）。条件 1 == 0 不成立，所以走 else，输出“不能整除”。"
    },
    {
      "id": "c4-7",
      "type": "fill",
      "title": "填空：4 的倍数",
      "points": 10,
      "desc": "下面是“21 颗宝石，先手是否必败”的判断程序。把横线处补全，让程序判断 n 是不是 4 的倍数。只填横线里的条件，不要写分号。",
      "snippet": "int n;\ncin >> n;\nif (____) {                       // 补全：n 是 4 的倍数\n    cout << \"后手必胜\" << endl;\n} else {\n    cout << \"先手先取 \" << n % 4 << \" 颗\" << endl;\n}",
      "answer": [
        "n%4==0",
        "n % 4 == 0"
      ],
      "analysis": "n 是 4 的倍数，就是 n 除以 4 的余数为 0，写成 n % 4 == 0。注意比较相等用 ==，别写成 =。"
    },
    {
      "id": "c4-8",
      "type": "fill",
      "title": "填空：这一格是什么颜色",
      "points": 10,
      "desc": "棋盘的格子按行、列编号，左上角 (1,1) 是白格，黑白相间。下面程序要判断第 i 行第 j 列是不是白格，请补全横线处的条件。只填条件，不要写分号。",
      "snippet": "int i, j;\ncin >> i >> j;\nif (____) {                       // 补全：这一格是白格\n    cout << \"WHITE\" << endl;\n} else {\n    cout << \"BLACK\" << endl;\n}",
      "answer": [
        "(i+j)%2==0",
        "0==(i+j)%2"
      ],
      "analysis": "白格的行号与列号之和是偶数：(1,1) 得 2，(1,2) 得 3 是黑格。所以条件是 (i + j) % 2 == 0。括号不能丢，写成 i + j % 2 == 0 就先算 j % 2 了。"
    },
    {
      "id": "c4-9",
      "type": "code",
      "title": "先手取几颗",
      "points": 20,
      "desc": "桌上有 n 颗宝石，两人轮流拿，每次可以拿 1~3 颗，谁拿到最后一颗谁赢。问先手有没有必胜策略：有的话，输出先手第一次应该拿的颗数；没有（先手必败）输出 0。\n输入格式：一行，一个整数 n（1 ≤ n ≤ 1000）。\n输出格式：一个整数。",
      "snippet": "输入：21\n输出：1",
      "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // n 除以 4 的余数就是先手第一步该拿的颗数；余数是 0 说明先手必败\n\n    return 0;\n}",
      "tests": [
        {
          "in": "21\n"
        },
        {
          "in": "4\n"
        },
        {
          "in": "1\n"
        },
        {
          "in": "2\n"
        },
        {
          "in": "3\n"
        },
        {
          "in": "5\n"
        },
        {
          "in": "100\n"
        },
        {
          "in": "999\n"
        },
        {
          "in": "7\n"
        }
      ],
      "solution": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    cout << n % 4 << endl;\n    return 0;\n}",
      "analysis": "每次两人合计能凑成 4 颗，所以 4 的倍数是“谁轮到谁倒霉”的位置。n % 4 不为 0 时，先手先取 n % 4 颗，把 4 的倍数留给对手；n % 4 == 0 时怎么拿都被对手凑成 4，先手必败，输出 0。"
    },
    {
      "id": "c4-10",
      "type": "code",
      "title": "抢 30 的第一步",
      "points": 10,
      "desc": "从 1 开始报数，每次可以报 1 个、2 个或 3 个连续的数（必须接着报，不能跳），谁报到 30 谁赢。你执先手，请算出第一步该报几个数才能保证最后一定赢；如果对手够聪明、你怎么报都赢不了，输出 0。\n输入格式：一行，两个整数 n、k（1 ≤ n ≤ 1000000000，1 ≤ k ≤ 10），表示报到 n 赢、每次最多报 k 个数。\n输出格式：一个整数，表示先手第一步该报几个数（赢不了输出 0）。",
      "snippet": "输入：30 3\n输出：2",
      "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n, k;\n    cin >> n >> k;\n    // 危险位置是 k+1 的倍数，把它们留给对手\n\n    return 0;\n}",
      "tests": [
        {
          "in": "30 3\n"
        },
        {
          "in": "32 3\n"
        },
        {
          "in": "20 3\n"
        },
        {
          "in": "100 5\n"
        },
        {
          "in": "1 3\n"
        },
        {
          "in": "45 4\n"
        },
        {
          "in": "7 1\n"
        },
        {
          "in": "99 9\n"
        },
        {
          "in": "1000000000 9\n"
        }
      ],
      "solution": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n, k;\n    cin >> n >> k;\n    int r = n % (k + 1);\n    if (r == 0) {\n        cout << 0 << endl;\n    } else {\n        cout << r << endl;\n    }\n    return 0;\n}",
      "analysis": "一回合里两人合计最多报 k+1 个数，所以只要每一步都把总数凑成 k+1 的倍数，对手就永远踩不到“危险位置”。先手第一步报 n % (k+1) 个，后面每次都补到 k+1；余数是 0 说明先手必败。"
    },
    {
      "id": "c4-11",
      "type": "code",
      "title": "两个桶量水",
      "points": 10,
      "desc": "只有两个桶，容量分别是 a 升和 b 升，一开始都是空的。允许的操作只有三种：把某个桶装满、把某个桶倒空、把一个桶往另一个桶里倒（倒到倒出的桶空、或者接水的桶满为止）。问能不能量出恰好 c 升水——也就是某一刻某只桶里正好有 c 升。能就输出 YES，不能输出 NO。\n输入格式：一行，三个整数 a、b、c（1 ≤ a, b ≤ 1000000000，1 ≤ c ≤ 1000000000）。\n输出格式：一行，YES 或 NO。\n提示：判定用最大公因数（gcd）。a、b 到 10 亿，从 1 试到 min(a, b) 要循环 10 亿次，评测机等不及；请用辗转相除法（欧几里得算法）：gcd(a, b) = gcd(b, a % b)，除到余数为 0 为止，最多几十步。",
      "snippet": "输入：3 5 4\n输出：YES",
      "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b, c;\n    cin >> a >> b >> c;\n    // 1) 辗转相除求最大公因数 g\n    //    while (b > 0) { r = a % b; a = b; b = r; }  循环结束时 a 就是 g\n    // 2) 能倒出来的水量一定是 g 的倍数，而且不超过大桶\n\n    return 0;\n}",
      "tests": [
        {
          "in": "3 5 4\n"
        },
        {
          "in": "3 6 1\n"
        },
        {
          "in": "4 6 4\n"
        },
        {
          "in": "2 4 3\n"
        },
        {
          "in": "7 5 3\n"
        },
        {
          "in": "10 6 8\n"
        },
        {
          "in": "1 1 1\n"
        },
        {
          "in": "1000000000 999999999 1\n"
        }
      ],
      "solution": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b, c;\n    cin >> a >> b >> c;\n    int g = a, t = b;\n    while (t != 0) {\n        int r = g % t;\n        g = t;\n        t = r;\n    }\n    int big = a;\n    if (b > big) {\n        big = b;\n    }\n    if (c > 0 && c <= big && c % g == 0) {\n        cout << \"YES\" << endl;\n    } else {\n        cout << \"NO\" << endl;\n    }\n    return 0;\n}",
      "analysis": "每次操作只会让桶里的水量变成 a、b 的加减组合，所以能量出的数一定是 gcd(a,b) 的倍数；反过来，只要 c 是 gcd 的倍数且不超过大桶容量，就一定能量出来。这就是课上 3 升、5 升能量出 4 升（gcd = 1），而 4 升、6 升量不出 1 升（gcd = 2）的原因。\n求 gcd 要用辗转相除法：gcd(a, b) = gcd(b, a % b)，一路除到余数为 0，最后的除数就是最大公因数（课上演示：gcd(18,12) → 18 % 12 = 6 → 12 % 6 = 0，所以 gcd = 6）。a、b 可以到 10 亿，用 for 从 1 试到 min(a,b) 要 10 亿次，评测机会超时；辗转相除最多几十步，比如 (1000000000, 999999999) 两步就除到答案。"
    },
    {
      "id": "c4-12",
      "type": "code",
      "title": "汉诺塔最少步数",
      "points": 10,
      "desc": "三根柱子，n 个大小不同的圆盘一开始全套在第一根柱子上（小的在上）。规则：每次只能搬一个圆盘，而且大盘不能压在小盘上面。要把整摞圆盘搬到第三根柱子上，最少需要搬多少次？\n输入格式：一行，一个整数 n（1 ≤ n ≤ 60）。\n输出格式：一个整数，表示最少搬运次数。\n提示：n 到 60 时答案接近 1.15×10¹⁸，要用 `long long`。",
      "snippet": "输入：3\n输出：7",
      "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    long long ans = 1;\n    // 递推：f(n) = 2 * f(n-1) + 1，从 f(0) = 0 起乘 2 加 1，做 n 次\n\n    return 0;\n}",
      "tests": [
        {
          "in": "1\n"
        },
        {
          "in": "2\n"
        },
        {
          "in": "3\n"
        },
        {
          "in": "10\n"
        },
        {
          "in": "20\n"
        },
        {
          "in": "31\n"
        },
        {
          "in": "40\n"
        },
        {
          "in": "60\n"
        }
      ],
      "solution": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    long long ans = 0;\n    for (int i = 1; i <= n; i = i + 1) {\n        ans = ans * 2 + 1;\n    }\n    cout << ans << endl;\n    return 0;\n}",
      "analysis": "想把最大的盘搬到第三根柱子，上面 n-1 个盘必须先整体搬到第二根柱子（f(n-1) 步），再搬最大盘（1 步），再把 n-1 个盘从第二根搬到第三根（又是 f(n-1) 步）。所以 f(n) = 2f(n-1) + 1，解得 f(n) = 2ⁿ − 1。"
    },
    {
      "id": "c4-13",
      "type": "code",
      "title": "聚会握了几次手",
      "points": 10,
      "desc": "聚会上有 n 个人，每两个人都要握一次手（同两个人只握一次）。问一共握了多少次手？\n输入格式：一行，一个整数 n（1 ≤ n ≤ 1000000000）。\n输出格式：一个整数，表示握手总次数。\n提示：n 到 10 亿时答案约 5×10¹⁷，要用 `long long`。",
      "snippet": "输入：10\n输出：45",
      "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    long long n;\n    cin >> n;\n    // 每个人都和另外 n-1 个人握手，这样每人被数了两次\n\n    return 0;\n}",
      "tests": [
        {
          "in": "1\n"
        },
        {
          "in": "2\n"
        },
        {
          "in": "3\n"
        },
        {
          "in": "10\n"
        },
        {
          "in": "100\n"
        },
        {
          "in": "5000\n"
        },
        {
          "in": "1000000000\n"
        },
        {
          "in": "999999999\n"
        }
      ],
      "solution": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    long long n;\n    cin >> n;\n    cout << n * (n - 1) / 2 << endl;\n    return 0;\n}",
      "analysis": "每个人要和另外 n−1 个人各握一次，n 个人一共数了 n(n−1) 次，但每次握手被两个人各数了一次，所以总数是 n(n−1) ÷ 2。和“配对求和”一样，先想清楚再写算式，long long 一步到位。"
    },
    {
      "id": "c4-14",
      "type": "code",
      "title": "上台阶的走法",
      "points": 10,
      "desc": "一段楼梯有 n 级，你每步只能迈 1 级或 2 级。问从地面走到第 n 级，一共有多少种不同的走法（迈步的顺序不同就算不同走法）。\n输入格式：一行，一个整数 n（1 ≤ n ≤ 80）。\n输出格式：一个整数，表示走法总数。\n提示：n = 80 时答案约 2.3×10¹⁶，要用 `long long`。",
      "snippet": "输入：3\n输出：3",
      "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    long long pre = 1, now = 1;\n    // 最后一步要么从 n-1 迈 1 级，要么从 n-2 迈 2 级\n\n    return 0;\n}",
      "tests": [
        {
          "in": "1\n"
        },
        {
          "in": "2\n"
        },
        {
          "in": "3\n"
        },
        {
          "in": "10\n"
        },
        {
          "in": "20\n"
        },
        {
          "in": "45\n"
        },
        {
          "in": "60\n"
        },
        {
          "in": "80\n"
        }
      ],
      "solution": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    long long a = 1, b = 1;\n    for (int i = 2; i <= n; i = i + 1) {\n        long long c = a + b;\n        a = b;\n        b = c;\n    }\n    cout << b << endl;\n    return 0;\n}",
      "analysis": "走到第 i 级的最后一步只有两种可能：从第 i−1 级迈 1 级上来，或从第 i−2 级迈 2 级上来，所以 f(i) = f(i−1) + f(i−2)，就是斐波那契。这种“后面的答案只用前面几个答案推出来”的想法，是后面学递推与动态规划的第一步。"
    },
    {
      "id": "c4-15",
      "type": "choice",
      "title": "天平称 3 次的上限",
      "points": 10,
      "desc": "一批硬币里混进了一枚偏轻的假币，其余都一样重。只给你一台天平（每次比较左右两堆，只告诉你“左重 / 右重 / 一样重”），要求称 3 次就一定找出那枚假币。最多能从多少枚硬币里找？",
      "options": [
        "6 枚",
        "8 枚",
        "9 枚",
        "27 枚"
      ],
      "answer": 3,
      "analysis": "天平每称一次有 3 种结果，3 次一共能区分 3×3×3 = 27 种情况，所以最多 27 枚。做法是每次把候选分成 3 堆（9、9、9），称其中两堆就能锁定假币在哪一堆。这和“折半查找”是一个模子，只是把底数 2 换成 3：3ᵏ ≥ n。"
    },
    {
      "id": "c4-16",
      "type": "code",
      "title": "猜数最少几次（n 个数）",
      "points": 10,
      "desc": "1 到 n 之间有一个整数，你每次报一个数，对方只回答“大了”“小了”或“对了”。问最少问几次，才能保证一定猜中？\n输入格式：一行，一个整数 n（1 ≤ n ≤ 1000000000）。\n输出格式：一个整数，表示最少次数。",
      "snippet": "输入：100\n输出：7",
      "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    int k = 0, p = 1;\n    // 每问一次能区分的情况翻一倍：2 的 k 次方够大就停\n\n    return 0;\n}",
      "tests": [
        {
          "in": "1\n"
        },
        {
          "in": "2\n"
        },
        {
          "in": "3\n"
        },
        {
          "in": "100\n"
        },
        {
          "in": "1000\n"
        },
        {
          "in": "1023\n"
        },
        {
          "in": "1024\n"
        },
        {
          "in": "999999999\n"
        },
        {
          "in": "1000000000\n"
        }
      ],
      "solution": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    int k = 0, p = 1;\n    while (p < n) {\n        p = p * 2;\n        k = k + 1;\n    }\n    cout << k << endl;\n    return 0;\n}",
      "analysis": "问 k 次最多能区分 2ᵏ 种情况（每次回答把范围砍一半），所以只要 2ᵏ ≥ n 就够，答案是满足 2ᵏ ≥ n 的最小 k。n = 1 时不用问，输出 0；n = 100 时 2⁶ = 64 < 100 ≤ 128 = 2⁷，是 7 次。"
    },
    {
      "id": "c4-a1",
      "type": "code",
      "adv": true,
      "title": "黑白格判定",
      "points": 20,
      "desc": "棋盘上每个格子按行、列编号，左上角 (1,1) 是白格，黑白相间。输入一个格子的行号 i 和列号 j，判断它是白格还是黑格：白格输出 WHITE，黑格输出 BLACK。\n输入格式：一行，两个整数 i、j（1 ≤ i, j ≤ 8）。\n输出格式：一行，WHITE 或 BLACK。",
      "snippet": "输入：1 2\n输出：BLACK",
      "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int i, j;\n    cin >> i >> j;\n    // 行号 + 列号是偶数 → 白格，否则黑格\n\n    return 0;\n}",
      "tests": [
        {
          "in": "1 1\n"
        },
        {
          "in": "1 2\n"
        },
        {
          "in": "8 8\n"
        },
        {
          "in": "2 3\n"
        },
        {
          "in": "4 5\n"
        },
        {
          "in": "8 1\n"
        },
        {
          "in": "3 4\n"
        },
        {
          "in": "5 5\n"
        }
      ],
      "solution": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int i, j;\n    cin >> i >> j;\n    if ((i + j) % 2 == 0) {\n        cout << \"WHITE\" << endl;\n    } else {\n        cout << \"BLACK\" << endl;\n    }\n    return 0;\n}",
      "analysis": "相邻格子颜色相反，所以颜色只由 i + j 的奇偶决定：(1,1) 和是 2，白；(1,2) 和是 3，黑。记住括号：(i + j) % 2 == 0。"
    },
    {
      "id": "c4-a2",
      "type": "code",
      "adv": true,
      "title": "能不能铺满",
      "points": 20,
      "desc": "有一块 n 行 m 列的棋盘，要用 1×2 的骨牌（每块正好盖住相邻两格）把所有格子盖满，不能重叠、不能露格。判断能不能做到：能输出 YES，不能输出 NO。\n输入格式：一行，两个整数 n、m（1 ≤ n, m ≤ 1000）。\n输出格式：一行，YES 或 NO。",
      "snippet": "输入：3 3\n输出：NO",
      "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n, m;\n    cin >> n >> m;\n    // 一块骨牌盖 2 格：总格数是偶数才可能铺满\n\n    return 0;\n}",
      "tests": [
        {
          "in": "8 8\n"
        },
        {
          "in": "3 3\n"
        },
        {
          "in": "1 2\n"
        },
        {
          "in": "5 7\n"
        },
        {
          "in": "1 1\n"
        },
        {
          "in": "1000 1000\n"
        },
        {
          "in": "2 3\n"
        },
        {
          "in": "999 1000\n"
        }
      ],
      "solution": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n, m;\n    cin >> n >> m;\n    if (n * m % 2 == 0) {\n        cout << \"YES\" << endl;\n    } else {\n        cout << \"NO\" << endl;\n    }\n    return 0;\n}",
      "analysis": "一块骨牌占 2 格，所以总格数必须是偶数；只要行数或列数有一个是偶数，就能沿着那一个方向一路铺过去，所以“总格数是偶数”既是必要条件也是充分条件。"
    },
    {
      "id": "c4-a3",
      "type": "code",
      "adv": true,
      "title": "n 天后星期几",
      "points": 20,
      "desc": "今天是星期 k（1 表示星期一，7 表示星期日）。请问 n 天后是星期几？\n输入格式：一行，两个整数 k 和 n（1 ≤ k ≤ 7，0 ≤ n ≤ 1000000000）。\n输出格式：一个整数（1~7）。",
      "snippet": "输入：3 1\n输出：4",
      "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int k, n;\n    cin >> k >> n;\n    // 星期 7 天一个循环：先减 1，加 n 天，取余 7，再加 1\n\n    return 0;\n}",
      "tests": [
        {
          "in": "3 0\n"
        },
        {
          "in": "3 7\n"
        },
        {
          "in": "3 1\n"
        },
        {
          "in": "7 1\n"
        },
        {
          "in": "1 6\n"
        },
        {
          "in": "1 1000000000\n"
        },
        {
          "in": "6 15\n"
        },
        {
          "in": "2 100\n"
        }
      ],
      "solution": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int k, n;\n    cin >> k >> n;\n    cout << (k - 1 + n) % 7 + 1 << endl;\n    return 0;\n}",
      "analysis": "一周 7 天是周期。把星期编号减 1 变成 0~6，加上 n 天，对 7 取余，再加 1 变回 1~7。n 最大到 10 亿也照算不误，因为取余先把大数压回 0~6。"
    },
    {
      "id": "c4-a4",
      "type": "code",
      "adv": true,
      "title": "白格比黑格多几个",
      "points": 20,
      "desc": "一块 n 行 n 列的棋盘，左上角 (1,1) 是白格，黑格白格相间。问白格比黑格多几个？输出这个差值（可能是 0）。\n输入格式：一行，一个整数 n（1 ≤ n ≤ 1000）。\n输出格式：一个整数。",
      "snippet": "输入：3\n输出：1",
      "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 先想 n 是偶数、奇数两种情况，再看四个角是什么颜色\n\n    return 0;\n}",
      "tests": [
        {
          "in": "1\n"
        },
        {
          "in": "2\n"
        },
        {
          "in": "3\n"
        },
        {
          "in": "4\n"
        },
        {
          "in": "8\n"
        },
        {
          "in": "999\n"
        },
        {
          "in": "1000\n"
        },
        {
          "in": "7\n"
        }
      ],
      "solution": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    if (n * n % 2 == 1) {\n        cout << 1 << endl;\n    } else {\n        cout << 0 << endl;\n    }\n    return 0;\n}",
      "analysis": "n 是偶数时黑白一样多，差 0；n 是奇数时总格数是奇数，白格开头白格结尾，四个角全是白格，白格正好多 1 个。所以只要看 n×n 是奇数还是偶数。"
    },
    {
      "id": "c4-a5",
      "type": "code",
      "adv": true,
      "title": "配对求和",
      "points": 20,
      "desc": "求 1 + 2 + 3 + … + n 的和。\n输入格式：一行，一个整数 n（1 ≤ n ≤ 1000000000）。\n输出格式：一个整数，表示这个和。\n提示：n 到 10 亿时答案接近 5×10¹⁷，`int` 存不下，要用 `long long`。",
      "snippet": "输入：10\n输出：55",
      "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    long long n;\n    cin >> n;\n    // 配对：1+n、2+(n-1)……一共 n/2 对，每对都是 n+1\n\n    return 0;\n}",
      "tests": [
        {
          "in": "1\n"
        },
        {
          "in": "2\n"
        },
        {
          "in": "10\n"
        },
        {
          "in": "100\n"
        },
        {
          "in": "1000000000\n"
        },
        {
          "in": "999999999\n"
        },
        {
          "in": "123456789\n"
        },
        {
          "in": "500000000\n"
        }
      ],
      "solution": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    long long n;\n    cin >> n;\n    cout << n * (n + 1) / 2 << endl;\n    return 0;\n}",
      "analysis": "把首尾配对：1 + n、2 + (n-1)……每对都是 n+1，一共 n/2 对，所以总和是 n × (n + 1) ÷ 2。10 亿 × 10 亿已经是 10¹⁸ 量级，超过 int 的 21 亿，必须两边都用 long long。"
    },

  ]
}
  ]
};
