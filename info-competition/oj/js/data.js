/* 由 tools/build.js 自动生成，请勿直接编辑；改题请改 tools/bank.source.js 后重新构建 */
window.OJ_DATA = {
  "meta": {
    "title": "信息竞赛入门 OJ",
    "school": "重庆八中",
    "version": 1,
    "totalProblems": 33,
    "totalPoints": 590
  },
  "weeks": [
    {
      "id": 1,
      "title": "走进信息竞赛",
      "topic": "竞赛体系 · 第一个 C++ 程序",
      "knowledge": [
        "信息学竞赛路线：CSP-J → CSP-S → NOIP → 省选 → NOI",
        "竞赛考算法与思维，语法只是工具",
        "程序从 main() 开始，#include <iostream> 引入输入输出",
        "cout << 内容 << endl; 输出并换行；\"\\n\" 只换行更高效",
        "输出只给答案，多一个字都会 WA；AC/WA/CE/TLE 是评测语言"
      ],
      "problems": [
        {
          "id": "c1-1",
          "type": "choice",
          "title": "程序从哪里开始",
          "points": 10,
          "desc": "一个标准的 C++ 程序，总是从下面哪个函数开始执行？",
          "options": [
            "main()",
            "include()",
            "cout()",
            "start()"
          ]
        },
        {
          "id": "c1-2",
          "type": "choice",
          "title": "竞赛晋级路线",
          "points": 10,
          "desc": "对初学者来说，信息学竞赛的第一站通常是哪个赛事？",
          "options": [
            "CSP-J（入门级）",
            "NOI 全国赛",
            "IOI 国际赛",
            "省选"
          ]
        },
        {
          "id": "c1-3",
          "type": "judge",
          "title": "endl 的作用",
          "points": 10,
          "desc": "在 `cout << \"Hi\" << endl;` 中，endl 会输出一个换行并刷新缓冲区。"
        },
        {
          "id": "c1-4",
          "type": "judge",
          "title": "评测结果",
          "points": 10,
          "desc": "输出里多写一个\"答案是\"，评测仍然会给 AC。"
        },
        {
          "id": "c1-5",
          "type": "output",
          "title": "读程序：两行输出",
          "points": 10,
          "desc": "写出下面程序的运行结果（如果有两行，请分两行填写）。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    cout << \"Hello\" << endl;\n    cout << \"OI\";\n    return 0;\n}"
        },
        {
          "id": "c1-6",
          "type": "output",
          "title": "读程序：endl 前后",
          "points": 10,
          "desc": "写出下面程序的运行结果（注意每行内容）。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    cout << 2026 << endl;\n    cout << 1 + 1 << endl;\n    return 0;\n}"
        },
        {
          "id": "c1-7",
          "type": "output",
          "title": "读程序：转义字符",
          "points": 10,
          "desc": "写出下面程序的运行结果（\\t 是一个制表符，用 Tab 或若干空格表示均可）。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    cout << \"A\\tB\" << endl;\n    cout << \"C\\\\D\" << endl;\n    return 0;\n}"
        },
        {
          "id": "c1-8",
          "type": "code",
          "title": "输出问候语",
          "points": 20,
          "desc": "不用读入任何数据，直接输出一行：Hello, OI!（末尾要换行）。",
          "snippet": "输出：Hello, OI!",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    // 在这里输出 Hello, OI! 并换行\n\n    return 0;\n}",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "c1-9",
          "type": "code",
          "title": "打印星号塔",
          "points": 20,
          "desc": "用 cout 输出下面这个 3 行的图案，每行结束都要换行。",
          "snippet": "*\n**\n***",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    // 在这里写 3 行输出\n\n    return 0;\n}",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "c1-10",
          "type": "code",
          "title": "我的竞赛名片",
          "points": 20,
          "desc": "不用读入数据，输出三行：第一行 I love OI，第二行 C++ rules，第三行 2026。每行都要换行。",
          "snippet": "输出：\nI love OI\nC++ rules\n2026",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    // 输出三行，注意空格和大小写\n\n    return 0;\n}",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "c1-11",
          "type": "code",
          "title": "用换行符输出",
          "points": 20,
          "desc": "不用读入数据，用 \"\\n\" 而不是 endl，输出两行：第一行 OI，第二行 2026。",
          "snippet": "输出：\nOI\n2026",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    // 用 \"\\n\" 换行，不用 endl\n\n    return 0;\n}",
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
          "title": "星号金字塔",
          "points": 30,
          "desc": "只用 cout 输出下面这个 5 行的金字塔，注意每行开头空格的数量，每行末尾换行。",
          "snippet": "    *\n   ***\n  *****\n *******\n*********",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    // 第 i 行：先 (5-i) 个空格，再 (2i-1) 个星号\n\n    return 0;\n}",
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
          "title": "空心方框",
          "points": 30,
          "desc": "只用 cout 输出 5 行、每行 8 个字符的空心方框：四条边是 `*`，中间全是空格，行末换行。",
          "snippet": "********\n*      *\n*      *\n*      *\n********",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    // 第一行、最后一行全星号，中间三行是 * + 6个空格 + *\n\n    return 0;\n}",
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
          "title": "菱形（循环预告）",
          "points": 30,
          "desc": "输出 7 行的菱形：先 4 行越来越宽，再 3 行越来越窄，行末换行。提示：用两重 for 循环控制空格和星号数。",
          "snippet": "   *\n  ***\n *****\n*******\n *****\n  ***\n   *",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    // 上半：i=1..4，空格 4-i 个，星号 2i-1 个\n    // 下半：i=3..1，空格 4-i 个，星号 2i-1 个\n\n    return 0;\n}",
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
      "topic": "数据类型 · cin/cout · A+B 与进阶技巧",
      "knowledge": [
        "变量是内存中有名字的盒子，类型决定大小和能装什么",
        "int 约 ±21 亿，会溢出；double 有精度误差，比较要用误差范围",
        "char 存单个字符，本质是 ASCII 码：'A'=65，'a'=97",
        "cin >> 读输入，cout << 出输出；fixed << setprecision(2) 保留小数",
        "/ 整除、% 取余，可拆出数字每一位；A+B 是竞赛第一题"
      ],
      "problems": [
        {
          "id": "c2-1",
          "type": "choice",
          "title": "声明变量",
          "points": 10,
          "desc": "语句 `int a;` 做了什么？",
          "options": [
            "声明一个名为 a 的整型变量",
            "把 a 的值设为 0",
            "输出 a",
            "定义一个函数 a"
          ]
        },
        {
          "id": "c2-2",
          "type": "choice",
          "title": "int 的范围",
          "points": 10,
          "desc": "下面哪个数最可能超出 int 的表示范围（约 ±21 亿）？",
          "options": [
            "1000000（一百万）",
            "2147483647",
            "3000000000（30亿）",
            "-100"
          ]
        },
        {
          "id": "c2-3",
          "type": "judge",
          "title": "连续输入",
          "points": 10,
          "desc": "`cin >> a >> b;` 可以一次读入两个整数，输入时用空格或换行隔开。"
        },
        {
          "id": "c2-4",
          "type": "judge",
          "title": "溢出风险",
          "points": 10,
          "desc": "如果题目说答案可能达到 10^12，用 int 存一定能得到正确结果。"
        },
        {
          "id": "c2-5",
          "type": "output",
          "title": "读程序：表达式输出",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int a = 3, b = 5;\n    cout << a + b << \" \" << a * b;\n    return 0;\n}"
        },
        {
          "id": "c2-6",
          "type": "output",
          "title": "读程序：赋值覆盖",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int x = 5;\n    x = 10;\n    cout << x << endl;\n    return 0;\n}"
        },
        {
          "id": "c2-7",
          "type": "output",
          "title": "读程序：字符与 ASCII",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    char c = 'A';\n    cout << (int)c << endl;\n    char d = c + 32;\n    cout << d << endl;\n    return 0;\n}"
        },
        {
          "id": "c2-8",
          "type": "output",
          "title": "读程序：整除与取余",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int t = 3661;\n    cout << t/3600 << \":\" << t/60%60 << \":\" << t%60 << endl;\n    return 0;\n}"
        },
        {
          "id": "c2-9",
          "type": "code",
          "title": "A + B 问题",
          "points": 20,
          "desc": "输入两个整数 a、b（-1000 ≤ a,b ≤ 1000），输出它们的和。这是竞赛最经典的入门题。",
          "snippet": "输入：3 5\n输出：8",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 输出 a+b\n\n    return 0;\n}",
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
              "in": "-100 -200\n"
            }
          ]
        },
        {
          "id": "c2-10",
          "type": "code",
          "title": "两倍的数",
          "points": 20,
          "desc": "输入一个整数 x（-1000 ≤ x ≤ 1000），输出它的 2 倍。",
          "snippet": "输入：7\n输出：14",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int x;\n    cin >> x;\n    // 输出 x 的 2 倍\n\n    return 0;\n}",
          "tests": [
            {
              "in": "7\n"
            },
            {
              "in": "0\n"
            },
            {
              "in": "-3\n"
            },
            {
              "in": "1000\n"
            }
          ]
        },
        {
          "id": "c2-11",
          "type": "code",
          "title": "保留两位小数",
          "points": 20,
          "desc": "输入一个小数 x，输出保留 2 位小数的结果（四舍五入）。",
          "snippet": "输入：3.14159\n输出：3.14",
          "starter": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main(){\n    double x;\n    cin >> x;\n    // 用 fixed << setprecision(2) 输出\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3.14159\n"
            },
            {
              "in": "2\n"
            },
            {
              "in": "0.005\n"
            },
            {
              "in": "99.999\n"
            }
          ]
        },
        {
          "id": "c2-12",
          "type": "code",
          "title": "多组 A + B",
          "points": 20,
          "desc": "持续读入两个整数 a、b，每读一组就输出它们的和，直到输入结束。",
          "snippet": "输入：\n1 2\n3 4\n输出：\n3\n7",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int a, b;\n    // 用 while (cin >> a >> b) 读到输入结束\n\n    return 0;\n}",
          "tests": [
            {
              "in": "1 2\n3 4\n"
            },
            {
              "in": "5 5\n"
            },
            {
              "in": "0 0\n-1 1\n10 20\n"
            }
          ]
        },
        {
          "id": "c2-13",
          "type": "code",
          "title": "大写转小写（趣味）",
          "points": 20,
          "desc": "输入一个大写英文字母，输出对应的小写字母。提示：大小写字母的 ASCII 相差 32。",
          "snippet": "输入：Q\n输出：q",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    char c;\n    cin >> c;\n    // 大写变小写：ASCII 加 32\n\n    return 0;\n}",
          "tests": [
            {
              "in": "Q\n"
            },
            {
              "in": "A\n"
            },
            {
              "in": "Z\n"
            },
            {
              "in": "M\n"
            }
          ]
        },
        {
          "id": "c2-14",
          "type": "code",
          "title": "数字字符变数值",
          "points": 20,
          "desc": "输入一个数字字符（如 7），输出它表示的整数。提示：'0' 的 ASCII 是 48。",
          "snippet": "输入：7\n输出：7",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    char c;\n    cin >> c;\n    // 数字字符减 '0' 得到数值\n\n    return 0;\n}",
          "tests": [
            {
              "in": "7\n"
            },
            {
              "in": "0\n"
            },
            {
              "in": "9\n"
            },
            {
              "in": "5\n"
            }
          ]
        },
        {
          "id": "c2-a1",
          "type": "code",
          "adv": true,
          "title": "时间换算",
          "points": 30,
          "desc": "输入总秒数 t（0 ≤ t ≤ 86399），换算成 时:分:秒 输出，用冒号分隔（不要求补前导 0）。",
          "snippet": "输入：3661\n输出：1:1:1",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int t;\n    cin >> t;\n    // 1 小时 = 3600 秒，1 分钟 = 60 秒\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3661\n"
            },
            {
              "in": "0\n"
            },
            {
              "in": "60\n"
            },
            {
              "in": "45\n"
            },
            {
              "in": "86399\n"
            }
          ]
        },
        {
          "id": "c2-a2",
          "type": "code",
          "adv": true,
          "title": "交换输出",
          "points": 30,
          "desc": "输入两个整数 a、b，先输出 b，再输出 a，两个数之间用一个空格隔开。",
          "snippet": "输入：3 8\n输出：8 3",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 先输出 b，再输出 a\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3 8\n"
            },
            {
              "in": "0 5\n"
            },
            {
              "in": "-2 -1\n"
            },
            {
              "in": "100 200\n"
            }
          ]
        },
        {
          "id": "c2-a3",
          "type": "code",
          "adv": true,
          "title": "数字反转",
          "points": 30,
          "desc": "输入一个正整数 n（1 ≤ n ≤ 100000），输出把它各位倒过来得到的数（去掉前导 0）。",
          "snippet": "输入：1234\n输出：4321",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 反复：取个位 n%10 接到答案末尾，再 n/=10 去掉个位\n\n    return 0;\n}",
          "tests": [
            {
              "in": "1234\n"
            },
            {
              "in": "7\n"
            },
            {
              "in": "1200\n"
            },
            {
              "in": "100000\n"
            }
          ]
        },
        {
          "id": "c2-a4",
          "type": "code",
          "adv": true,
          "title": "各位数字之和",
          "points": 30,
          "desc": "持续读入正整数 n，每读一个就输出它各位数字之和，直到输入结束。",
          "snippet": "输入：\n123\n9999\n输出：\n6\n36",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    // 用 while (cin >> n) 读多组；每组内再用循环拆位求和\n\n    return 0;\n}",
          "tests": [
            {
              "in": "123\n9999\n"
            },
            {
              "in": "7\n"
            },
            {
              "in": "100000\n1\n"
            }
          ]
        },
        {
          "id": "c2-a5",
          "type": "code",
          "adv": true,
          "title": "鸡兔同笼（趣味）",
          "points": 30,
          "desc": "输入总头数 h 和总脚数 f，输出兔子的只数和鸡的只数（空格隔开）。保证有解。",
          "snippet": "输入：35 94\n输出：12 23",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int h, f;\n    cin >> h >> f;\n    // 兔 4 脚、鸡 2 脚；先算兔，再用总头数减出鸡\n\n    return 0;\n}",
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
              "in": "100 200\n"
            }
          ]
        }
      ]
    }
  ]
};
