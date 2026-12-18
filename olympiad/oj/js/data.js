/* 由 tools/build.js 自动生成，请勿直接编辑；改题请改 tools/bank.source.js 后重新构建 */
window.OJ_DATA = {
  "meta": {
    "title": "信息竞赛入门 OJ",
    "school": "重庆八中",
    "version": 1,
    "totalProblems": 32,
    "totalPoints": 620
  },
  "weeks": [
    {
      "id": 1,
      "title": "走进信息竞赛",
      "topic": "竞赛流程 · 代码框架 · 第一个程序",
      "knowledge": [
        "信息学竞赛分初赛（单选/判断/读程序/完善程序，全是选择题）和复赛（编程题）",
        "路线：CSP-J → CSP-S → 省选 → NOI；CSP-S 及以后基本都是编程题",
        "C++ 程序有固定框架：#include <bits/stdc++.h>、using namespace std;、int main()",
        "cout << 内容 << endl; 输出并换行；语句末尾要有英文分号",
        "输出只给答案，多一个字都会判错"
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
          "title": "初赛考什么",
          "points": 10,
          "desc": "信息学竞赛的初赛，题型主要是下面哪一类？",
          "options": [
            "全是选择题（单选、判断、读程序、完善程序）",
            "全是编程题",
            "只考打字速度",
            "只考面试"
          ]
        },
        {
          "id": "c1-3",
          "type": "judge",
          "title": "复赛的题型",
          "points": 10,
          "desc": "信息学竞赛的复赛（包括 CSP-J、CSP-S 的复赛）考的是编程题。"
        },
        {
          "id": "c1-4",
          "type": "judge",
          "title": "输出不能多写字",
          "points": 10,
          "desc": "题目只要求输出一个数字时，多写\"答案是\"三个字仍然算通过。"
        },
        {
          "id": "c1-5",
          "type": "output",
          "title": "读程序：两行输出",
          "points": 10,
          "desc": "写出下面程序的运行结果（如果有两行，请分两行填写）。",
          "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << \"Hello\" << endl;\n    cout << \"OI\";\n    return 0;\n}"
        },
        {
          "id": "c1-6",
          "type": "output",
          "title": "读程序：算一算",
          "points": 10,
          "desc": "写出下面程序的运行结果。",
          "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << 2026 << endl;\n    cout << 1 + 1 << endl;\n    return 0;\n}"
        },
        {
          "id": "c1-7",
          "type": "code",
          "title": "输出问候语",
          "points": 20,
          "desc": "不用读入任何数据，直接输出一行：Hello, OI!（末尾要换行）。",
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
          "desc": "不用读入数据，只用 cout 输出右侧这样的 3 行星号塔，每行末尾都要换行。",
          "figure": "img/star-tower.svg",
          "snippet": "*\n**\n***",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 输出 3 行：*、**、***\n\n    return 0;\n}",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "c1-9",
          "type": "code",
          "title": "我的竞赛名片",
          "points": 20,
          "desc": "不用读入数据，输出三行：第一行 I love OI，第二行 C++ rules，第三行 2026。每行都要换行。",
          "snippet": "输出：\nI love OI\nC++ rules\n2026",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 输出三行，注意空格和大小写\n\n    return 0;\n}",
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
          "title": "输出一个方形",
          "points": 30,
          "desc": "不用读入数据，只用 cout 输出下面这个 3 行、每行 3 个星号的方形，每行末尾换行。",
          "snippet": "***\n***\n***",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 三行，每行三个星号\n\n    return 0;\n}",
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
          "title": "星号三角（进阶）",
          "points": 30,
          "desc": "只用 cout 输出下面这个 4 行的星号三角形，每行末尾换行。不要读入任何数据。",
          "snippet": "*\n**\n***\n****",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 四行，星号个数逐行加一\n\n    return 0;\n}",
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
          "title": "倒立的三角",
          "points": 30,
          "desc": "只用 cout 输出下面这个 4 行倒三角，每行末尾换行。",
          "snippet": "****\n***\n**\n*",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 四行，星号个数逐行减一\n\n    return 0;\n}",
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
          "title": "菱形（对齐是关键）",
          "points": 30,
          "desc": "只用 cout 输出下面这个 5 行菱形，注意前导空格——它们也是输出的一部分，一个都不能少。",
          "snippet": "  *\n ***\n*****\n ***\n  *",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 五行：前两行空格递减，后两行空格递增\n\n    return 0;\n}",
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
          "title": "输出带引号的句子",
          "points": 30,
          "desc": "只用 cout 输出这一行文字（引号是半角英文双引号，必须原样输出）：He said \"Hi\"",
          "snippet": "He said \"Hi\"",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 字符串里的双引号要用转义序列\n\n    return 0;\n}",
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
        "变量是内存中有名字的盒子，用来装数据",
        "先声明再使用：int a; 申请一个叫 a 的整数盒子；a = 5; 把值放进去",
        "声明是为了给数据起名、留位置，让电脑认识它；类型决定能装什么（int 整数、double 小数）",
        "cin >> 读输入，cout << 出输出，方向相反",
        "A+B 的套路：声明 → 读入 → 计算 → 输出"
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
          "title": "为什么要声明",
          "points": 10,
          "desc": "使用变量前要先声明，最主要的原因是什么？",
          "options": [
            "让电脑先知道有这个变量、给它留好位置",
            "为了让程序跑得更快",
            "为了让代码更好看",
            "没有原因，可以不声明"
          ]
        },
        {
          "id": "c2-3",
          "type": "judge",
          "title": "连续输入",
          "points": 10,
          "desc": "`cin >> a >> b;` 可以一次读入两个数，输入时用空格或换行隔开。"
        },
        {
          "id": "c2-4",
          "type": "judge",
          "title": "赋值不是等于",
          "points": 10,
          "desc": "在 C++ 里，`a = 5;` 表示把 5 放进变量 a，而不是判断 a 是否等于 5。"
        },
        {
          "id": "c2-5",
          "type": "output",
          "title": "读程序：赋值覆盖",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int x = 5;\n    x = 10;\n    cout << x << endl;\n    return 0;\n}"
        },
        {
          "id": "c2-6",
          "type": "output",
          "title": "读程序：表达式",
          "points": 10,
          "desc": "写出程序的运行结果（两个数之间有一个空格）。",
          "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a = 3, b = 5;\n    cout << a + b << \" \" << a * b;\n    return 0;\n}"
        },
        {
          "id": "c2-7",
          "type": "code",
          "title": "A + B 问题",
          "points": 20,
          "desc": "输入两个整数 a、b（-1000 ≤ a,b ≤ 1000），输出它们的和。这是竞赛最经典的入门题。",
          "snippet": "输入：3 5\n输出：8",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 输出 a+b\n\n    return 0;\n}",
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
            }
          ]
        },
        {
          "id": "c2-8",
          "type": "code",
          "title": "两倍的数",
          "points": 20,
          "desc": "输入一个整数 x（-1000 ≤ x ≤ 1000），输出它的 2 倍。",
          "snippet": "输入：7\n输出：14",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int x;\n    cin >> x;\n    // 输出 x 的 2 倍\n\n    return 0;\n}",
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
          "id": "c2-9",
          "type": "code",
          "title": "三个数的和",
          "points": 20,
          "desc": "输入三个整数 a、b、c，输出它们的和。",
          "snippet": "输入：1 2 3\n输出：6",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b, c;\n    cin >> a >> b >> c;\n    // 输出三个数的和\n\n    return 0;\n}",
          "tests": [
            {
              "in": "1 2 3\n"
            },
            {
              "in": "10 20 30\n"
            },
            {
              "in": "-1 5 -2\n"
            }
          ]
        },
        {
          "id": "c2-10",
          "type": "code",
          "title": "交换输出",
          "points": 20,
          "desc": "输入两个整数 a、b，先输出 b，再输出 a，两个数之间用一个空格隔开。",
          "snippet": "输入：3 8\n输出：8 3",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 先输出 b，再输出 a\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3 8\n"
            },
            {
              "in": "0 5\n"
            },
            {
              "in": "-2 -1\n"
            }
          ]
        },
        {
          "id": "c2-11",
          "type": "code",
          "title": "长方形周长",
          "points": 20,
          "desc": "输入长方形的长 a 和宽 b（都是整数），输出它的周长。",
          "snippet": "输入：3 5\n输出：16",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 周长 = (长 + 宽) × 2\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3 5\n"
            },
            {
              "in": "1 1\n"
            },
            {
              "in": "10 20\n"
            }
          ]
        },
        {
          "id": "c2-a1",
          "type": "code",
          "adv": true,
          "title": "鸡兔同笼（趣味）",
          "points": 30,
          "desc": "输入总头数 h 和总脚数 f，输出兔子的只数和鸡的只数（空格隔开）。保证有解。",
          "snippet": "输入：35 94\n输出：12 23",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int h, f;\n    cin >> h >> f;\n    // 兔 4 脚、鸡 2 脚；先算兔，再用总头数减出鸡\n\n    return 0;\n}",
          "tests": [
            {
              "in": "35 94\n"
            },
            {
              "in": "10 32\n"
            },
            {
              "in": "1 4\n"
            }
          ]
        },
        {
          "id": "c2-12",
          "type": "code",
          "title": "大数读出来（long long）",
          "points": 20,
          "desc": "int 最大约 21 亿，装不下更大的整数。输入一个可能很大的整数 n（最大到 9×10¹⁸），原样输出它。提示：把变量声明为 long long。",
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
            }
          ]
        },
        {
          "id": "c2-13",
          "type": "code",
          "title": "大数相乘（CSP-J 真题考点）",
          "points": 20,
          "desc": "输入两个整数 a、b（都在 10⁹ 以内），输出它们的乘积。注意：a*b 的结果会超过 int 范围，两个乘数都要先声明为 long long。这是 CSP-J 复赛的高频考点。",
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
            }
          ]
        },
        {
          "id": "c2-a2",
          "type": "code",
          "adv": true,
          "title": "找零钱",
          "points": 30,
          "desc": "小明付了 p 元，商品价格 n 元，输出应找回多少钱。输入两个数 p 和 n（p ≥ n）。",
          "snippet": "输入：100 37\n输出：63",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int p, n;\n    cin >> p >> n;\n    // 找零 = 付款 - 价格\n\n    return 0;\n}",
          "tests": [
            {
              "in": "100 37\n"
            },
            {
              "in": "50 50\n"
            },
            {
              "in": "20 5\n"
            }
          ]
        },
        {
          "id": "c2-a3",
          "type": "code",
          "adv": true,
          "title": "三科平均分",
          "points": 30,
          "desc": "输入语文、数学、英语三科成绩（整数），输出它们的平均分（只取整数部分，丢弃余数）。",
          "snippet": "输入：90 80 100\n输出：90",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b, c;\n    cin >> a >> b >> c;\n    // 先求和再除以 3；int 相除会丢掉小数\n\n    return 0;\n}",
          "tests": [
            {
              "in": "90 80 100\n"
            },
            {
              "in": "89 78 92\n"
            },
            {
              "in": "100 100 99\n"
            }
          ]
        },
        {
          "id": "c2-a4",
          "type": "code",
          "adv": true,
          "title": "分钟数是几",
          "points": 30,
          "desc": "输入小时 h 和分钟 m，输出一共是多少分钟。",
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
            }
          ]
        },
        {
          "id": "c2-a5",
          "type": "code",
          "adv": true,
          "title": "奇数还是偶数",
          "points": 30,
          "desc": "输入一个整数 n。如果 n 是偶数输出 even，是奇数输出 odd。提示：用 n % 2 判断余数。",
          "snippet": "输入：7\n输出：odd",
          "starter": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // n % 2 == 0 表示偶数；用 if 分支输出\n\n    return 0;\n}",
          "tests": [
            {
              "in": "7\n"
            },
            {
              "in": "8\n"
            },
            {
              "in": "0\n"
            },
            {
              "in": "-3\n"
            }
          ]
        }
      ]
    }
  ]
};
