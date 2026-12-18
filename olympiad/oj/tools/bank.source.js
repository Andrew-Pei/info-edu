/* 题库源文件（教师用，含标准答案）
 * 改题后运行：node tools/build.js
 * 会重新生成 js/data.js（部署用，已剥离答案）与 tools/answer-key.md（教师答案）
 *
 * 这是「信息竞赛入门」配套题库（选拔班），目前做前两课：32 题 / 620 分。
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
        { id: 'c1-9', type: 'code', title: '找错：改好第一个程序', points: 20, exact: true,
          desc: '下面的程序想输出一行 Hello, OI!，但有 2 处错误。请在编辑器中找出并改正，然后提交。\n输入格式：没有输入。\n输出格式：一行 Hello, OI!，末尾换行。',
          snippet: '输出：Hello, OI!',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "Hello, OI!" << endl\n    Return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "Hello, OI!" << endl;\n    return 0;\n}',
          analysis: '第一处：cout 那条语句末尾少了分号；第二处：C++ 区分大小写，return 必须全部小写。改完运行，屏幕上应当只有一行 Hello, OI!。' },
        { id: 'c1-a1', type: 'code', adv: true, title: '空心方框', points: 30, exact: true,
          desc: '只用 cout 输出一个 4 行 4 列的空心方框：四周是星号，里面是空格。每行末尾换行。\n输入格式：没有输入。\n输出格式：4 行，每行正好 4 个字符。',
          snippet: '****\n*  *\n*  *\n****',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 四行，中间两行的星号之间有两个空格\n\n    return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "****" << endl;\n    cout << "*  *" << endl;\n    cout << "*  *" << endl;\n    cout << "****" << endl;\n    return 0;\n}',
          analysis: '中间两行是「星号 + 两个空格 + 星号」，长度也是 4。空格也是输出的一部分，少打或多打都会判错。' },
        { id: 'c1-a2', type: 'code', adv: true, title: '等腰三角形', points: 30, exact: true,
          desc: '只用 cout 输出下面这个 4 行的等腰三角形，每行末尾换行。注意每行前面的空格也要原样输出。\n输入格式：没有输入。\n输出格式：4 行，第 1 行 1 个星号，往下每行多 2 个星号，并整体居中。',
          snippet: '   *\n  ***\n *****\n*******',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 每行先输出空格，再输出星号\n\n    return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "   *" << endl;\n    cout << "  ***" << endl;\n    cout << " *****" << endl;\n    cout << "*******" << endl;\n    return 0;\n}',
          analysis: '第 1 行先打 3 个空格再打 1 个星号；第 2 行 2 个空格、3 个星号；第 3 行 1 个空格、5 个星号；第 4 行 0 个空格、7 个星号。每行一共 7 个字符，这样才居中对齐。' },
        { id: 'c1-a3', type: 'code', adv: true, title: '文字卡片边框', points: 30, exact: true,
          desc: '只用 cout 输出下面这张文字卡片，边框、竖线和空格都要和样例完全一致，每行末尾换行。\n输入格式：没有输入。\n输出格式：4 行，上下是 + 和 - 组成的边框，中间两行两侧是竖线。',
          snippet: '+--------------+\n|  Hello, OI!  |\n|  CSP-J 2026  |\n+--------------+',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 先数好每行的字符数再下手：边框 16 个字符，框内每行 14 个字符\n\n    return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "+--------------+" << endl;\n    cout << "|  Hello, OI!  |" << endl;\n    cout << "|  CSP-J 2026  |" << endl;\n    cout << "+--------------+" << endl;\n    return 0;\n}',
          analysis: '先数清字符：加号之间是 14 个减号；中间两行两条竖线之间各是 14 个字符，文字左右各留 2 个空格。逐行对照样例检查，竖线也要对齐。' },
        { id: 'c1-a4', type: 'code', adv: true, title: '菱形', points: 30, exact: true,
          desc: '只用 cout 输出下面这个 5 行菱形。每行前面的空格也是输出的一部分，每行末尾换行。\n输入格式：没有输入。\n输出格式：5 行，第 1 行 2 个空格加 1 个星号，第 3 行 5 个星号。',
          snippet: '  *\n ***\n*****\n ***\n  *',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 上半部分：空格从 2 个减到 0 个，星号从 1 个加到 5 个；下半部分对称回来\n\n    return 0;\n}',
          tests: [{ in: '' }],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "  *" << endl;\n    cout << " ***" << endl;\n    cout << "*****" << endl;\n    cout << " ***" << endl;\n    cout << "  *" << endl;\n    return 0;\n}',
          analysis: '前 3 行空格依次是 2、1、0 个，星号依次是 1、3、5 个；后 2 行与第 2、1 行对称。空格要写进字符串里面，例如两个空格加一个星号写成 "  *"。' },
        { id: 'c1-a5', type: 'code', adv: true, title: '沙漏', points: 30, exact: true,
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
        { id: 'c2-1', type: 'choice', title: '刚声明的变量', points: 10,
          desc: '执行语句 `int a;` 之后，下面说法正确的是？',
          options: [
            'a 的值自动变成 0',
            'a 的值自动变成 0.0',
            '已经为 a 留好了空间，但里面还没有存值，使用前要先赋值',
            '这行语句什么也没做，a 还不存在'
          ], answer: 2,
          analysis: 'int a; 只是向电脑申请了一块存整数的空间并起名 a，不会自动放一个值进去。使用变量参与计算前必须先赋值；如果想一开始就是 0，要写成 int a = 0;。' },
        { id: 'c2-2', type: 'choice', title: '读入一个数', points: 10,
          desc: '已经声明了 `int a;`，要把输入的第一个整数存进 a，正确的写法是？',
          options: ['cin >> a;', 'cin << a;', 'cout >> a;', 'cin >> "a";'], answer: 0,
          analysis: 'cin 是输入，箭头朝变量（>>）；cout 是输出，箭头朝屏幕（<<）。cin 后面写变量名 a，不能加引号。' },
        { id: 'c2-3', type: 'judge', title: '一次读两个数', points: 10,
          desc: '执行 cin >> a >> b; 时，输入的两个数之间只能用空格隔开，不能用回车换行。', answer: false,
          analysis: 'cin 会自动跳过空格和换行。写成 3 5，或者把 3 和 5 分两行写，都能正确读进 a 和 b。' },
        { id: 'c2-4', type: 'judge', title: '用自己更新自己', points: 10,
          desc: '已声明 int a = 5;，再执行 a = a + 2;，语句执行后 a 的值变成 7。', answer: true,
          analysis: '先算右边：a + 2 = 7；再把 7 存回左边的 a。所以 a 从 5 变成了 7。' },
        { id: 'c2-5', type: 'output', title: '读程序：交换变量', points: 10,
          desc: '写出下面程序的运行结果（三个数之间各有一个空格）。',
          snippet: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a = 3, b = 5, t;\n    t = a;\n    a = b;\n    b = t;\n    cout << a << " " << b << " " << t;\n    return 0;\n}',
          answer: '5 3 3',
          analysis: 't 先存下 a 原来的值 3；a 变成 b 的值 5；b 再拿到 t 里的 3。交换完成后 a=5、b=3，而 t 里仍然是 3，所以输出 5 3 3。' },
        { id: 'c2-6', type: 'output', title: '读程序：一步步算', points: 10,
          desc: '写出下面程序的运行结果（两个数之间有一个空格）。',
          snippet: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a = 4;\n    a = a * 3;\n    int b = a - 5;\n    a = b + a;\n    cout << a << " " << b;\n    return 0;\n}',
          answer: '19 7',
          analysis: 'a 先变成 4×3=12；b = 12-5=7；最后 a = 7+12=19。每一步都用变量当时的值来算，所以结果是 19 7。' },
        { id: 'c2-7', type: 'code', title: 'A + B 问题', points: 20,
          desc: '输入两个整数 a 和 b，输出它们的和。\n输入格式：一行，两个整数 a、b，用空格隔开，-1000 ≤ a, b ≤ 1000。\n输出格式：一个整数，表示 a+b。',
          snippet: '输入：3 5\n输出：8',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 输出 a + b\n\n    return 0;\n}',
          tests: [
            { in: '3 5\n' }, { in: '0 0\n' }, { in: '-4 9\n' }, { in: '100 250\n' },
            { in: '1000 1000\n' }, { in: '-1000 -1000\n' }, { in: '  7   8  \n' }, { in: '12\n-30\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    cout << a + b << endl;\n    return 0;\n}',
          analysis: '先 cin 读入两个数，再输出表达式 a+b。只输出结果本身，不要写“和是”之类的提示语。' },
        { id: 'c2-8', type: 'code', title: '长方形的周长和面积', points: 20,
          desc: '输入长方形的长 a 和宽 b，输出它的周长和面积。\n输入格式：一行，两个整数 a、b（1 ≤ a, b ≤ 10000）。\n输出格式：两行，第一行是周长 (a+b)×2，第二行是面积 a×b。',
          snippet: '输入：3 5\n输出：16\n24',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 第一行输出周长，第二行输出面积\n\n    return 0;\n}',
          tests: [
            { in: '3 5\n' }, { in: '1 1\n' }, { in: '10 20\n' }, { in: '100 100\n' },
            { in: '999 1000\n' }, { in: '10000 10000\n' }, { in: '1 10000\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    cout << (a + b) * 2 << endl;\n    cout << a * b << endl;\n    return 0;\n}',
          analysis: '周长 =(a+b)*2，括号不能省，少了括号会先算 b*2；面积 = a*b。两行各用一条 cout 加 endl。' },
        { id: 'c2-9', type: 'code', title: '买文具', points: 20,
          desc: '笔记本每本 4 元，笔每支 3 元。小明买了 n 本笔记本和 m 支笔，付了一张 50 元纸币。请输出应付的金额和应找回的金额。\n输入格式：一行，两个整数 n、m（0 ≤ n, m ≤ 5）。\n输出格式：两行，第一行应付金额，第二行找零。',
          snippet: '输入：3 2\n输出：18\n32',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n, m;\n    cin >> n >> m;\n    // 先算总价，再算找零\n\n    return 0;\n}',
          tests: [
            { in: '3 2\n' }, { in: '0 0\n' }, { in: '5 5\n' }, { in: '1 0\n' },
            { in: '0 1\n' }, { in: '4 3\n' }, { in: '0 5\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n, m;\n    cin >> n >> m;\n    int total = 4 * n + 3 * m;\n    cout << total << endl;\n    cout << 50 - total << endl;\n    return 0;\n}',
          analysis: '先用一个变量存总价 total = 4*n + 3*m，再输出 total 和 50 - total。分两步写，比把长算式塞进一条 cout 更不容易错。' },
        { id: 'c2-10', type: 'code', title: '一共多少分钟', points: 20,
          desc: '输入小时数 h 和分钟数 m，输出一共是多少分钟。\n输入格式：一行，两个整数 h、m（0 ≤ h ≤ 24，0 ≤ m ≤ 59）。\n输出格式：一个整数，表示总分钟数。',
          snippet: '输入：2 30\n输出：150',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int h, m;\n    cin >> h >> m;\n    // 1 小时 = 60 分钟\n\n    return 0;\n}',
          tests: [
            { in: '2 30\n' }, { in: '0 45\n' }, { in: '10 0\n' }, { in: '24 59\n' },
            { in: '1 1\n' }, { in: '0 0\n' }, { in: '5 59\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int h, m;\n    cin >> h >> m;\n    cout << h * 60 + m << endl;\n    return 0;\n}',
          analysis: '先把小时换成分钟：h × 60，再加上现有的 m 分钟。写表达式时不用加括号，乘法本来就会先算。' },
        { id: 'c2-11', type: 'code', title: '找错：输入输出方向', points: 20,
          desc: '下面的程序想读入两个整数 a、b，并输出 a + b，但程序里有几处错误。请找出并改正，然后提交。\n输入格式：一行，两个整数 a、b，-1000 ≤ a, b ≤ 1000。\n输出格式：一个整数，表示 a+b。',
          snippet: '输入：3 5\n输出：8',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin << a << b;\n    cout >> a + b >> endl\n    return 0;\n}',
          tests: [
            { in: '3 5\n' }, { in: '0 0\n' }, { in: '-4 9\n' }, { in: '100 -100\n' },
            { in: '123 456\n' }, { in: '1000 -999\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    cout << a + b << endl;\n    return 0;\n}',
          analysis: 'cin 用 >> 把数据读进变量，cout 用 << 把结果送出去，两个方向正好相反；endl 后面的分号也不能漏。改对后程序应该输出 3 和 5 的和 8。' },
        { id: 'c2-12', type: 'code', title: '大数读出来（long long）', points: 20,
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
        { id: 'c2-13', type: 'code', title: '大数相乘', points: 20,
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
        { id: 'c2-a1', type: 'code', adv: true, title: '鸡兔同笼', points: 30,
          desc: '笼子里有若干只鸡和兔，一共 h 个头、f 只脚。输入 h 和 f，输出兔子的只数和鸡的只数，中间用空格隔开。保证输入有解。\n输入格式：一行，两个整数 h、f（1 ≤ h ≤ 10000）。\n输出格式：两个整数，依次是兔子的只数、鸡的只数。',
          snippet: '输入：35 94\n输出：12 23',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int h, f;\n    cin >> h >> f;\n    // 兔 4 只脚、鸡 2 只脚；先算兔，再用总头数减出鸡\n\n    return 0;\n}',
          tests: [
            { in: '35 94\n' }, { in: '10 32\n' }, { in: '1 4\n' }, { in: '5 10\n' },
            { in: '100 240\n' }, { in: '10000 20000\n' }, { in: '1 2\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int h, f;\n    cin >> h >> f;\n    int rabbit = (f - 2 * h) / 2;\n    int chicken = h - rabbit;\n    cout << rabbit << " " << chicken << endl;\n    return 0;\n}',
          analysis: '假设全是鸡，就只应该有 2h 只脚。实际多出的 f-2h 只脚，都是因为每只兔子比鸡多 2 只脚，所以兔 = (f-2h)÷2，鸡 = h-兔。注意输出顺序是先兔后鸡。' },
        { id: 'c2-a2', type: 'code', adv: true, title: '和差问题', points: 30,
          desc: '已知两个整数的和是 s，差是 d（大数减小数）。求这两个数，先输出较大的数，再输出较小的数，中间用空格隔开。\n输入格式：一行，两个整数 s、d（0 ≤ d ≤ s ≤ 100000），保证算出来是整数。\n输出格式：两个整数，依次是较大的数、较小的数。',
          snippet: '输入：20 4\n输出：12 8',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int s, d;\n    cin >> s >> d;\n    // 大数 = (和 + 差) / 2，小数 = (和 - 差) / 2\n\n    return 0;\n}',
          tests: [
            { in: '20 4\n' }, { in: '100 0\n' }, { in: '7 1\n' }, { in: '15 9\n' },
            { in: '0 0\n' }, { in: '1000 200\n' }, { in: '100000 100000\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int s, d;\n    cin >> s >> d;\n    int big = (s + d) / 2;\n    int small = (s - d) / 2;\n    cout << big << " " << small << endl;\n    return 0;\n}',
          analysis: '画线段图就能看出来：大数比小数多 d，如果把和再加上 d，正好是两个大数，所以大数 =(s+d)÷2，小数 =(s-d)÷2。题目保证能整除。' },
        { id: 'c2-a3', type: 'code', adv: true, title: '三位数的数字和', points: 30,
          desc: '输入一个三位正整数 n，输出它的百位、十位、个位数字之和。\n输入格式：一行，一个三位整数 n（100 ≤ n ≤ 999）。\n输出格式：一个整数，表示各位数字之和。\n提示：`/` 是整除，`%` 是取余数。例如 385 / 10 = 38，385 % 10 = 5。',
          snippet: '输入：385\n输出：16',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 分别取出百位、十位、个位\n\n    return 0;\n}',
          tests: [
            { in: '385\n' }, { in: '100\n' }, { in: '999\n' }, { in: '123\n' },
            { in: '909\n' }, { in: '250\n' }, { in: '707\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    int b = n / 100;\n    int s = n / 10 % 10;\n    int g = n % 10;\n    cout << b + s + g << endl;\n    return 0;\n}',
          analysis: '个位 = n % 10；十位 = n / 10 % 10，也就是先去掉个位，再取最后一位；百位 = n / 100。三个数字加起来输出即可。' },
        { id: 'c2-a4', type: 'code', adv: true, title: '秒数换算', points: 30,
          desc: '输入一个整数 s，表示一共过去了多少秒。把它换算成“小时 分钟 秒”输出，三个数用空格隔开。\n输入格式：一行，一个整数 s（0 ≤ s < 86400）。\n输出格式：三个整数 h、m、sec，依次表示小时、分钟、秒。\n提示：1 小时 = 3600 秒，1 分钟 = 60 秒，用 `/` 和 `%` 计算。',
          snippet: '输入：3725\n输出：1 2 5',
          starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int s;\n    cin >> s;\n    // 先算小时，剩下的秒再分给分钟和秒\n\n    return 0;\n}',
          tests: [
            { in: '3725\n' }, { in: '0\n' }, { in: '59\n' }, { in: '60\n' },
            { in: '3599\n' }, { in: '3600\n' }, { in: '86399\n' }, { in: '7325\n' }
          ],
          solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int s;\n    cin >> s;\n    int h = s / 3600;\n    int m = s % 3600 / 60;\n    int sec = s % 60;\n    cout << h << " " << m << " " << sec << endl;\n    return 0;\n}',
          analysis: '先用 s / 3600 得到小时数 h；剩下的秒是 s % 3600，再除以 60 得到分钟数 m；最后 s % 60 就是秒数。也可以先算 m 再算 h，结果一样。' },
        { id: 'c2-a5', type: 'code', adv: true, title: '年龄问题', points: 30,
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
    }
  ]
};
