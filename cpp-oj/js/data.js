/* 由 tools/build.js 自动生成，请勿直接编辑；改题请改 tools/bank.source.js 后重新构建 */
window.OJ_DATA = {
  "meta": {
    "title": "信息科技C++ OJ",
    "school": "重庆八中",
    "version": 1,
    "totalProblems": 118,
    "totalPoints": 2340
  },
  "weeks": [
    {
      "id": 1,
      "title": "走进 C++",
      "topic": "第一个程序与输出",
      "knowledge": [
        "程序是一串按顺序执行的指令",
        "#include <iostream> 引入输入输出库",
        "main() 是程序入口，return 0 表示正常结束",
        "cout << 内容 << endl; 输出并换行",
        "每条语句以分号结尾"
      ],
      "problems": [
        {
          "id": "w1-1",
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
          "id": "w1-2",
          "type": "judge",
          "title": "endl 的作用",
          "points": 10,
          "desc": "在 `cout << \"Hi\" << endl;` 中，endl 的作用是换一行。"
        },
        {
          "id": "w1-3",
          "type": "output",
          "title": "读程序：两行输出",
          "points": 10,
          "desc": "写出下面程序的运行结果（如果有两行，请分两行填写）。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    cout << \"Hello\" << endl;\n    cout << \"C++\";\n    return 0;\n}"
        },
        {
          "id": "w1-4",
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
          "id": "w1-a1",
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
          "id": "w1-a2",
          "type": "code",
          "adv": true,
          "title": "数字金字塔",
          "points": 30,
          "desc": "只用 cout 输出下面 5 行图案：每行先输出若干空格，再输出对称的数字，行末换行。",
          "snippet": "    1\n   121\n  12321\n 1234321\n123454321",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    // 只用 5 条 cout 输出，注意每行开头的空格数\n\n    return 0;\n}",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "w1-a3",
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
      "topic": "int 变量、cin 与 cout",
      "knowledge": [
        "变量是存放数据的“盒子”，使用前要先声明类型",
        "int 存放整数，double 存放小数",
        "cin >> a 从键盘读入数据",
        "可以连续写 cin >> a >> b; 和 cout << a << b;"
      ],
      "problems": [
        {
          "id": "w2-1",
          "type": "choice",
          "title": "变量声明",
          "points": 10,
          "desc": "语句 `int a;` 的作用是？",
          "options": [
            "声明一个名为 a 的整型变量",
            "把 a 的值设为 0",
            "输出 a",
            "定义一个函数 a"
          ]
        },
        {
          "id": "w2-2",
          "type": "judge",
          "title": "连续输入",
          "points": 10,
          "desc": "`cin >> a >> b;` 可以一次读入两个整数，输入时用空格或换行隔开。"
        },
        {
          "id": "w2-3",
          "type": "output",
          "title": "读程序：表达式输出",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int a = 3, b = 5;\n    cout << a + b << \" \" << a * b;\n    return 0;\n}"
        },
        {
          "id": "w2-4",
          "type": "code",
          "title": "两数之和",
          "points": 20,
          "desc": "输入两个整数 a、b（-1000 ≤ a,b ≤ 1000），输出它们的和。",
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
          "id": "w2-a1",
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
          "id": "w2-a2",
          "type": "code",
          "adv": true,
          "title": "交换两个数",
          "points": 30,
          "desc": "输入两个整数 a、b，交换它们的值后输出，先用空格分隔输出交换后的 a，再输出 b。例如输入 3 5，输出 5 3。",
          "snippet": "输入：3 5\n输出：5 3",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 借一个临时变量完成交换\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3 5\n"
            },
            {
              "in": "-2 7\n"
            },
            {
              "in": "0 0\n"
            },
            {
              "in": "100 200\n"
            }
          ]
        },
        {
          "id": "w2-a3",
          "type": "code",
          "adv": true,
          "title": "长方形的周长和面积",
          "points": 30,
          "desc": "输入长方形的长 a 和宽 b（正整数），输出它的周长和面积，用空格分隔。周长 = 2×(长+宽)，面积 = 长×宽。",
          "snippet": "输入：3 5\n输出：16 15",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 输出 周长 和 面积，用空格分隔\n\n    return 0;\n}",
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
              "in": "7 4\n"
            }
          ]
        }
      ]
    },
    {
      "id": 3,
      "title": "运算与表达式",
      "topic": "算术运算、整除与取余",
      "knowledge": [
        "+ - * / % 五种算术运算符",
        "两个整数相除是整除，会丢掉小数部分",
        "% 求余数，只能用于整数",
        "可以用 / 和 % 拆出一个数的各位数字"
      ],
      "problems": [
        {
          "id": "w3-1",
          "type": "choice",
          "title": "整除",
          "points": 10,
          "desc": "表达式 `17 / 5` 的值是多少？",
          "options": [
            "3",
            "3.4",
            "2",
            "4"
          ]
        },
        {
          "id": "w3-2",
          "type": "judge",
          "title": "取余运算符",
          "points": 10,
          "desc": "`%` 是求余数，只能用于整数，且除数不能为 0。"
        },
        {
          "id": "w3-3",
          "type": "output",
          "title": "读程序：三种除法",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    cout << 7 / 2 << \" \" << 7 % 2 << \" \" << 7.0 / 2;\n    return 0;\n}"
        },
        {
          "id": "w3-4",
          "type": "code",
          "title": "三位数逆序",
          "points": 20,
          "desc": "输入一个三位正整数 n，把它倒过来输出（按整数输出，前导 0 不保留）。例：123 → 321，120 → 21。",
          "snippet": "输入：123\n输出：321",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 提示：n%10 是个位，n/10%10 是十位，n/100 是百位\n\n    return 0;\n}",
          "tests": [
            {
              "in": "123\n"
            },
            {
              "in": "456\n"
            },
            {
              "in": "100\n"
            },
            {
              "in": "789\n"
            },
            {
              "in": "908\n"
            }
          ]
        },
        {
          "id": "w3-a1",
          "type": "code",
          "adv": true,
          "title": "四位数的和与积",
          "points": 30,
          "desc": "输入一个四位数 n（1000 ≤ n ≤ 9999），输出它的各位数字之和与各位数字之积，用空格分隔。",
          "snippet": "输入：1234\n输出：10 24",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 用 / 和 % 拆出四位数字\n\n    return 0;\n}",
          "tests": [
            {
              "in": "1234\n"
            },
            {
              "in": "9999\n"
            },
            {
              "in": "1000\n"
            },
            {
              "in": "7070\n"
            },
            {
              "in": "5555\n"
            }
          ]
        },
        {
          "id": "w3-a2",
          "type": "code",
          "adv": true,
          "title": "分钟换算",
          "points": 30,
          "desc": "输入总分钟数 m（0 ≤ m ≤ 1439），换算成「小时:分钟」输出，中间用冒号分隔，不要求补前导 0。例如 125 输出 2:5。",
          "snippet": "输入：125\n输出：2:5",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int m;\n    cin >> m;\n    // 小时 = m/60，分钟 = m%60\n\n    return 0;\n}",
          "tests": [
            {
              "in": "125\n"
            },
            {
              "in": "0\n"
            },
            {
              "in": "60\n"
            },
            {
              "in": "1439\n"
            }
          ]
        },
        {
          "id": "w3-a3",
          "type": "code",
          "adv": true,
          "title": "四位数逆序",
          "points": 30,
          "desc": "输入一个四位正整数 n（1000 ≤ n ≤ 9999），把它的四个数字倒过来组成一个新数输出（前导 0 不显示）。例如 1234 输出 4321，1000 输出 1。",
          "snippet": "输入：1234\n输出：4321",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 用 / 和 % 拆出千百十个位，再按反序拼回\n\n    return 0;\n}",
          "tests": [
            {
              "in": "1234\n"
            },
            {
              "in": "1000\n"
            },
            {
              "in": "9999\n"
            },
            {
              "in": "5020\n"
            }
          ]
        }
      ]
    },
    {
      "id": 4,
      "title": "分支结构 if",
      "topic": "条件判断与 if / else",
      "knowledge": [
        "关系运算符：> < >= <= == !=",
        "判断相等用 ==，一个 = 是赋值",
        "if (条件) 语句; else 语句;",
        "多条语句要放在 { } 里"
      ],
      "problems": [
        {
          "id": "w4-1",
          "type": "choice",
          "title": "判断相等",
          "points": 10,
          "desc": "要判断变量 a 的值是否等于 5，正确的写法是？",
          "options": [
            "a == 5",
            "a = 5",
            "a := 5",
            "a <> 5"
          ]
        },
        {
          "id": "w4-2",
          "type": "judge",
          "title": "赋值与比较",
          "points": 10,
          "desc": "`if (a = 5)` 能够正确判断 a 是否等于 5。"
        },
        {
          "id": "w4-3",
          "type": "output",
          "title": "读程序：分支输出",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int n = 85;\n    if (n >= 60) cout << \"pass\";\n    else cout << \"fail\";\n    cout << \"!\";\n    return 0;\n}"
        },
        {
          "id": "w4-4",
          "type": "code",
          "title": "及格判断",
          "points": 20,
          "desc": "输入一个 0~100 的成绩 n，n ≥ 60 输出 `pass`，否则输出 `fail`。",
          "snippet": "输入：59\n输出：fail",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 用 if / else 判断\n\n    return 0;\n}",
          "tests": [
            {
              "in": "60\n"
            },
            {
              "in": "59\n"
            },
            {
              "in": "100\n"
            },
            {
              "in": "0\n"
            },
            {
              "in": "85\n"
            }
          ]
        },
        {
          "id": "w4-a1",
          "type": "code",
          "adv": true,
          "title": "三个数的最大值",
          "points": 30,
          "desc": "输入三个整数 a、b、c（−1000 ≤ 各数 ≤ 1000），输出其中最大的一个。",
          "snippet": "输入：3 9 2\n输出：9",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int a, b, c;\n    cin >> a >> b >> c;\n    // 用 if / else 比较，不用数组\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3 9 2\n"
            },
            {
              "in": "-5 -2 -9\n"
            },
            {
              "in": "7 7 3\n"
            },
            {
              "in": "1 2 3\n"
            },
            {
              "in": "0 0 0\n"
            }
          ]
        },
        {
          "id": "w4-a2",
          "type": "code",
          "adv": true,
          "title": "成绩等级",
          "points": 30,
          "desc": "输入成绩 n（0 ≤ n ≤ 100），输出等级：≥90 输出 A，≥80 输出 B，≥70 输出 C，≥60 输出 D，否则输出 E。",
          "snippet": "输入：85\n输出：B",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 从高到低用 else if 依次判断\n\n    return 0;\n}",
          "tests": [
            {
              "in": "95\n"
            },
            {
              "in": "85\n"
            },
            {
              "in": "75\n"
            },
            {
              "in": "60\n"
            },
            {
              "in": "59\n"
            },
            {
              "in": "100\n"
            }
          ]
        },
        {
          "id": "w4-a3",
          "type": "code",
          "adv": true,
          "title": "中间的数",
          "points": 30,
          "desc": "输入三个互不相同的整数 a、b、c，输出大小排在中间的那个数。例如输入 3 1 2，输出 2。",
          "snippet": "输入：3 1 2\n输出：2",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int a, b, c;\n    cin >> a >> b >> c;\n    // 中间的数：既不是最大也不是最小\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3 1 2\n"
            },
            {
              "in": "10 5 8\n"
            },
            {
              "in": "1 3 2\n"
            },
            {
              "in": "-1 5 0\n"
            },
            {
              "in": "7 2 9\n"
            }
          ]
        }
      ]
    },
    {
      "id": 5,
      "title": "多分支与逻辑运算",
      "topic": "else if、&& || !",
      "knowledge": [
        "&& 并且、|| 或者、! 取反",
        "else if 可以串起多个条件",
        "闰年规则：能被 4 整除且不能被 100 整除，或能被 400 整除",
        "复杂条件建议加括号，别靠猜优先级"
      ],
      "problems": [
        {
          "id": "w5-1",
          "type": "choice",
          "title": "逻辑与",
          "points": 10,
          "desc": "表达式 `a > 0 && b > 0` 表示什么？",
          "options": [
            "a 和 b 都大于 0",
            "a 或 b 有一个大于 0",
            "a 大于 b",
            "a、b 都不大于 0"
          ]
        },
        {
          "id": "w5-2",
          "type": "judge",
          "title": "逻辑或",
          "points": 10,
          "desc": "`||` 表示「并且」，两边都必须成立。"
        },
        {
          "id": "w5-3",
          "type": "output",
          "title": "读程序：多分支",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int x = 7;\n    if (x % 2 == 0) cout << \"A\";\n    else if (x % 3 == 0) cout << \"B\";\n    else cout << \"C\";\n    return 0;\n}"
        },
        {
          "id": "w5-4",
          "type": "code",
          "title": "判断闰年",
          "points": 20,
          "desc": "输入年份 y，是闰年输出 `yes`，否则输出 `no`。规则：能被 4 整除且不能被 100 整除，或者能被 400 整除。",
          "snippet": "输入：2024\n输出：yes",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int y;\n    cin >> y;\n    // 提示：(y%4==0 && y%100!=0) || y%400==0\n\n    return 0;\n}",
          "tests": [
            {
              "in": "2024\n"
            },
            {
              "in": "1900\n"
            },
            {
              "in": "2000\n"
            },
            {
              "in": "2023\n"
            },
            {
              "in": "2400\n"
            }
          ]
        },
        {
          "id": "w5-a1",
          "type": "code",
          "adv": true,
          "title": "月份天数",
          "points": 30,
          "desc": "输入月份 m（1 ≤ m ≤ 12），输出这个月的天数。二月按 28 天算，大月 31 天，小月 30 天。",
          "snippet": "输入：7\n输出：31",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int m;\n    cin >> m;\n    // 用 else if 串起各种情况\n\n    return 0;\n}",
          "tests": [
            {
              "in": "7\n"
            },
            {
              "in": "2\n"
            },
            {
              "in": "4\n"
            },
            {
              "in": "12\n"
            },
            {
              "in": "11\n"
            }
          ]
        },
        {
          "id": "w5-a2",
          "type": "code",
          "adv": true,
          "title": "合法日期",
          "points": 30,
          "desc": "输入年 y、月 m、日 d，判断是否是合法日期：合法输出 yes，否则输出 no。月份 1~12，二月按闰年规则（闰年 29 天，平年 28 天），大月 31 天，小月 30 天。",
          "snippet": "输入：2024 2 29\n输出：yes",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int y, m, d;\n    cin >> y >> m >> d;\n    // 先算这个月有多少天，再判断 d 是否合法\n\n    return 0;\n}",
          "tests": [
            {
              "in": "2024 2 29\n"
            },
            {
              "in": "2023 2 29\n"
            },
            {
              "in": "2024 4 31\n"
            },
            {
              "in": "2024 4 30\n"
            },
            {
              "in": "2024 13 1\n"
            },
            {
              "in": "2000 2 29\n"
            }
          ]
        },
        {
          "id": "w5-a3",
          "type": "code",
          "adv": true,
          "title": "三角形类型",
          "points": 30,
          "desc": "输入三条边 a、b、c（正整数）。若不能构成三角形输出 no；能构成时：三边相等输出 equilateral，只有两边相等输出 isosceles，都不相等输出 scalene。",
          "snippet": "输入：3 3 4\n输出：isosceles",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int a, b, c;\n    cin >> a >> b >> c;\n    // 先用「两边之和大于第三边」判断能否构成\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3 3 3\n"
            },
            {
              "in": "3 3 4\n"
            },
            {
              "in": "3 4 5\n"
            },
            {
              "in": "1 2 3\n"
            },
            {
              "in": "5 5 2\n"
            }
          ]
        }
      ]
    },
    {
      "id": 6,
      "title": "for 循环",
      "topic": "计数循环与累加",
      "knowledge": [
        "for (初始化; 条件; 更新) 循环体",
        "累加器要先清零：int s = 0;",
        "循环条件是「继续」的条件，不满足就退出",
        "常见写法 for (int i = 1; i <= n; i++)"
      ],
      "problems": [
        {
          "id": "w6-1",
          "type": "choice",
          "title": "循环次数",
          "points": 10,
          "desc": "`for (int i = 1; i <= 5; i++)` 的循环体一共执行几次？",
          "options": [
            "5 次",
            "4 次",
            "6 次",
            "无限次"
          ]
        },
        {
          "id": "w6-2",
          "type": "output",
          "title": "读程序：累加",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int s = 0;\n    for (int i = 1; i <= 4; i++) s += i;\n    cout << s;\n    return 0;\n}"
        },
        {
          "id": "w6-3",
          "type": "fill",
          "title": "补全循环条件",
          "points": 10,
          "desc": "下面程序想求 1+2+…+n 的和，请把 `___` 处补上（只填条件表达式）。",
          "snippet": "int n, s = 0;\ncin >> n;\nfor (int i = 1; ___; i++) s += i;\ncout << s;"
        },
        {
          "id": "w6-4",
          "type": "code",
          "title": "求 1 到 n 的和",
          "points": 20,
          "desc": "输入整数 n（0 ≤ n ≤ 10000），输出 1+2+…+n 的和。n 为 0 时输出 0。",
          "snippet": "输入：5\n输出：15",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, s = 0;\n    cin >> n;\n    // 用 for 循环累加\n\n    cout << s << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n"
            },
            {
              "in": "10\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "100\n"
            },
            {
              "in": "0\n"
            }
          ]
        },
        {
          "id": "w6-a1",
          "type": "code",
          "adv": true,
          "title": "阶乘之和",
          "points": 30,
          "desc": "输入整数 n（1 ≤ n ≤ 10），输出 1! + 2! + … + n! 的和。",
          "snippet": "输入：3\n输出：9   （1!+2!+3! = 1+2+6）",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, s = 0, f = 1;\n    cin >> n;\n    // 提示：不必每次重新算阶乘，f *= i 即可滚动得到 i!\n\n    cout << s << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "3\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "5\n"
            },
            {
              "in": "10\n"
            }
          ]
        },
        {
          "id": "w6-a2",
          "type": "code",
          "adv": true,
          "title": "3 或 5 的倍数和",
          "points": 30,
          "desc": "输入整数 n（1 ≤ n ≤ 10000），输出 1~n 中所有能被 3 整除或能被 5 整除的整数之和。",
          "snippet": "输入：10\n输出：33   （3+5+6+9+10）",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, s = 0;\n    cin >> n;\n    // 用 for 枚举，满足条件的才累加\n\n    cout << s << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "10\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "15\n"
            },
            {
              "in": "100\n"
            }
          ]
        },
        {
          "id": "w6-a3",
          "type": "code",
          "adv": true,
          "title": "素数计数",
          "points": 30,
          "desc": "输入整数 n（1 ≤ n ≤ 100），输出 1~n 中素数的个数。素数是大于 1 且只有 1 和自身两个因数的数。",
          "snippet": "输入：10\n输出：4   （2,3,5,7）",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 枚举 2~n，每个数用一层循环判断是不是素数\n\n    return 0;\n}",
          "tests": [
            {
              "in": "10\n"
            },
            {
              "in": "2\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "100\n"
            },
            {
              "in": "50\n"
            }
          ]
        }
      ]
    },
    {
      "id": 7,
      "title": "while 循环",
      "topic": "条件循环与数位分离",
      "knowledge": [
        "while (条件) 循环体：先判断再执行",
        "do...while 先执行一次再判断",
        "n % 10 取个位，n / 10 去掉个位",
        "循环里一定要有让条件变化的语句，否则死循环"
      ],
      "problems": [
        {
          "id": "w7-1",
          "type": "choice",
          "title": "do-while",
          "points": 10,
          "desc": "关于 do...while 循环，正确的说法是？",
          "options": [
            "循环体至少执行 1 次",
            "循环体可能一次都不执行",
            "不能用于整数",
            "必须配合数组使用"
          ]
        },
        {
          "id": "w7-2",
          "type": "output",
          "title": "读程序：数位和",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int n = 1234, s = 0;\n    while (n > 0) {\n        s += n % 10;\n        n /= 10;\n    }\n    cout << s;\n    return 0;\n}"
        },
        {
          "id": "w7-3",
          "type": "fill",
          "title": "补全 while 条件",
          "points": 10,
          "desc": "下面程序想倒着输出 n 的每一位数字，请补全 `___`。",
          "snippet": "int n;\ncin >> n;\nwhile (___) {\n    cout << n % 10;\n    n /= 10;\n}"
        },
        {
          "id": "w7-4",
          "type": "code",
          "title": "各位数字之和",
          "points": 20,
          "desc": "输入一个非负整数 n（0 ≤ n ≤ 10^9），输出它各位数字之和。n 为 0 时输出 0。",
          "snippet": "输入：1234\n输出：10",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, s = 0;\n    cin >> n;\n    // 用 while 反复取个位\n\n    cout << s << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "1234\n"
            },
            {
              "in": "9\n"
            },
            {
              "in": "1000\n"
            },
            {
              "in": "987\n"
            },
            {
              "in": "0\n"
            }
          ]
        },
        {
          "id": "w7-a1",
          "type": "code",
          "adv": true,
          "title": "回文数",
          "points": 30,
          "desc": "输入一个正整数 n（1 ≤ n ≤ 99999），如果把它倒过来读还是同一个数（如 12321），输出 `yes`，否则输出 `no`。",
          "snippet": "输入：12321\n输出：yes",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 用 while 把 n 倒过来，再和原数比较\n\n    return 0;\n}",
          "tests": [
            {
              "in": "12321\n"
            },
            {
              "in": "123\n"
            },
            {
              "in": "7\n"
            },
            {
              "in": "1221\n"
            },
            {
              "in": "10\n"
            }
          ]
        },
        {
          "id": "w7-a2",
          "type": "code",
          "adv": true,
          "title": "各位数字之积",
          "points": 30,
          "desc": "输入正整数 n（1 ≤ n ≤ 10^9），输出它各位数字的乘积。例如 1234 输出 24（1×2×3×4），100 输出 0。",
          "snippet": "输入：1234\n输出：24",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, p = 1;\n    cin >> n;\n    // 用 while 反复取个位相乘，再去掉个位\n\n    cout << p << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "1234\n"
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
              "in": "10\n"
            }
          ]
        },
        {
          "id": "w7-a3",
          "type": "code",
          "adv": true,
          "title": "最大公约数",
          "points": 30,
          "desc": "输入两个正整数 a、b，用辗转相除法输出它们的最大公约数。例如 12 和 8 的最大公约数是 4。",
          "snippet": "输入：12 8\n输出：4",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 辗转相除：反复求 a%b，直到 b 为 0\n\n    return 0;\n}",
          "tests": [
            {
              "in": "12 8\n"
            },
            {
              "in": "100 25\n"
            },
            {
              "in": "7 3\n"
            },
            {
              "in": "18 18\n"
            },
            {
              "in": "13 17\n"
            }
          ]
        }
      ]
    },
    {
      "id": 8,
      "title": "期中测评",
      "topic": "第 1–7 周综合",
      "exam": true,
      "knowledge": [
        "变量、表达式、分支、循环四大结构",
        "读程序要一步步跟踪变量的值",
        "注意边界值：0、恰好及格、循环最后一次"
      ],
      "problems": [
        {
          "id": "w8-1",
          "type": "choice",
          "title": "变量声明",
          "points": 10,
          "desc": "下面哪一行是合法的 C++ 变量声明？",
          "options": [
            "int a = 5;",
            "int 5a;",
            "integer a;",
            "int a = ;"
          ]
        },
        {
          "id": "w8-2",
          "type": "judge",
          "title": "整除结果",
          "points": 10,
          "desc": "`cout << 5 / 2;` 会输出 2。"
        },
        {
          "id": "w8-3",
          "type": "output",
          "title": "读程序：筛选累加",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int n = 6, s = 0;\n    for (int i = 1; i <= n; i++) {\n        if (i % 2 == 0) s += i;\n    }\n    cout << s;\n    return 0;\n}"
        },
        {
          "id": "w8-4",
          "type": "fill",
          "title": "补全逻辑运算符",
          "points": 10,
          "desc": "判断「x 在 60 到 100 之间」，请把 `___` 补上（只填运算符）。",
          "snippet": "if (x >= 60 ___ x <= 100) cout << \"ok\";"
        },
        {
          "id": "w8-5",
          "type": "code",
          "title": "能被 3 整除的数之和",
          "points": 20,
          "desc": "输入整数 n（1 ≤ n ≤ 1000），输出 1~n 中所有能被 3 整除的整数之和。",
          "snippet": "输入：10\n输出：18   （3+6+9）",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, s = 0;\n    cin >> n;\n\n    cout << s << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "10\n"
            },
            {
              "in": "3\n"
            },
            {
              "in": "2\n"
            },
            {
              "in": "12\n"
            },
            {
              "in": "100\n"
            }
          ]
        },
        {
          "id": "w8-6",
          "type": "code",
          "title": "统计偶数个数",
          "points": 20,
          "desc": "输入整数 n（0 ≤ n ≤ 10000），输出 1~n 中偶数的个数。",
          "snippet": "输入：10\n输出：5",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, cnt = 0;\n    cin >> n;\n\n    cout << cnt << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "10\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "7\n"
            },
            {
              "in": "100\n"
            },
            {
              "in": "0\n"
            }
          ]
        },
        {
          "id": "w8-a1",
          "type": "code",
          "adv": true,
          "title": "水仙花数判断",
          "points": 30,
          "desc": "输入一个三位正整数 n（100 ≤ n ≤ 999）。水仙花数 = 各位数字的立方和等于自身（如 153 = 1³+5³+3³）。是水仙花数输出 `yes`，否则输出 `no`。",
          "snippet": "输入：153\n输出：yes",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 拆出百位、十位、个位，检验立方和\n\n    return 0;\n}",
          "tests": [
            {
              "in": "153\n"
            },
            {
              "in": "370\n"
            },
            {
              "in": "407\n"
            },
            {
              "in": "111\n"
            },
            {
              "in": "999\n"
            }
          ]
        },
        {
          "id": "w8-a2",
          "type": "code",
          "adv": true,
          "title": "偶数平方和",
          "points": 30,
          "desc": "输入整数 n（1 ≤ n ≤ 100），输出 1~n 中所有偶数的平方之和。例如 n=10 时是 2²+4²+6²+8²+10²=220。",
          "snippet": "输入：10\n输出：220",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, s = 0;\n    cin >> n;\n    // 枚举 1~n，偶数才把它的平方加进来\n\n    cout << s << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "10\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "2\n"
            },
            {
              "in": "6\n"
            }
          ]
        },
        {
          "id": "w8-a3",
          "type": "code",
          "adv": true,
          "title": "乘法口诀表",
          "points": 30,
          "desc": "输出下三角乘法口诀表（共 9 行，无输入）：第 i 行输出 i 个式子，形如 1*1=1、2*1=2 2*2=4……每个式子写成「i*j=i×j 的值」，同一行式子之间用一个空格隔开，行末换行。",
          "snippet": "输出（第 1~3 行）：\n1*1=1\n2*1=2 2*2=4\n3*1=3 3*2=6 3*3=9",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    // 外层控制行 i=1~9，内层 j=1~i\n\n    return 0;\n}",
          "tests": [
            {
              "in": ""
            }
          ]
        }
      ]
    },
    {
      "id": 9,
      "title": "循环嵌套",
      "topic": "二重循环与图形输出",
      "knowledge": [
        "外层循环控制「行」，内层循环控制「每行的内容」",
        "内层循环每轮都要重新从初始值开始",
        "换行 cout << endl; 要放在外层循环体内、内层循环之后",
        "总执行次数 = 外层次数 × 内层次数"
      ],
      "problems": [
        {
          "id": "w9-1",
          "type": "choice",
          "title": "内层执行次数",
          "points": 10,
          "desc": "`for(i=1;i<=3;i++) for(j=1;j<=2;j++)` 中，内层循环体一共执行几次？",
          "options": [
            "6 次",
            "3 次",
            "2 次",
            "5 次"
          ]
        },
        {
          "id": "w9-2",
          "type": "output",
          "title": "读程序：星号三角形",
          "points": 10,
          "desc": "写出程序的运行结果（共 3 行，请分 3 行填写）。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    for (int i = 1; i <= 3; i++) {\n        for (int j = 1; j <= i; j++) cout << \"*\";\n        cout << endl;\n    }\n    return 0;\n}"
        },
        {
          "id": "w9-3",
          "type": "fill",
          "title": "补全内层条件",
          "points": 10,
          "desc": "打印 n 行星号，第 i 行有 i 个，请补全 `___`。",
          "snippet": "for (int i = 1; i <= n; i++) {\n    for (int j = 1; ___; j++) cout << \"*\";\n    cout << endl;\n}"
        },
        {
          "id": "w9-4",
          "type": "code",
          "title": "打印 n 行星号",
          "points": 20,
          "desc": "输入整数 n（1 ≤ n ≤ 20），输出 n 行：第 i 行连续 i 个 `*`，每行末尾换行。",
          "snippet": "输入：3\n输出：\n*\n**\n***",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 外层控制行，内层控制每行几个星号\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3\n"
            },
            {
              "in": "5\n"
            },
            {
              "in": "1\n"
            }
          ]
        },
        {
          "id": "w9-a1",
          "type": "code",
          "adv": true,
          "title": "空心三角形",
          "points": 30,
          "desc": "输入整数 n（2 ≤ n ≤ 15），输出 n 行的空心直角三角形：第 1 行只有 1 个 `*`，最后一行是 n 个 `*`，中间每行只在两端有 `*`。",
          "snippet": "输入：5\n输出：\n*\n**\n* *\n*  *\n*****",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 第 i 行：i==1 或 i==n 时全星号，否则只输出首尾\n\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n"
            },
            {
              "in": "3\n"
            },
            {
              "in": "2\n"
            },
            {
              "in": "8\n"
            }
          ]
        },
        {
          "id": "w9-a2",
          "type": "code",
          "adv": true,
          "title": "菱形",
          "points": 30,
          "desc": "输入整数 n（1 ≤ n ≤ 15），用 `*` 输出一个 2n−1 行的菱形：上半部分 n 行（第 i 行先输出 n−i 个空格，再输出 2i−1 个星号），下半部分 n−1 行镜像对称。",
          "snippet": "输入：3\n输出：\n  *\n ***\n*****\n ***\n  *",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 上半部分 i=1~n，下半部分 i=n-1~1，都是「空格 + 星号 + 换行」\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "5\n"
            }
          ]
        },
        {
          "id": "w9-a3",
          "type": "code",
          "adv": true,
          "title": "数字三角形",
          "points": 30,
          "desc": "输入整数 n（1 ≤ n ≤ 9），输出 n 行数字三角形：第 i 行连续输出 i 个数字 i，行末换行。例如 n=3 输出第一行 1，第二行 22，第三行 333。",
          "snippet": "输入：3\n输出：\n1\n22\n333",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 外层 i=1~n 控制行，内层输出 i 个 i\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3\n"
            },
            {
              "in": "5\n"
            },
            {
              "in": "1\n"
            }
          ]
        }
      ]
    },
    {
      "id": 10,
      "title": "数组基础",
      "topic": "一维数组与下标",
      "knowledge": [
        "int a[10]; 声明 10 个整数，下标是 0~9",
        "下标从 0 开始，a[10] 是越界",
        "可以声明时初始化：int a[3]={1,2,3};",
        "用循环配合下标遍历数组"
      ],
      "problems": [
        {
          "id": "w10-1",
          "type": "choice",
          "title": "合法下标",
          "points": 10,
          "desc": "`int a[10];` 中，合法的下标范围是？",
          "options": [
            "0 ~ 9",
            "1 ~ 10",
            "0 ~ 10",
            "1 ~ 9"
          ]
        },
        {
          "id": "w10-2",
          "type": "judge",
          "title": "数组越界",
          "points": 10,
          "desc": "`int a[5]; a[5] = 1;` 是合法的赋值。"
        },
        {
          "id": "w10-3",
          "type": "output",
          "title": "读程序：数组元素",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int a[4] = {2, 4, 6, 8};\n    cout << a[0] + a[3];\n    return 0;\n}"
        },
        {
          "id": "w10-4",
          "type": "code",
          "title": "找最大值",
          "points": 20,
          "desc": "输入 n（1 ≤ n ≤ 100）和 n 个整数，用数组存下后输出其中的最大值。",
          "snippet": "输入：5\n3 9 2 7 6\n输出：9",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    // 找出最大值并输出\n\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n3 9 2 7 6\n"
            },
            {
              "in": "3\n-1 -5 -3\n"
            },
            {
              "in": "1\n42\n"
            },
            {
              "in": "4\n0 0 0 0\n"
            }
          ]
        },
        {
          "id": "w10-a1",
          "type": "code",
          "adv": true,
          "title": "第二大值",
          "points": 30,
          "desc": "输入 n（2 ≤ n ≤ 100）和 n 个整数，输出其中「严格第二大」的数，即去掉所有最大值之后剩下的最大值。若所有数都相同，输出 `no`。",
          "snippet": "输入：5\n3 9 2 7 6\n输出：7",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    // 先找最大值，再在剩下的数里找最大\n\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n3 9 2 7 6\n"
            },
            {
              "in": "4\n9 9 9 9\n"
            },
            {
              "in": "3\n5 5 2\n"
            },
            {
              "in": "2\n-1 -5\n"
            },
            {
              "in": "6\n1 2 3 4 5 6\n"
            }
          ]
        },
        {
          "id": "w10-a2",
          "type": "code",
          "adv": true,
          "title": "最大值与最小值",
          "points": 30,
          "desc": "输入 n（1 ≤ n ≤ 100）和 n 个整数，用数组存下后输出其中的最大值和最小值，用空格分隔。",
          "snippet": "输入：5\n3 9 2 7 6\n输出：9 2",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    // 一轮循环同时求最大和最小\n\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n3 9 2 7 6\n"
            },
            {
              "in": "3\n-1 -5 -3\n"
            },
            {
              "in": "1\n42\n"
            },
            {
              "in": "4\n0 0 0 0\n"
            }
          ]
        },
        {
          "id": "w10-a3",
          "type": "code",
          "adv": true,
          "title": "高于平均分的人数",
          "points": 30,
          "desc": "输入 n（1 ≤ n ≤ 100）和 n 个整数，输出其中严格大于平均值的人数。例如 1 2 3 4 5 的平均值是 3，大于 3 的有 4、5 两个，输出 2。",
          "snippet": "输入：5\n1 2 3 4 5\n输出：2",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, a[100], s = 0;\n    cin >> n;\n    for (int i = 0; i < n; i++) { cin >> a[i]; s += a[i]; }\n    // 避免小数：a[i] 大于平均值 等价于 a[i]*n > s\n\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n1 2 3 4 5\n"
            },
            {
              "in": "3\n10 10 10\n"
            },
            {
              "in": "4\n1 1 1 100\n"
            },
            {
              "in": "3\n0 0 1\n"
            }
          ]
        }
      ]
    },
    {
      "id": 11,
      "title": "数组应用",
      "topic": "遍历、求和与逆序",
      "knowledge": [
        "遍历套路：for (int i = 0; i < n; i++) ...",
        "倒序遍历：for (int i = n-1; i >= 0; i--)",
        "数组可以在循环中修改元素",
        "输出多个数时，空格可以放在每个数后面"
      ],
      "problems": [
        {
          "id": "w11-1",
          "type": "choice",
          "title": "部分初始化",
          "points": 10,
          "desc": "`int a[5] = {1, 2, 3};` 中 a[4] 的值是？",
          "options": [
            "0",
            "3",
            "随机值",
            "5"
          ]
        },
        {
          "id": "w11-2",
          "type": "output",
          "title": "读程序：修改数组",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int a[5] = {1, 2, 3, 4, 5};\n    for (int i = 0; i < 5; i++) a[i] *= 2;\n    cout << a[2] << \" \" << a[4];\n    return 0;\n}"
        },
        {
          "id": "w11-3",
          "type": "fill",
          "title": "补全遍历条件",
          "points": 10,
          "desc": "求数组前 n 个元素的和，请补全 `___`。",
          "snippet": "int s = 0;\nfor (int i = 0; ___; i++) s += a[i];"
        },
        {
          "id": "w11-4",
          "type": "code",
          "title": "逆序输出",
          "points": 20,
          "desc": "输入 n 和 n 个整数，按相反顺序输出这 n 个数，用空格分隔。",
          "snippet": "输入：5\n1 2 3 4 5\n输出：5 4 3 2 1",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    // 从后往前输出\n\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n1 2 3 4 5\n"
            },
            {
              "in": "3\n-1 0 7\n"
            },
            {
              "in": "1\n8\n"
            },
            {
              "in": "4\n9 8 7 6\n"
            }
          ]
        },
        {
          "id": "w11-a1",
          "type": "code",
          "adv": true,
          "title": "众数",
          "points": 30,
          "desc": "输入 n（1 ≤ n ≤ 100）和 n 个整数（每个数在 1~100 之间），输出出现次数最多的数；如果有多个并列，输出最小的那个。",
          "snippet": "输入：6\n2 3 2 3 1 3\n输出：3",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, cnt[101] = {0};\n    cin >> n;\n    for (int i = 0; i < n; i++) { int x; cin >> x; cnt[x]++; }\n    // 从小到大扫一遍，次数更多的才更新\n\n    return 0;\n}",
          "tests": [
            {
              "in": "6\n2 3 2 3 1 3\n"
            },
            {
              "in": "4\n5 4 5 4\n"
            },
            {
              "in": "1\n7\n"
            },
            {
              "in": "5\n1 2 2 1 1\n"
            },
            {
              "in": "3\n10 10 10\n"
            }
          ]
        },
        {
          "id": "w11-a2",
          "type": "code",
          "adv": true,
          "title": "数组逆序存放",
          "points": 30,
          "desc": "输入 n（1 ≤ n ≤ 100）和 n 个整数，把这 n 个数在数组中真正逆序存放（不是倒着输出），再按顺序输出，空格分隔。例如 1 2 3 4 5 输出 5 4 3 2 1。",
          "snippet": "输入：5\n1 2 3 4 5\n输出：5 4 3 2 1",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    // 交换 a[i] 和 a[n-1-i]，只需处理前一半\n\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n1 2 3 4 5\n"
            },
            {
              "in": "3\n-1 0 7\n"
            },
            {
              "in": "1\n8\n"
            },
            {
              "in": "4\n9 8 7 6\n"
            }
          ]
        },
        {
          "id": "w11-a3",
          "type": "code",
          "adv": true,
          "title": "去重保序",
          "points": 30,
          "desc": "输入 n（1 ≤ n ≤ 100）和 n 个整数（每个数在 1~100 之间），去掉重复出现的数，按第一次出现的顺序输出每个不同的数，空格分隔。例如 1 2 2 3 1 4 输出 1 2 3 4。",
          "snippet": "输入：6\n1 2 2 3 1 4\n输出：1 2 3 4",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, seen[101] = {0};\n    cin >> n;\n    // 每读一个数 x：若 seen[x] 为 0 就输出它，并把 seen[x] 置 1\n\n    return 0;\n}",
          "tests": [
            {
              "in": "6\n1 2 2 3 1 4\n"
            },
            {
              "in": "3\n5 5 5\n"
            },
            {
              "in": "4\n1 2 3 4\n"
            },
            {
              "in": "5\n3 1 3 2 1\n"
            }
          ]
        }
      ]
    },
    {
      "id": 12,
      "title": "字符与 ASCII",
      "topic": "char 类型与字符运算",
      "knowledge": [
        "字符用单引号，char c = 'A';",
        "字符在内存里其实是整数（ASCII 码）",
        "'A'+1 是 'B'，小写字母比大写字母大 32",
        "字符也能做加减和比较"
      ],
      "problems": [
        {
          "id": "w12-1",
          "type": "choice",
          "title": "字符运算",
          "points": 10,
          "desc": "已知 'A' 后面是 'B'，表达式 `'A' + 1` 作为字符输出时是？",
          "options": [
            "B",
            "A1",
            "65",
            "C"
          ]
        },
        {
          "id": "w12-2",
          "type": "judge",
          "title": "字符常量",
          "points": 10,
          "desc": "字符常量要用双引号，例如 \"A\"。"
        },
        {
          "id": "w12-3",
          "type": "output",
          "title": "读程序：大小写转换",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    char c = 'a';\n    c = c - 32;\n    cout << c;\n    return 0;\n}"
        },
        {
          "id": "w12-4",
          "type": "code",
          "title": "大写转小写",
          "points": 20,
          "desc": "输入一个大写字母，输出它对应的小写字母。",
          "snippet": "输入：M\n输出：m",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    char c;\n    cin >> c;\n    // 小写字母的 ASCII 码比大写字母大 32\n\n    return 0;\n}",
          "tests": [
            {
              "in": "A\n"
            },
            {
              "in": "Z\n"
            },
            {
              "in": "M\n"
            },
            {
              "in": "Q\n"
            }
          ]
        },
        {
          "id": "w12-a1",
          "type": "code",
          "adv": true,
          "title": "凯撒加密",
          "points": 30,
          "desc": "输入一个大写字母和一个偏移量 k（0 ≤ k ≤ 25），输出它加密后的大写字母：字母沿 A→B→…→Z 循环后移 k 位，Z 后面回到 A。",
          "snippet": "输入：Z 1\n输出：A",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    char c;\n    int k;\n    cin >> c >> k;\n    // 提示：c - 'A' 是它在字母表中的位置（0~25）\n\n    return 0;\n}",
          "tests": [
            {
              "in": "A 3\n"
            },
            {
              "in": "Z 1\n"
            },
            {
              "in": "X 5\n"
            },
            {
              "in": "M 0\n"
            },
            {
              "in": "Q 25\n"
            }
          ]
        },
        {
          "id": "w12-a2",
          "type": "code",
          "adv": true,
          "title": "字符分类",
          "points": 30,
          "desc": "输入一个字符 c，判断它的类别：大写字母输出 upper，小写字母输出 lower，数字输出 digit，其他输出 other。",
          "snippet": "输入：A\n输出：upper",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    char c;\n    cin >> c;\n    // 用字符的大小比较（ASCII 码）判断范围\n\n    return 0;\n}",
          "tests": [
            {
              "in": "A\n"
            },
            {
              "in": "z\n"
            },
            {
              "in": "5\n"
            },
            {
              "in": "?\n"
            }
          ]
        },
        {
          "id": "w12-a3",
          "type": "code",
          "adv": true,
          "title": "小写批量转大写",
          "points": 30,
          "desc": "输入整数 n（1 ≤ n ≤ 20）和 n 个小写字母（连续输入，用空格或换行隔开都行），把它们全部转成大写字母后依次输出，中间不加空格。例如输入 3 a b c，输出 ABC。",
          "snippet": "输入：3 a b c\n输出：ABC",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    char c;\n    cin >> n;\n    // 循环读入每个字符，减 32 转成大写后直接输出\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3\nabc\n"
            },
            {
              "in": "5\nhello\n"
            },
            {
              "in": "1\nx\n"
            },
            {
              "in": "4\ncode\n"
            }
          ]
        }
      ]
    },
    {
      "id": 13,
      "title": "函数基础",
      "topic": "定义函数与返回值",
      "knowledge": [
        "函数把一段常用逻辑打包：返回类型 名字(参数){ ... return 值; }",
        "main 也是一个函数",
        "调用时写 名字(实参)，返回值可以参与运算或输出",
        "函数让主程序更清晰，也方便重复调用"
      ],
      "problems": [
        {
          "id": "w13-1",
          "type": "choice",
          "title": "返回值类型",
          "points": 10,
          "desc": "`int add(int a, int b)` 中，最前面的 int 表示什么？",
          "options": [
            "函数返回值的类型",
            "第一个参数的类型",
            "参数的个数",
            "函数的编号"
          ]
        },
        {
          "id": "w13-2",
          "type": "output",
          "title": "读程序：函数调用",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint f(int x){ return x * x; }\nint main(){\n    cout << f(3) + f(4);\n    return 0;\n}"
        },
        {
          "id": "w13-3",
          "type": "fill",
          "title": "补全 return",
          "points": 10,
          "desc": "函数返回两数中较大的那个，请补全 `___`（只填关键字）。",
          "snippet": "int max2(int a, int b){\n    if (a > b) ___ a;\n    else return b;\n}"
        },
        {
          "id": "w13-4",
          "type": "code",
          "title": "判断素数",
          "points": 20,
          "desc": "输入整数 n（1 ≤ n ≤ 10000），是素数输出 `yes`，否则输出 `no`。要求写一个函数 `int isPrime(int n)`，是素数返回 1，否则返回 0。",
          "snippet": "输入：7\n输出：yes",
          "starter": "#include <iostream>\nusing namespace std;\nint isPrime(int n){\n    // 是素数返回 1，否则返回 0\n\n}\nint main(){\n    int n;\n    cin >> n;\n    if (isPrime(n) == 1) cout << \"yes\" << endl;\n    else cout << \"no\" << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "7\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "2\n"
            },
            {
              "in": "9\n"
            },
            {
              "in": "17\n"
            },
            {
              "in": "100\n"
            }
          ]
        },
        {
          "id": "w13-a1",
          "type": "code",
          "adv": true,
          "title": "完数判断",
          "points": 30,
          "desc": "输入正整数 n（1 ≤ n ≤ 10000）。完数 = 除自身外所有因数之和等于自身（如 6 = 1+2+3）。是完数输出 `yes`，否则输出 `no`。提示：因数成对出现，只需枚举到 √n。",
          "snippet": "输入：28\n输出：yes",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 因数和从 1 开始（1 是所有数的因数），i 与 n/i 成对累加\n\n    return 0;\n}",
          "tests": [
            {
              "in": "6\n"
            },
            {
              "in": "28\n"
            },
            {
              "in": "496\n"
            },
            {
              "in": "12\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "8128\n"
            }
          ]
        },
        {
          "id": "w13-a2",
          "type": "code",
          "adv": true,
          "title": "最大公约数函数",
          "points": 30,
          "desc": "写一个函数 int gcd(int a, int b)，用辗转相除法返回 a、b 的最大公约数。输入 a、b，输出 gcd(a,b)。",
          "snippet": "输入：12 8\n输出：4",
          "starter": "#include <iostream>\nusing namespace std;\nint gcd(int a, int b){\n    // 辗转相除，返回最大公约数\n\n}\nint main(){\n    int a, b;\n    cin >> a >> b;\n    cout << gcd(a, b) << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "12 8\n"
            },
            {
              "in": "100 25\n"
            },
            {
              "in": "7 3\n"
            },
            {
              "in": "18 18\n"
            }
          ]
        },
        {
          "id": "w13-a3",
          "type": "code",
          "adv": true,
          "title": "各位数字之和函数",
          "points": 30,
          "desc": "写一个函数 int sumDigits(int n)，返回正整数 n 各位数字之和。输入 n，输出 sumDigits(n)。例如 n=1234 输出 10。",
          "snippet": "输入：1234\n输出：10",
          "starter": "#include <iostream>\nusing namespace std;\nint sumDigits(int n){\n    // 用取个位 + 去个位累加\n\n}\nint main(){\n    int n;\n    cin >> n;\n    cout << sumDigits(n) << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "1234\n"
            },
            {
              "in": "9\n"
            },
            {
              "in": "1000\n"
            },
            {
              "in": "987\n"
            }
          ]
        }
      ]
    },
    {
      "id": 14,
      "title": "递归初步",
      "topic": "函数调用自己",
      "knowledge": [
        "递归 = 函数内部调用自己",
        "必须有递归出口（终止条件），否则无限递归",
        "把大问题变成「规模更小的同类问题」",
        "阶乘：n! = n × (n-1)!，且 1! = 1"
      ],
      "problems": [
        {
          "id": "w14-1",
          "type": "choice",
          "title": "递归的必要条件",
          "points": 10,
          "desc": "一个正确的递归函数，最必须要有的是？",
          "options": [
            "递归终止条件",
            "数组",
            "while 循环",
            "全局变量"
          ]
        },
        {
          "id": "w14-2",
          "type": "output",
          "title": "读程序：递归阶乘",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint f(int n){ if (n <= 1) return 1; return n * f(n - 1); }\nint main(){\n    cout << f(4);\n    return 0;\n}"
        },
        {
          "id": "w14-3",
          "type": "fill",
          "title": "补全递归式",
          "points": 10,
          "desc": "补全阶乘函数的递归部分 `___`。",
          "snippet": "int f(int n){\n    if (n <= 1) return 1;\n    return ___;\n}"
        },
        {
          "id": "w14-4",
          "type": "code",
          "title": "递归求阶乘",
          "points": 20,
          "desc": "输入整数 n（0 ≤ n ≤ 10），用递归函数输出 n!。规定 0! = 1。",
          "snippet": "输入：5\n输出：120",
          "starter": "#include <iostream>\nusing namespace std;\nint fact(int n){\n    // 写递归：注意 0! = 1\n\n}\nint main(){\n    int n;\n    cin >> n;\n    cout << fact(n) << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n"
            },
            {
              "in": "0\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "6\n"
            },
            {
              "in": "10\n"
            }
          ]
        },
        {
          "id": "w14-a1",
          "type": "code",
          "adv": true,
          "title": "递归斐波那契",
          "points": 30,
          "desc": "斐波那契数列 F1 = F2 = 1，Fn = F(n−1) + F(n−2)。输入 n（1 ≤ n ≤ 15），必须写递归函数 `int fib(int n)` 求 Fn 并输出。",
          "snippet": "输入：10\n输出：55",
          "starter": "#include <iostream>\nusing namespace std;\nint fib(int n){\n    // 递归出口 + 递归式\n\n}\nint main(){\n    int n;\n    cin >> n;\n    cout << fib(n) << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "1\n"
            },
            {
              "in": "2\n"
            },
            {
              "in": "6\n"
            },
            {
              "in": "10\n"
            },
            {
              "in": "15\n"
            }
          ]
        },
        {
          "id": "w14-a2",
          "type": "code",
          "adv": true,
          "title": "递归求和",
          "points": 30,
          "desc": "写递归函数 int sum(int n)，返回 1+2+…+n。输入 n（1 ≤ n ≤ 100），输出 sum(n)。规定 sum(1)=1。",
          "snippet": "输入：5\n输出：15",
          "starter": "#include <iostream>\nusing namespace std;\nint sum(int n){\n    // 递归出口 n==1 返回 1；否则返回 n + sum(n-1)\n\n}\nint main(){\n    int n;\n    cin >> n;\n    cout << sum(n) << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "10\n"
            },
            {
              "in": "100\n"
            }
          ]
        },
        {
          "id": "w14-a3",
          "type": "code",
          "adv": true,
          "title": "递归逆序输出",
          "points": 30,
          "desc": "写递归函数 void rev(int n)，按从个位到高位的顺序输出 n 的每一位（逆序），中间不加空格。输入正整数 n，调用 rev(n) 后换行。例如 1234 输出 4321。",
          "snippet": "输入：1234\n输出：4321",
          "starter": "#include <iostream>\nusing namespace std;\nvoid rev(int n){\n    // 出口：n 是一位数时直接输出\n    // 否则先输出个位 n%10，再递归 rev(n/10)\n\n}\nint main(){\n    int n;\n    cin >> n;\n    rev(n);\n    cout << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "1234\n"
            },
            {
              "in": "7\n"
            },
            {
              "in": "1000\n"
            },
            {
              "in": "987\n"
            }
          ]
        }
      ]
    },
    {
      "id": 15,
      "title": "枚举与综合",
      "topic": "用循环逐一尝试",
      "knowledge": [
        "枚举：把所有可能的情况一个一个试过去",
        "配合 if 判断哪些符合要求",
        "数位分离 + 枚举可以统计含某个数字的数",
        "鸡兔同笼：枚举鸡的只数，兔子 = 总头数 − 鸡"
      ],
      "problems": [
        {
          "id": "w15-1",
          "type": "choice",
          "title": "枚举思想",
          "points": 10,
          "desc": "「枚举法」的核心是？",
          "options": [
            "把所有可能的情况逐一列举并检验",
            "直接猜一个答案",
            "必须用递归",
            "只能处理数组"
          ]
        },
        {
          "id": "w15-2",
          "type": "output",
          "title": "读程序：计数",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int cnt = 0;\n    for (int i = 1; i <= 20; i++) if (i % 7 == 0) cnt++;\n    cout << cnt;\n    return 0;\n}"
        },
        {
          "id": "w15-3",
          "type": "code",
          "title": "含数字 7 的数",
          "points": 20,
          "desc": "输入整数 n（1 ≤ n ≤ 1000），统计 1~n 中「十进制表示里含有数字 7」的整数个数。",
          "snippet": "输入：20\n输出：2   （7 和 17）",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, cnt = 0;\n    cin >> n;\n    // 提示：写一个函数，用 while 拆开每一位判断有没有 7\n\n    cout << cnt << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "20\n"
            },
            {
              "in": "7\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "77\n"
            },
            {
              "in": "100\n"
            }
          ]
        },
        {
          "id": "w15-4",
          "type": "code",
          "title": "鸡兔同笼",
          "points": 20,
          "desc": "输入总头数 h 和总脚数 f，输出鸡的只数和兔的只数（空格分隔）。若无解输出 `no`。鸡 2 只脚，兔 4 只脚。",
          "snippet": "输入：35 94\n输出：23 12",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int h, f;\n    cin >> h >> f;\n    // 枚举鸡的只数 c，兔子就是 h-c\n\n    return 0;\n}",
          "tests": [
            {
              "in": "35 94\n"
            },
            {
              "in": "10 30\n"
            },
            {
              "in": "10 20\n"
            },
            {
              "in": "5 14\n"
            },
            {
              "in": "3 20\n"
            }
          ]
        },
        {
          "id": "w15-a1",
          "type": "code",
          "adv": true,
          "title": "百钱买百鸡",
          "points": 30,
          "desc": "公鸡 5 元一只，母鸡 3 元一只，小鸡 1 元三只。输入钱数 n（要求恰好也买 n 只鸡），输出第一个满足条件的解：公鸡数、母鸡数、小鸡数（空格分隔，小鸡数必须是 3 的倍数）；无解输出 `no`。",
          "snippet": "输入：100\n输出：0 25 75",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 枚举公鸡和母鸡的只数，小鸡数 = n − 公鸡 − 母鸡\n\n    return 0;\n}",
          "tests": [
            {
              "in": "100\n"
            },
            {
              "in": "30\n"
            },
            {
              "in": "13\n"
            },
            {
              "in": "200\n"
            }
          ]
        },
        {
          "id": "w15-a2",
          "type": "code",
          "adv": true,
          "title": "完全平方数",
          "points": 30,
          "desc": "输入整数 n（1 ≤ n ≤ 10000），从小到大输出 1~n 中所有的完全平方数（能写成某个整数平方的数），用空格分隔。例如 n=20 输出 1 4 9 16。",
          "snippet": "输入：20\n输出：1 4 9 16",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 枚举 i，输出 i*i（i*i<=n 时）\n\n    return 0;\n}",
          "tests": [
            {
              "in": "20\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "100\n"
            },
            {
              "in": "3\n"
            }
          ]
        },
        {
          "id": "w15-a3",
          "type": "code",
          "adv": true,
          "title": "回文数计数",
          "points": 30,
          "desc": "输入整数 n（1 ≤ n ≤ 300），统计 1~n 中回文数的个数。回文数指倒过来读和原来相同的数（如 7、22、121）。",
          "snippet": "输入：10\n输出：9   （1~9 都是回文数）",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 枚举 1~n，每个数用 while 倒过来再比较\n\n    return 0;\n}",
          "tests": [
            {
              "in": "10\n"
            },
            {
              "in": "100\n"
            },
            {
              "in": "5\n"
            },
            {
              "in": "300\n"
            }
          ]
        }
      ]
    },
    {
      "id": 16,
      "title": "期末测评",
      "topic": "第 1–15 周综合",
      "exam": true,
      "knowledge": [
        "变量、表达式、分支、循环、数组、函数、递归",
        "先读懂题意再动手，注意输出格式（大小写、空格、换行）",
        "边界值要专门验算：0、1、n 本身、无解的情况"
      ],
      "problems": [
        {
          "id": "w16-1",
          "type": "choice",
          "title": "循环结构",
          "points": 10,
          "desc": "关于 for 循环，说法正确的是？",
          "options": [
            "for 的三个部分用分号隔开",
            "for 循环一定会至少执行一次",
            "for 里不能有 if",
            "循环变量必须是 double"
          ]
        },
        {
          "id": "w16-2",
          "type": "judge",
          "title": "数组下标",
          "points": 10,
          "desc": "C++ 中一维数组的下标从 0 开始。"
        },
        {
          "id": "w16-3",
          "type": "choice",
          "title": "函数返回值",
          "points": 10,
          "desc": "执行到 `return` 语句时，函数会怎样？",
          "options": [
            "立即结束并把值返回给调用处",
            "继续往下执行",
            "重新从函数开头执行",
            "结束整个程序"
          ]
        },
        {
          "id": "w16-4",
          "type": "output",
          "title": "读程序：综合",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint g(int x){ return x % 2 == 0 ? x / 2 : x * 3 + 1; }\nint main(){\n    int n = 5, cnt = 0;\n    while (n != 1) { n = g(n); cnt++; }\n    cout << cnt;\n    return 0;\n}"
        },
        {
          "id": "w16-5",
          "type": "fill",
          "title": "补全累加",
          "points": 10,
          "desc": "求 1~n 中所有奇数的和，请补全 `___`（只填条件）。",
          "snippet": "int s = 0;\nfor (int i = 1; i <= n; i++) {\n    if (___) s += i;\n}"
        },
        {
          "id": "w16-6",
          "type": "code",
          "title": "求平均分",
          "points": 20,
          "desc": "输入 n（1 ≤ n ≤ 100）和 n 个整数，输出它们的平均数，保留 2 位小数。提示：用 `cout << fixed << setprecision(2) << ...;` 并 `#include <iomanip>`。",
          "snippet": "输入：3\n1 2 3\n输出：2.00",
          "starter": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main(){\n    int n, s = 0;\n    cin >> n;\n    for (int i = 0; i < n; i++) { int x; cin >> x; s += x; }\n    // 注意：s 是 int，要先变成小数再除\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3\n1 2 3\n"
            },
            {
              "in": "4\n1 2 3 4\n"
            },
            {
              "in": "2\n5 6\n"
            },
            {
              "in": "3\n1 2 4\n"
            }
          ]
        },
        {
          "id": "w16-7",
          "type": "code",
          "title": "斐波那契数列",
          "points": 20,
          "desc": "斐波那契数列 F1=1, F2=1, Fn=F(n-1)+F(n-2)。输入 n（1 ≤ n ≤ 30），输出 Fn。",
          "snippet": "输入：6\n输出：8",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 用循环从第 3 项推到第 n 项\n\n    return 0;\n}",
          "tests": [
            {
              "in": "1\n"
            },
            {
              "in": "2\n"
            },
            {
              "in": "6\n"
            },
            {
              "in": "10\n"
            },
            {
              "in": "20\n"
            }
          ]
        },
        {
          "id": "w16-8",
          "type": "code",
          "title": "统计素数个数",
          "points": 20,
          "desc": "输入整数 n（1 ≤ n ≤ 1000），输出 1~n 中素数的个数。素数指大于 1 且只有 1 和自身两个因数的整数。",
          "snippet": "输入：10\n输出：4   （2, 3, 5, 7）",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, cnt = 0;\n    cin >> n;\n    // 枚举 2~n，逐个判断是不是素数\n\n    cout << cnt << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "10\n"
            },
            {
              "in": "2\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "20\n"
            },
            {
              "in": "100\n"
            }
          ]
        },
        {
          "id": "w16-a1",
          "type": "code",
          "adv": true,
          "title": "成绩统计",
          "points": 30,
          "desc": "输入 n（1 ≤ n ≤ 100）和 n 个整数成绩（0~100），输出最高分、最低分、平均分（保留 2 位小数），空格分隔。",
          "snippet": "输入：3\n80 90 100\n输出：100 80 90.00",
          "starter": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main(){\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    // 一轮循环同时求最大、最小、总和\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3\n80 90 100\n"
            },
            {
              "in": "4\n1 2 3 4\n"
            },
            {
              "in": "1\n60\n"
            },
            {
              "in": "5\n0 100 50 75 25\n"
            }
          ]
        },
        {
          "id": "w16-a2",
          "type": "code",
          "adv": true,
          "title": "成绩分段统计",
          "points": 30,
          "desc": "输入 n（1 ≤ n ≤ 100）和 n 个整数成绩（0~100），依次输出优秀（≥90）、良好（80~89）、及格（60~79）、不及格（<60）的人数，用空格分隔。",
          "snippet": "输入：5\n95 85 75 60 50\n输出：1 1 2 1",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 四个计数器，从高到低判断归入哪一段\n\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n95 85 75 60 50\n"
            },
            {
              "in": "3\n100 100 100\n"
            },
            {
              "in": "4\n0 59 60 80\n"
            },
            {
              "in": "1\n90\n"
            }
          ]
        },
        {
          "id": "w16-a3",
          "type": "code",
          "adv": true,
          "title": "选择排序",
          "points": 30,
          "desc": "输入 n（1 ≤ n ≤ 50）和 n 个整数，用选择排序把它们从小到大排列后输出，空格分隔。选择排序：每轮在未排序部分找最小值，与当前位置交换。",
          "snippet": "输入：5\n5 3 4 1 2\n输出：1 2 3 4 5",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, a[50];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    // 每轮找 i 之后的最小值下标 k，交换 a[i] 和 a[k]\n\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n5 3 4 1 2\n"
            },
            {
              "in": "3\n3 2 1\n"
            },
            {
              "in": "4\n1 1 1 1\n"
            },
            {
              "in": "5\n-1 5 0 -3 2\n"
            }
          ]
        }
      ]
    }
  ]
};
