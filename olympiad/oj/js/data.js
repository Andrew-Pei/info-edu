/* 由 tools/build.js 自动生成，请勿直接编辑；改题请改 tools/bank.source.js 后重新构建 */
window.OJ_DATA = {
  "meta": {
    "title": "信息竞赛入门 OJ",
    "school": "重庆八中",
    "version": 1,
    "totalProblems": 52,
    "totalPoints": 670
  },
  "weeks": [
    {
      "id": 1,
      "title": "走进信息竞赛",
      "topic": "竞赛流程 · 代码框架 · 第一个程序",
      "knowledge": [
        "信息学竞赛分初赛（不用上机，考选择题和读程序）和复赛（上机写程序）",
        "路线：CSP-J → CSP-S → 省选 → NOI，再往上是国家队选拔、IOI 国际赛",
        "C++ 程序有固定框架：#include <bits/stdc++.h>、using namespace std;、int main()",
        "程序从 main 函数开始执行；语句结尾用英文分号，代码里的符号都用英文半角",
        "cout << 内容 << endl; 输出并换行；输出只给答案，多一个字都会判错"
      ],
      "problems": [
        {
          "id": "c1-1",
          "type": "choice",
          "title": "程序的入口",
          "points": 10,
          "desc": "一个 C++ 程序从哪里开始执行？",
          "options": [
            "从文件里第一条能执行的语句开始",
            "从第一次出现 cout 的地方开始",
            "从 main 函数开始，而且 main 必须写在文件最前面",
            "从 main 函数开始，main 写在哪个位置都可以"
          ]
        },
        {
          "id": "c1-2",
          "type": "choice",
          "title": "晋级路线",
          "points": 10,
          "desc": "从入门一路打到全国赛，下面哪条路线的顺序是对的？",
          "options": [
            "CSP-J → 省选 → CSP-S → NOI",
            "CSP-J → CSP-S → 省选 → NOI",
            "CSP-J → NOI → CSP-S → 省选",
            "CSP-S → CSP-J → 省选 → NOI"
          ]
        },
        {
          "id": "c1-3",
          "type": "judge",
          "title": "初赛和复赛",
          "points": 10,
          "desc": "CSP-J 和 CSP-S 都分初赛、复赛：初赛不用上机，复赛要上机写程序。"
        },
        {
          "id": "c1-4",
          "type": "judge",
          "title": "多写提示语会怎样",
          "points": 10,
          "desc": "题目要求输出一个整数。小王在答案前面多输出了“答案是：”几个字，只要后面的数算对了，一样能通过评测。"
        },
        {
          "id": "c1-5",
          "type": "output",
          "title": "读程序：endl 的位置",
          "points": 10,
          "desc": "写出下面程序的运行结果（每一行输出都要写出来）。",
          "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << \"Hello\" << \" \" << \"OI\" << endl;\n    cout << \"Hello\" << endl << \"OI\" << endl;\n    cout << \"Hello \";\n    cout << \"OI\";\n    return 0;\n}"
        },
        {
          "id": "c1-6",
          "type": "output",
          "title": "读程序：数字和字符串",
          "points": 10,
          "desc": "写出下面程序的运行结果。",
          "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << 1 + 2 << \"3\" << endl;\n    cout << \"1\" << 2 + 3 << endl;\n    cout << 10 - 4;\n    return 0;\n}"
        },
        {
          "id": "c1-7",
          "type": "code",
          "title": "输出问候语",
          "points": 20,
          "exact": true,
          "desc": "输出一行 Hello, OI!（逗号后面有一个空格，感叹号是英文的）。\n输入格式：没有输入。\n输出格式：一行文字 Hello, OI!，末尾换行。",
          "snippet": "输出：Hello, OI!",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 在这里输出 Hello, OI! 并换行\n\n    return 0;\n}",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "c1-8",
          "type": "code",
          "title": "打印星号塔",
          "points": 20,
          "exact": true,
          "desc": "只用 cout 输出一个 3 行的星号塔：第 1 行 1 个星号，第 2 行 2 个，第 3 行 3 个。每行末尾都要换行。\n输入格式：没有输入。\n输出格式：3 行，第 i 行有 i 个星号 *，行首没有空格。",
          "snippet": "*\n**\n***",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 输出三行：*、**、***\n\n    return 0;\n}",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "c1-a1",
          "type": "code",
          "adv": true,
          "title": "空心方框",
          "points": 20,
          "exact": true,
          "desc": "只用 cout 输出一个 4 行 4 列的空心方框：四周是星号，里面是空格。每行末尾换行。\n输入格式：没有输入。\n输出格式：4 行，每行正好 4 个字符。",
          "snippet": "****\n*  *\n*  *\n****",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 四行，中间两行的星号之间有两个空格\n\n    return 0;\n}",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "c1-a2",
          "type": "code",
          "adv": true,
          "title": "等腰三角形",
          "points": 20,
          "exact": true,
          "desc": "只用 cout 输出下面这个 4 行的等腰三角形，每行末尾换行。注意每行前面的空格也要原样输出。\n输入格式：没有输入。\n输出格式：4 行，第 1 行 1 个星号，往下每行多 2 个星号，并整体居中。",
          "snippet": "   *\n  ***\n *****\n*******",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 每行先输出空格，再输出星号\n\n    return 0;\n}",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "c1-a3",
          "type": "code",
          "adv": true,
          "title": "文字卡片边框",
          "points": 20,
          "exact": true,
          "desc": "只用 cout 输出下面这张文字卡片，边框、竖线和空格都要和样例完全一致，每行末尾换行。\n输入格式：没有输入。\n输出格式：4 行，上下是 + 和 - 组成的边框，中间两行两侧是竖线。",
          "snippet": "+--------------+\n|  Hello, OI!  |\n|  CSP-J 2026  |\n+--------------+",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 先数好每行的字符数再下手：边框 16 个字符，框内每行 14 个字符\n\n    return 0;\n}",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "c1-a4",
          "type": "code",
          "adv": true,
          "title": "菱形",
          "points": 20,
          "exact": true,
          "desc": "只用 cout 输出下面这个 5 行菱形。每行前面的空格也是输出的一部分，每行末尾换行。\n输入格式：没有输入。\n输出格式：5 行，第 1 行 2 个空格加 1 个星号，第 3 行 5 个星号。",
          "snippet": "  *\n ***\n*****\n ***\n  *",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 上半部分：空格从 2 个减到 0 个，星号从 1 个加到 5 个；下半部分对称回来\n\n    return 0;\n}",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "c1-a5",
          "type": "code",
          "adv": true,
          "title": "沙漏",
          "points": 20,
          "exact": true,
          "desc": "只用 cout 输出下面这个 5 行的沙漏：上下两行各 5 个星号，往里每层少 2 个星号，并居中。每行末尾换行，每行前面的空格也要原样输出。\n输入格式：没有输入。\n输出格式：5 行，第 1、5 行各 5 个星号，第 2、4 行是 1 个空格加 3 个星号，第 3 行是 2 个空格加 1 个星号。",
          "snippet": "*****\n ***\n  *\n ***\n*****",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 五行：每行先打前面的空格，再打星号\n\n    return 0;\n}",
          "tests": [
            {
              "in": ""
            }
          ]
        }
      ]
    },
    {
      "id": 2,
      "title": "变量与输入输出",
      "topic": "声明变量 · cin/cout · A+B 与入门题",
      "knowledge": [
        "变量是内存里一块有名字的空间，用来存数据；先声明，再赋值，然后才能使用",
        "int a; 申请一个存整数的空间 a；int a = 5; 在声明的同时存入 5",
        "类型决定能存什么：int 存整数（约 ±21 亿），double 存小数，long long 存更大的整数",
        "cin >> 读入数据，cout << 输出结果，方向相反",
        "A+B 的写法：声明 → 读入 → 计算 → 输出"
      ],
      "problems": [
        {
          "id": "c2-1",
          "type": "choice",
          "title": "刚声明的变量",
          "points": 5,
          "desc": "执行语句 `int a;` 之后，下面说法正确的是？",
          "options": [
            "a 的值自动变成 0",
            "a 的值自动变成 0.0",
            "已经为 a 留好了空间，但里面还没有存值，使用前要先赋值",
            "这行语句什么也没做，a 还不存在"
          ]
        },
        {
          "id": "c2-2",
          "type": "choice",
          "title": "读入一个数",
          "points": 5,
          "desc": "已经声明了 `int a;`，要把输入的第一个整数存进 a，正确的写法是？",
          "options": [
            "cin >> a;",
            "cin << a;",
            "cout >> a;",
            "cin >> \"a\";"
          ]
        },
        {
          "id": "c2-3",
          "type": "judge",
          "title": "一次读两个数",
          "points": 5,
          "desc": "执行 cin >> a >> b; 时，输入的两个数之间只能用空格隔开，不能用回车换行。"
        },
        {
          "id": "c2-4",
          "type": "judge",
          "title": "用自己更新自己",
          "points": 5,
          "desc": "已声明 int a = 5;，再执行 a = a + 2;，语句执行后 a 的值变成 7。"
        },
        {
          "id": "c2-5",
          "type": "output",
          "title": "读程序：交换变量",
          "points": 5,
          "desc": "写出下面程序的运行结果（三个数之间各有一个空格）。",
          "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a = 3, b = 5, t;\n    t = a;\n    a = b;\n    b = t;\n    cout << a << \" \" << b << \" \" << t;\n    return 0;\n}"
        },
        {
          "id": "c2-6",
          "type": "output",
          "title": "读程序：一步步算",
          "points": 5,
          "desc": "写出下面程序的运行结果（两个数之间有一个空格）。",
          "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a = 4;\n    a = a * 3;\n    int b = a - 5;\n    a = b + a;\n    cout << a << \" \" << b;\n    return 0;\n}"
        },
        {
          "id": "c2-7",
          "type": "code",
          "title": "A + B 问题",
          "points": 10,
          "desc": "输入两个整数 a 和 b，输出它们的和。\n输入格式：一行，两个整数 a、b，用空格隔开，-1000 ≤ a, b ≤ 1000。\n输出格式：一个整数，表示 a+b。",
          "snippet": "输入：3 5\n输出：8",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 输出 a + b\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3 5\n"
            },
            {
              "in": "0 0\n"
            },
            {
              "in": "-4 9\n"
            },
            {
              "in": "100 250\n"
            },
            {
              "in": "1000 1000\n"
            },
            {
              "in": "-1000 -1000\n"
            },
            {
              "in": "  7   8  \n"
            },
            {
              "in": "12\n-30\n"
            }
          ]
        },
        {
          "id": "c2-8",
          "type": "code",
          "title": "长方形的周长和面积",
          "points": 10,
          "desc": "输入长方形的长 a 和宽 b，输出它的周长和面积。\n输入格式：一行，两个整数 a、b（1 ≤ a, b ≤ 10000）。\n输出格式：两行，第一行是周长 (a+b)×2，第二行是面积 a×b。",
          "snippet": "输入：3 5\n输出：16\n24",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 第一行输出周长，第二行输出面积\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3 5\n"
            },
            {
              "in": "1 1\n"
            },
            {
              "in": "10 20\n"
            },
            {
              "in": "100 100\n"
            },
            {
              "in": "999 1000\n"
            },
            {
              "in": "10000 10000\n"
            },
            {
              "in": "1 10000\n"
            }
          ]
        },
        {
          "id": "c2-9",
          "type": "code",
          "title": "买文具",
          "points": 10,
          "desc": "笔记本每本 4 元，笔每支 3 元。小明买了 n 本笔记本和 m 支笔，付了一张 50 元纸币。请输出应付的金额和应找回的金额。\n输入格式：一行，两个整数 n、m（0 ≤ n, m ≤ 5）。\n输出格式：两行，第一行应付金额，第二行找零。",
          "snippet": "输入：3 2\n输出：18\n32",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n, m;\n    cin >> n >> m;\n    // 先算总价，再算找零\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3 2\n"
            },
            {
              "in": "0 0\n"
            },
            {
              "in": "5 5\n"
            },
            {
              "in": "1 0\n"
            },
            {
              "in": "0 1\n"
            },
            {
              "in": "4 3\n"
            },
            {
              "in": "0 5\n"
            }
          ]
        },
        {
          "id": "c2-10",
          "type": "code",
          "title": "一共多少分钟",
          "points": 10,
          "desc": "输入小时数 h 和分钟数 m，输出一共是多少分钟。\n输入格式：一行，两个整数 h、m（0 ≤ h ≤ 24，0 ≤ m ≤ 59）。\n输出格式：一个整数，表示总分钟数。",
          "snippet": "输入：2 30\n输出：150",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int h, m;\n    cin >> h >> m;\n    // 1 小时 = 60 分钟\n\n    return 0;\n}",
          "tests": [
            {
              "in": "2 30\n"
            },
            {
              "in": "0 45\n"
            },
            {
              "in": "10 0\n"
            },
            {
              "in": "24 59\n"
            },
            {
              "in": "1 1\n"
            },
            {
              "in": "0 0\n"
            },
            {
              "in": "5 59\n"
            }
          ]
        },
        {
          "id": "c2-11",
          "type": "code",
          "title": "找错：输入输出方向",
          "points": 10,
          "desc": "下面的程序想读入两个整数 a、b，并输出 a + b，但程序里有几处错误。请找出并改正，然后提交。\n输入格式：一行，两个整数 a、b，-1000 ≤ a, b ≤ 1000。\n输出格式：一个整数，表示 a+b。",
          "snippet": "输入：3 5\n输出：8",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin << a << b;\n    cout >> a + b >> endl\n    return 0;\n}",
          "tests": [
            {
              "in": "3 5\n"
            },
            {
              "in": "0 0\n"
            },
            {
              "in": "-4 9\n"
            },
            {
              "in": "100 -100\n"
            },
            {
              "in": "123 456\n"
            },
            {
              "in": "1000 -999\n"
            }
          ]
        },
        {
          "id": "c2-12",
          "type": "code",
          "title": "大数读出来（long long）",
          "points": 10,
          "desc": "int 能存的最大整数约为 21 亿（2147483647），再大的数就装不下了。输入一个整数 n（9×10¹⁸ 以内），请原样输出它。\n输入格式：一行，一个整数 n，可能是很大的正数，也可能是绝对值很大的负数。\n输出格式：一个整数 n。\n提示：把变量声明为 long long。",
          "snippet": "输入：10000000000\n输出：10000000000",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    long long n;\n    cin >> n;\n    // 原样输出 n\n\n    return 0;\n}",
          "tests": [
            {
              "in": "10000000000\n"
            },
            {
              "in": "9007199254740993\n"
            },
            {
              "in": "1000000000000000000\n"
            },
            {
              "in": "-9223372036854775807\n"
            },
            {
              "in": "2147483648\n"
            },
            {
              "in": "0\n"
            },
            {
              "in": "9000000000000000000\n"
            }
          ]
        },
        {
          "id": "c2-13",
          "type": "code",
          "title": "大数相乘",
          "points": 10,
          "desc": "输入两个整数 a、b（|a|, |b| ≤ 10⁹），输出 a × b。\n注意：10⁹ × 10⁹ = 10¹⁸，结果超过了 int 的范围，a、b 都要声明为 long long。\n输入格式：一行，两个整数 a、b。\n输出格式：一个整数，表示 a × b。",
          "snippet": "输入：100000 100000\n输出：10000000000",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    long long a, b;\n    cin >> a >> b;\n    // 输出 a * b\n\n    return 0;\n}",
          "tests": [
            {
              "in": "100000 100000\n"
            },
            {
              "in": "1000000000 1000000000\n"
            },
            {
              "in": "123456 1000000\n"
            },
            {
              "in": "-100000 100000\n"
            },
            {
              "in": "-1000000000 -1000000000\n"
            },
            {
              "in": "0 1000000000\n"
            },
            {
              "in": "999999999 999999999\n"
            }
          ]
        },
        {
          "id": "c2-a1",
          "type": "code",
          "adv": true,
          "title": "鸡兔同笼",
          "points": 20,
          "desc": "笼子里有若干只鸡和兔，一共 h 个头、f 只脚。输入 h 和 f，输出兔子的只数和鸡的只数，中间用空格隔开。保证输入有解。\n输入格式：一行，两个整数 h、f（1 ≤ h ≤ 10000）。\n输出格式：两个整数，依次是兔子的只数、鸡的只数。",
          "snippet": "输入：35 94\n输出：12 23",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int h, f;\n    cin >> h >> f;\n    // 兔 4 只脚、鸡 2 只脚；先算兔，再用总头数减出鸡\n\n    return 0;\n}",
          "tests": [
            {
              "in": "35 94\n"
            },
            {
              "in": "10 32\n"
            },
            {
              "in": "1 4\n"
            },
            {
              "in": "5 10\n"
            },
            {
              "in": "100 240\n"
            },
            {
              "in": "10000 20000\n"
            },
            {
              "in": "1 2\n"
            }
          ]
        },
        {
          "id": "c2-a2",
          "type": "code",
          "adv": true,
          "title": "和差问题",
          "points": 20,
          "desc": "已知两个整数的和是 s，差是 d（大数减小数）。求这两个数，先输出较大的数，再输出较小的数，中间用空格隔开。\n输入格式：一行，两个整数 s、d（0 ≤ d ≤ s ≤ 100000），保证算出来是整数。\n输出格式：两个整数，依次是较大的数、较小的数。",
          "snippet": "输入：20 4\n输出：12 8",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int s, d;\n    cin >> s >> d;\n    // 大数 = (和 + 差) / 2，小数 = (和 - 差) / 2\n\n    return 0;\n}",
          "tests": [
            {
              "in": "20 4\n"
            },
            {
              "in": "100 0\n"
            },
            {
              "in": "7 1\n"
            },
            {
              "in": "15 9\n"
            },
            {
              "in": "0 0\n"
            },
            {
              "in": "1000 200\n"
            },
            {
              "in": "100000 100000\n"
            }
          ]
        },
        {
          "id": "c2-a3",
          "type": "code",
          "adv": true,
          "title": "三位数的数字和",
          "points": 20,
          "desc": "输入一个三位正整数 n，输出它的百位、十位、个位数字之和。\n输入格式：一行，一个三位整数 n（100 ≤ n ≤ 999）。\n输出格式：一个整数，表示各位数字之和。\n提示：`/` 是整除，`%` 是取余数。例如 385 / 10 = 38，385 % 10 = 5。",
          "snippet": "输入：385\n输出：16",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 分别取出百位、十位、个位\n\n    return 0;\n}",
          "tests": [
            {
              "in": "385\n"
            },
            {
              "in": "100\n"
            },
            {
              "in": "999\n"
            },
            {
              "in": "123\n"
            },
            {
              "in": "909\n"
            },
            {
              "in": "250\n"
            },
            {
              "in": "707\n"
            }
          ]
        },
        {
          "id": "c2-a4",
          "type": "code",
          "adv": true,
          "title": "秒数换算",
          "points": 20,
          "desc": "输入一个整数 s，表示一共过去了多少秒。把它换算成“小时 分钟 秒”输出，三个数用空格隔开。\n输入格式：一行，一个整数 s（0 ≤ s < 86400）。\n输出格式：三个整数 h、m、sec，依次表示小时、分钟、秒。\n提示：1 小时 = 3600 秒，1 分钟 = 60 秒，用 `/` 和 `%` 计算。",
          "snippet": "输入：3725\n输出：1 2 5",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int s;\n    cin >> s;\n    // 先算小时，剩下的秒再分给分钟和秒\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3725\n"
            },
            {
              "in": "0\n"
            },
            {
              "in": "59\n"
            },
            {
              "in": "60\n"
            },
            {
              "in": "3599\n"
            },
            {
              "in": "3600\n"
            },
            {
              "in": "86399\n"
            },
            {
              "in": "7325\n"
            }
          ]
        },
        {
          "id": "c2-a5",
          "type": "code",
          "adv": true,
          "title": "年龄问题",
          "points": 20,
          "desc": "今年小明 a 岁，爸爸 b 岁。请问多少年后，爸爸的年龄正好是小明的 2 倍？\n输入格式：一行，两个整数 a、b（1 ≤ a ≤ 100，2a ≤ b ≤ 1000），保证答案是整数。\n输出格式：一个整数，表示年数（今年正好是 2 倍时输出 0）。",
          "snippet": "输入：10 32\n输出：12",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 过 x 年后：b + x = 2 * (a + x)，先解出 x 的表达式\n\n    return 0;\n}",
          "tests": [
            {
              "in": "10 32\n"
            },
            {
              "in": "5 10\n"
            },
            {
              "in": "1 10\n"
            },
            {
              "in": "20 50\n"
            },
            {
              "in": "100 250\n"
            },
            {
              "in": "7 16\n"
            },
            {
              "in": "12 24\n"
            }
          ]
        }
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
          ]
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
          ]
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
          ]
        },
        {
          "id": "c4-4",
          "type": "judge",
          "title": "n 天后的星期几",
          "points": 10,
          "desc": "今天是星期三，想知道 n 天后是星期几，可以用 (3 - 1 + n) % 7 + 1 这个式子算出来。"
        },
        {
          "id": "c4-5",
          "type": "judge",
          "title": "= 和 ==",
          "points": 10,
          "desc": "要判断 n 是不是 4 的倍数，写成 if (n % 4 = 0) 和写成 if (n % 4 == 0) 效果一样。"
        },
        {
          "id": "c4-6",
          "type": "output",
          "title": "读程序：取余与分支",
          "points": 10,
          "desc": "写出下面程序的运行结果（每一行输出都要写出来）。",
          "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a = 7, b = 3;\n    cout << a % b << \" \" << a / b << endl;\n    if (a % b == 0) {\n        cout << \"能整除\" << endl;\n    } else {\n        cout << \"不能整除\" << endl;\n    }\n    return 0;\n}"
        },
        {
          "id": "c4-7",
          "type": "fill",
          "title": "填空：4 的倍数",
          "points": 10,
          "desc": "下面是“21 颗宝石，先手是否必败”的判断程序。把横线处补全，让程序判断 n 是不是 4 的倍数。只填横线里的条件，不要写分号。",
          "snippet": "int n;\ncin >> n;\nif (____) {                       // 补全：n 是 4 的倍数\n    cout << \"后手必胜\" << endl;\n} else {\n    cout << \"先手先取 \" << n % 4 << \" 颗\" << endl;\n}"
        },
        {
          "id": "c4-8",
          "type": "fill",
          "title": "填空：这一格是什么颜色",
          "points": 10,
          "desc": "棋盘的格子按行、列编号，左上角 (1,1) 是白格，黑白相间。下面程序要判断第 i 行第 j 列是不是白格，请补全横线处的条件。只填条件，不要写分号。",
          "snippet": "int i, j;\ncin >> i >> j;\nif (____) {                       // 补全：这一格是白格\n    cout << \"WHITE\" << endl;\n} else {\n    cout << \"BLACK\" << endl;\n}"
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        }
      ]
    }
  ]
};
