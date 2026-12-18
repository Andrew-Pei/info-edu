/* 由 tools/build.js 自动生成，请勿直接编辑；改题请改 tools/bank.source.js 后重新构建 */
window.OJ_DATA = {
  "meta": {
    "title": "信息竞赛入门 OJ",
    "school": "重庆八中",
    "version": 1,
    "totalProblems": 16,
    "totalPoints": 280
  },
  "weeks": [
    {
      "id": 1,
      "title": "走进信息竞赛",
      "topic": "竞赛怎么考 · 第一个 C++ 程序",
      "knowledge": [
        "竞赛 = 读题 → 写程序 → 评测，只认标准输出",
        "#include <iostream> 引入输入输出库",
        "main() 是程序入口，return 0 表示正常结束",
        "cout << 内容 << endl; 输出并换行",
        "引号、分号都用英文半角"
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
          "type": "judge",
          "title": "endl 的作用",
          "points": 10,
          "desc": "在 `cout << \"Hi\" << endl;` 中，endl 的作用是换一行。"
        },
        {
          "id": "c1-3",
          "type": "output",
          "title": "读程序：两行输出",
          "points": 10,
          "desc": "写出下面程序的运行结果（如果有两行，请分两行填写）。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    cout << \"Hello\" << endl;\n    cout << \"OI\";\n    return 0;\n}"
        },
        {
          "id": "c1-4",
          "type": "output",
          "title": "读程序：endl 前后",
          "points": 10,
          "desc": "写出下面程序的运行结果（注意每行内容）。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    cout << 2026 << endl;\n    cout << 1 + 1 << endl;\n    return 0;\n}"
        },
        {
          "id": "c1-5",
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
          "id": "c1-6",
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
          "id": "c1-a1",
          "type": "code",
          "adv": true,
          "title": "星号金字塔",
          "points": 30,
          "desc": "只用 cout 输出下面这个 5 行的金字塔，注意每行开头空格的数量，每行末尾换行。",
          "snippet": "    *\n   ***\n  *****\n *******\n*********",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    // 5 行输出，第 i 行：先 (5-i) 个空格，再 (2i-1) 个星号\n\n    return 0;\n}",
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
        }
      ]
    },
    {
      "id": 2,
      "title": "变量与输入输出",
      "topic": "变量盒子 · cin/cout · A+B",
      "knowledge": [
        "变量是贴了名字的盒子，类型决定盒子大小",
        "int 整数 / double 小数 / char 单个字符",
        "= 是赋值：把右边装进左边",
        "cin >> 读输入，cout << 出输出，方向相反",
        "竞赛输出只要答案，不要提示语"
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
          "type": "judge",
          "title": "连续输入",
          "points": 10,
          "desc": "`cin >> a >> b;` 可以一次读入两个整数，输入时用空格或换行隔开。"
        },
        {
          "id": "c2-3",
          "type": "output",
          "title": "读程序：表达式输出",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int a = 3, b = 5;\n    cout << a + b << \" \" << a * b;\n    return 0;\n}"
        },
        {
          "id": "c2-4",
          "type": "output",
          "title": "读程序：赋值覆盖",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int x = 5;\n    x = 10;\n    cout << x << endl;\n    return 0;\n}"
        },
        {
          "id": "c2-5",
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
            }
          ]
        },
        {
          "id": "c2-6",
          "type": "code",
          "title": "两倍的数",
          "points": 20,
          "desc": "输入一个整数 x，输出它的 2 倍。",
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
              "in": "100\n"
            }
          ]
        },
        {
          "id": "c2-a1",
          "type": "code",
          "adv": true,
          "title": "时间换算",
          "points": 30,
          "desc": "输入总秒数 t（0 ≤ t ≤ 86399），把它换算成 时:分:秒 输出，中间用冒号分隔（不要求补前导 0）。",
          "snippet": "输入：3661\n输出：1:1:1",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int t;\n    cin >> t;\n    // 提示：1 小时 = 3600 秒，1 分钟 = 60 秒\n\n    return 0;\n}",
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
        }
      ]
    }
  ]
};
