/* 进阶题扩展包：在 bank.source.js 原有 a1 之后追加，按 a2/a3/a4 链式解锁（前一道满分才开下一道）。
 * 全部紧扣本课知识点，只用引擎支持的范围（cout/cin、int/double/long long、if、for/while、取模、数组）。
 * 注意：引擎的 BigInt 内核不支持「整数转字符输出」（char c=65; cout<<c; 会报错），故图形题全用 cout 排版。 */

module.exports = {
  1: [ // 第1课：只有 cout 输出，还没学变量 / if / 循环 —— 用排版与转义拉开难度
    {
      id: 'c1-a2', type: 'code', adv: true, title: '星号三角（进阶）', points: 30,
      desc: '只用 cout 输出下面这个 4 行的星号三角形，每行末尾换行。不要读入任何数据。',
      snippet: '*\n**\n***\n****',
      starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 四行，星号个数逐行加一\n\n    return 0;\n}',
      tests: [{ in: '' }],
      solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "*" << endl;\n    cout << "**" << endl;\n    cout << "***" << endl;\n    cout << "****" << endl;\n    return 0;\n}',
      analysis: '还没学循环，所以老实写四行 cout：每行输出对应数量的星号再 endl 换行。星号数逐行 1、2、3、4。'
    },
    {
      id: 'c1-a3', type: 'code', adv: true, title: '倒立的三角', points: 30,
      desc: '只用 cout 输出下面这个 4 行倒三角，每行末尾换行。',
      snippet: '****\n***\n**\n*',
      starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 四行，星号个数逐行减一\n\n    return 0;\n}',
      tests: [{ in: '' }],
      solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "****" << endl;\n    cout << "***" << endl;\n    cout << "**" << endl;\n    cout << "*" << endl;\n    return 0;\n}',
      analysis: '和上一题反过来：第一行 4 个星号，之后每行少一个。注意每行行首不要多打空格。'
    },
    {
      id: 'c1-a4', type: 'code', adv: true, title: '菱形（对齐是关键）', points: 30,
      desc: '只用 cout 输出下面这个 5 行菱形，注意前导空格——它们也是输出的一部分，一个都不能少。',
      snippet: '  *\n ***\n*****\n ***\n  *',
      starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 五行：前两行空格递减，后两行空格递增\n\n    return 0;\n}',
      tests: [{ in: '' }],
      solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "  *" << endl;\n    cout << " ***" << endl;\n    cout << "*****" << endl;\n    cout << " ***" << endl;\n    cout << "  *" << endl;\n    return 0;\n}',
      analysis: '初赛读程序常考「输出长得一模一样」。前导空格必须写进字符串里：2 空格+1 星、1 空格+3 星、5 星，再对称回来。'
    },
    {
      id: 'c1-a5', type: 'code', adv: true, title: '输出带引号的句子', points: 30,
      desc: '只用 cout 输出这一行文字（引号是半角英文双引号，必须原样输出）：He said "Hi"',
      snippet: 'He said "Hi"',
      starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    // 字符串里的双引号要用转义序列\n\n    return 0;\n}',
      tests: [{ in: '' }],
      solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    cout << "He said \\"Hi\\"" << endl;\n    return 0;\n}',
      analysis: '引号是 C++ 字符串的分界符，要在字符串内部输出引号，得写成转义字符 \\" ——这是初赛「字符串字面量」的高频考点。'
    }
  ],
  2: [ // 第2课：变量 + cin/cout + 运算 + long long
    {
      id: 'c2-a2', type: 'code', adv: true, title: '找零钱', points: 30,
      desc: '小明付了 p 元，商品价格 n 元，输出应找回多少钱。输入两个数 p 和 n（p ≥ n）。',
      snippet: '输入：100 37\n输出：63',
      starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int p, n;\n    cin >> p >> n;\n    // 找零 = 付款 - 价格\n\n    return 0;\n}',
      tests: [{ in: '100 37\n' }, { in: '50 50\n' }, { in: '20 5\n' }],
      solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int p, n;\n    cin >> p >> n;\n    cout << p - n << endl;\n    return 0;\n}',
      analysis: '声明 p、n 两个 int，cin 连读，输出 p-n。A+B 的套路换了个运算符号而已。'
    },
    {
      id: 'c2-a3', type: 'code', adv: true, title: '三科平均分', points: 30,
      desc: '输入语文、数学、英语三科成绩（整数），输出它们的平均分（只取整数部分，丢弃余数）。',
      snippet: '输入：90 80 100\n输出：90',
      starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b, c;\n    cin >> a >> b >> c;\n    // 先求和再除以 3；int 相除会丢掉小数\n\n    return 0;\n}',
      tests: [{ in: '90 80 100\n' }, { in: '89 78 92\n' }, { in: '100 100 99\n' }],
      solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b, c;\n    cin >> a >> b >> c;\n    cout << (a + b + c) / 3 << endl;\n    return 0;\n}',
      analysis: '注意括号：要先算总和再除以 3。int / int 的结果是整数，自动丢掉小数部分（不是四舍五入）。'
    },
    {
      id: 'c2-a4', type: 'code', adv: true, title: '分钟数是几', points: 30,
      desc: '输入小时 h 和分钟 m，输出一共是多少分钟。',
      snippet: '输入：2 30\n输出：150',
      starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int h, m;\n    cin >> h >> m;\n    // 1 小时 = 60 分钟\n\n    return 0;\n}',
      tests: [{ in: '2 30\n' }, { in: '0 45\n' }, { in: '10 0\n' }],
      solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int h, m;\n    cin >> h >> m;\n    cout << h * 60 + m << endl;\n    return 0;\n}',
      analysis: '单位换算：小时数乘 60 加上零散分钟。先把关系写成式子 h*60+m，再翻译成 C++ 表达式。'
    },
    {
      id: 'c2-a5', type: 'code', adv: true, title: '奇数还是偶数', points: 30,
      desc: '输入一个整数 n。如果 n 是偶数输出 even，是奇数输出 odd。提示：用 n % 2 判断余数。',
      snippet: '输入：7\n输出：odd',
      starter: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // n % 2 == 0 表示偶数；用 if 分支输出\n\n    return 0;\n}',
      tests: [{ in: '7\n' }, { in: '8\n' }, { in: '0\n' }, { in: '-3\n' }],
      solution: '#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    if (n % 2 == 0) cout << "even" << endl;\n    else cout << "odd" << endl;\n    return 0;\n}',
      analysis: '% 是取余数：偶数除以 2 余 0。这是你第一次用 if 做判断——if (条件) 语句; else 语句;。负数也适用（-3 % 2 = -1，不等于 0，所以是奇数）。'
    }
  ]
};
