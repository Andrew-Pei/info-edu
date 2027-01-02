# 教师参考答案

共 3 周 / 52 题 / 670 分。

## 第 1 周 走进信息竞赛

### c1-1 程序的入口（choice，10 分）

答案：D. 从 main 函数开始，main 写在哪个位置都可以

讲评：C++ 程序总是从 main 函数开始执行。main 写在其他函数前面或后面都可以，cout 只是普通语句，程序不会从那里开始。

### c1-2 晋级路线（choice，10 分）

答案：B. CSP-J → CSP-S → 省选 → NOI

讲评：先参加 CSP-J（入门级），再参加 CSP-S（提高级），之后是省选，进入省队后参加 NOI 全国赛。最后的国家队再参加 IOI 国际赛。

### c1-3 初赛和复赛（judge，10 分）

答案：正确

讲评：初赛（第一轮）考选择题和读程序，不用上机；复赛（第二轮）要上机写程序并提交，由评测机测试。

### c1-4 多写提示语会怎样（judge，10 分）

答案：错误

讲评：评测机会把你的输出和标准答案逐字比对。多出的“答案是：”会导致答案错误，所以程序只能输出题目要求的答案。

### c1-5 读程序：endl 的位置（output，10 分）

答案：`Hello OI / Hello / OI / Hello OI`

讲评：endl 表示换行，写在哪里就在哪里结束当前行。第一条语句输出 Hello OI；第二条语句中途用 endl 把 Hello 和 OI 分成了两行；最后两条语句都没有再换行，Hello 后面有个空格，所以最后一行是 Hello OI。

### c1-6 读程序：数字和字符串（output，10 分）

答案：`33 / 15 / 6`

讲评：双引号里的 "3" 是字符串，原样输出；没加引号的 1 + 2、2 + 3、10 - 4 是算式，会先算出结果再输出。第一行得到 3 和 "3" 拼成的 33，第二行得到 1 和 5 拼成的 15，第三行输出 6。

### c1-7 输出问候语（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    cout << "Hello, OI!" << endl;
    return 0;
}
```

讲评：一条 cout 就够了。注意 Hello 后面的逗号、逗号后的空格、末尾的感叹号，全部要用英文半角。

### c1-8 打印星号塔（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    cout << "*" << endl;
    cout << "**" << endl;
    cout << "***" << endl;
    return 0;
}
```

讲评：每行一条 cout，末尾加 endl 换行。先照着框架写，再把三行输出放进 main 里面。

### c1-a1 空心方框（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    cout << "****" << endl;
    cout << "*  *" << endl;
    cout << "*  *" << endl;
    cout << "****" << endl;
    return 0;
}
```

讲评：中间两行是「星号 + 两个空格 + 星号」，长度也是 4。空格也是输出的一部分，少打或多打都会判错。

### c1-a2 等腰三角形（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    cout << "   *" << endl;
    cout << "  ***" << endl;
    cout << " *****" << endl;
    cout << "*******" << endl;
    return 0;
}
```

讲评：第 1 行先打 3 个空格再打 1 个星号；第 2 行 2 个空格、3 个星号；第 3 行 1 个空格、5 个星号；第 4 行 0 个空格、7 个星号。每行一共 7 个字符，这样才居中对齐。

### c1-a3 文字卡片边框（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    cout << "+--------------+" << endl;
    cout << "|  Hello, OI!  |" << endl;
    cout << "|  CSP-J 2026  |" << endl;
    cout << "+--------------+" << endl;
    return 0;
}
```

讲评：先数清字符：加号之间是 14 个减号；中间两行两条竖线之间各是 14 个字符，文字左右各留 2 个空格。逐行对照样例检查，竖线也要对齐。

### c1-a4 菱形（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    cout << "  *" << endl;
    cout << " ***" << endl;
    cout << "*****" << endl;
    cout << " ***" << endl;
    cout << "  *" << endl;
    return 0;
}
```

讲评：前 3 行空格依次是 2、1、0 个，星号依次是 1、3、5 个；后 2 行与第 2、1 行对称。空格要写进字符串里面，例如两个空格加一个星号写成 "  *"。

### c1-a5 沙漏（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    cout << "*****" << endl;
    cout << " ***" << endl;
    cout << "  *" << endl;
    cout << " ***" << endl;
    cout << "*****" << endl;
    return 0;
}
```

讲评：先看每一行前面有几个空格、后面有几个星号：第 1 行 0 个空格 5 个星号，第 2 行 1 个空格 3 个星号，第 3 行 2 个空格 1 个星号，第 4、5 行再对称回去。空格要写在字符串里，例如 " ***" 前面有一个空格。

## 第 2 周 变量与输入输出

### c2-1 刚声明的变量（choice，5 分）

答案：C. 已经为 a 留好了空间，但里面还没有存值，使用前要先赋值

讲评：int a; 只是向电脑申请了一块存整数的空间并起名 a，不会自动放一个值进去。使用变量参与计算前必须先赋值；如果想一开始就是 0，要写成 int a = 0;。

### c2-2 读入一个数（choice，5 分）

答案：A. cin >> a;

讲评：cin 是输入，箭头朝变量（>>）；cout 是输出，箭头朝屏幕（<<）。cin 后面写变量名 a，不能加引号。

### c2-3 一次读两个数（judge，5 分）

答案：错误

讲评：cin 会自动跳过空格和换行。写成 3 5，或者把 3 和 5 分两行写，都能正确读进 a 和 b。

### c2-4 用自己更新自己（judge，5 分）

答案：正确

讲评：先算右边：a + 2 = 7；再把 7 存回左边的 a。所以 a 从 5 变成了 7。

### c2-5 读程序：交换变量（output，5 分）

答案：`5 3 3`

讲评：t 先存下 a 原来的值 3；a 变成 b 的值 5；b 再拿到 t 里的 3。交换完成后 a=5、b=3，而 t 里仍然是 3，所以输出 5 3 3。

### c2-6 读程序：一步步算（output，5 分）

答案：`19 7`

讲评：a 先变成 4×3=12；b = 12-5=7；最后 a = 7+12=19。每一步都用变量当时的值来算，所以结果是 19 7。

### c2-7 A + B 问题（code，10 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int a, b;
    cin >> a >> b;
    cout << a + b << endl;
    return 0;
}
```

讲评：先 cin 读入两个数，再输出表达式 a+b。只输出结果本身，不要写“和是”之类的提示语。

### c2-8 长方形的周长和面积（code，10 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int a, b;
    cin >> a >> b;
    cout << (a + b) * 2 << endl;
    cout << a * b << endl;
    return 0;
}
```

讲评：周长 =(a+b)*2，括号不能省，少了括号会先算 b*2；面积 = a*b。两行各用一条 cout 加 endl。

### c2-9 买文具（code，10 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int n, m;
    cin >> n >> m;
    int total = 4 * n + 3 * m;
    cout << total << endl;
    cout << 50 - total << endl;
    return 0;
}
```

讲评：先用一个变量存总价 total = 4*n + 3*m，再输出 total 和 50 - total。分两步写，比把长算式塞进一条 cout 更不容易错。

### c2-10 一共多少分钟（code，10 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int h, m;
    cin >> h >> m;
    cout << h * 60 + m << endl;
    return 0;
}
```

讲评：先把小时换成分钟：h × 60，再加上现有的 m 分钟。写表达式时不用加括号，乘法本来就会先算。

### c2-11 找错：输入输出方向（code，10 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int a, b;
    cin >> a >> b;
    cout << a + b << endl;
    return 0;
}
```

讲评：cin 用 >> 把数据读进变量，cout 用 << 把结果送出去，两个方向正好相反；endl 后面的分号也不能漏。改对后程序应该输出 3 和 5 的和 8。

### c2-12 大数读出来（long long）（code，10 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    long long n;
    cin >> n;
    cout << n << endl;
    return 0;
}
```

讲评：int 大约只能存到 ±21 亿；更长的整数要用 long long，范围约 ±9.2×10¹⁸。用 cin、cout 读写 long long 和 int 的写法完全一样，只把类型换成 long long。

### c2-13 大数相乘（code，10 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    long long a, b;
    cin >> a >> b;
    cout << a * b << endl;
    return 0;
}
```

讲评：10⁹ × 10⁹ = 10¹⁸，远超 int 的 21 亿，必须用 long long。乘号两边的变量都要是 long long：如果 a、b 还是 int，右边会先按 int 算错，再把错的结果存进 long long，这就是常说的“爆 int”。CSP-J 2022 复赛第一题《乘方》就考了这个知识点。

### c2-a1 鸡兔同笼（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int h, f;
    cin >> h >> f;
    int rabbit = (f - 2 * h) / 2;
    int chicken = h - rabbit;
    cout << rabbit << " " << chicken << endl;
    return 0;
}
```

讲评：假设全是鸡，就只应该有 2h 只脚。实际多出的 f-2h 只脚，都是因为每只兔子比鸡多 2 只脚，所以兔 = (f-2h)÷2，鸡 = h-兔。注意输出顺序是先兔后鸡。

### c2-a2 和差问题（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int s, d;
    cin >> s >> d;
    int big = (s + d) / 2;
    int small = (s - d) / 2;
    cout << big << " " << small << endl;
    return 0;
}
```

讲评：画线段图就能看出来：大数比小数多 d，如果把和再加上 d，正好是两个大数，所以大数 =(s+d)÷2，小数 =(s-d)÷2。题目保证能整除。

### c2-a3 三位数的数字和（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int n;
    cin >> n;
    int b = n / 100;
    int s = n / 10 % 10;
    int g = n % 10;
    cout << b + s + g << endl;
    return 0;
}
```

讲评：个位 = n % 10；十位 = n / 10 % 10，也就是先去掉个位，再取最后一位；百位 = n / 100。三个数字加起来输出即可。

### c2-a4 秒数换算（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int s;
    cin >> s;
    int h = s / 3600;
    int m = s % 3600 / 60;
    int sec = s % 60;
    cout << h << " " << m << " " << sec << endl;
    return 0;
}
```

讲评：先用 s / 3600 得到小时数 h；剩下的秒是 s % 3600，再除以 60 得到分钟数 m；最后 s % 60 就是秒数。也可以先算 m 再算 h，结果一样。

### c2-a5 年龄问题（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int a, b;
    cin >> a >> b;
    cout << b - 2 * a << endl;
    return 0;
}
```

讲评：设 x 年后满足条件，那么 b + x = 2 × (a + x)，展开得 b + x = 2a + 2x，所以 x = b - 2a。把式子算出来直接输出即可。

## 第 4 周 数学思维与分支判断

### c4-1 猜数最少几次（choice，10 分）

答案：B. 7 次

讲评：每问一次就把范围砍掉一半：100 → 50 → 25 → 13 → 7 → 4 → 2 → 1，一共 7 次。也可以看 2 的幂：2⁶ = 64 < 100，2⁷ = 128 ≥ 100，所以 7 次就够。

### c4-2 21 颗宝石的第一步（choice，10 分）

答案：A. 1 颗

讲评：21 = 4 × 5 + 1。先手先拿 1 颗，之后对方拿 x 颗，你就拿 4 - x 颗，每一轮两人合计正好拿走 4 颗，最后第 21 颗一定落在你手上。先手第一步要拿的颗数就是 21 % 4 = 1。

### c4-3 切掉两格还能铺满吗（choice，10 分）

答案：B. 不能，切掉的两个角同色，剩下的黑白格数不相等

讲评：相邻的两格一定一黑一白，所以一块骨牌永远盖住一黑一白。8×8 棋盘原来黑白各 32 格；左上角和右下角在棋盘上是同一种颜色，切掉后剩白 30 黑 32（或反过来），配不成 31 对，所以一定铺不满。这就是“染色”找不变量的思路。

### c4-4 n 天后的星期几（judge，10 分）

答案：正确

讲评：一星期 7 天一个循环。先把星期编号减 1 变成从 0 开始，加上 n 天，对 7 取余，再加 1 还原成 1~7。n = 0 时算出 (3-1+0) % 7 + 1 = 3，还是星期三，说明式子对得上。

### c4-5 = 和 ==（judge，10 分）

答案：错误

讲评：= 是赋值（把右边的值存到左边），== 才是比较相等。写成 n % 4 = 0，编译时就会报错，程序根本跑不起来。判断“是不是”一律用 ==。

### c4-6 读程序：取余与分支（output，10 分）

答案：`1 2 / 不能整除`

讲评：7 % 3 = 1（余数），7 / 3 = 2（两个整数相除只留整数部分）。条件 1 == 0 不成立，所以走 else，输出“不能整除”。

### c4-7 填空：4 的倍数（fill，10 分）

答案：`n%4==0` 或 `n % 4 == 0`

讲评：n 是 4 的倍数，就是 n 除以 4 的余数为 0，写成 n % 4 == 0。注意比较相等用 ==，别写成 =。

### c4-8 填空：这一格是什么颜色（fill，10 分）

答案：`(i+j)%2==0` 或 `0==(i+j)%2`

讲评：白格的行号与列号之和是偶数：(1,1) 得 2，(1,2) 得 3 是黑格。所以条件是 (i + j) % 2 == 0。括号不能丢，写成 i + j % 2 == 0 就先算 j % 2 了。

### c4-9 先手取几颗（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int n;
    cin >> n;
    cout << n % 4 << endl;
    return 0;
}
```

讲评：每次两人合计能凑成 4 颗，所以 4 的倍数是“谁轮到谁倒霉”的位置。n % 4 不为 0 时，先手先取 n % 4 颗，把 4 的倍数留给对手；n % 4 == 0 时怎么拿都被对手凑成 4，先手必败，输出 0。

### c4-10 抢 30 的第一步（code，10 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int n, k;
    cin >> n >> k;
    int r = n % (k + 1);
    if (r == 0) {
        cout << 0 << endl;
    } else {
        cout << r << endl;
    }
    return 0;
}
```

讲评：一回合里两人合计最多报 k+1 个数，所以只要每一步都把总数凑成 k+1 的倍数，对手就永远踩不到“危险位置”。先手第一步报 n % (k+1) 个，后面每次都补到 k+1；余数是 0 说明先手必败。

### c4-11 两个桶量水（code，10 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int a, b, c;
    cin >> a >> b >> c;
    int g = a, t = b;
    while (t != 0) {
        int r = g % t;
        g = t;
        t = r;
    }
    int big = a;
    if (b > big) {
        big = b;
    }
    if (c > 0 && c <= big && c % g == 0) {
        cout << "YES" << endl;
    } else {
        cout << "NO" << endl;
    }
    return 0;
}
```

讲评：每次操作只会让桶里的水量变成 a、b 的加减组合，所以能量出的数一定是 gcd(a,b) 的倍数；反过来，只要 c 是 gcd 的倍数且不超过大桶容量，就一定能量出来。这就是课上 3 升、5 升能量出 4 升（gcd = 1），而 4 升、6 升量不出 1 升（gcd = 2）的原因。
求 gcd 要用辗转相除法：gcd(a, b) = gcd(b, a % b)，一路除到余数为 0，最后的除数就是最大公因数（课上演示：gcd(18,12) → 18 % 12 = 6 → 12 % 6 = 0，所以 gcd = 6）。a、b 可以到 10 亿，用 for 从 1 试到 min(a,b) 要 10 亿次，评测机会超时；辗转相除最多几十步，比如 (1000000000, 999999999) 两步就除到答案。

### c4-12 汉诺塔最少步数（code，10 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int n;
    cin >> n;
    long long ans = 0;
    for (int i = 1; i <= n; i = i + 1) {
        ans = ans * 2 + 1;
    }
    cout << ans << endl;
    return 0;
}
```

讲评：想把最大的盘搬到第三根柱子，上面 n-1 个盘必须先整体搬到第二根柱子（f(n-1) 步），再搬最大盘（1 步），再把 n-1 个盘从第二根搬到第三根（又是 f(n-1) 步）。所以 f(n) = 2f(n-1) + 1，解得 f(n) = 2ⁿ − 1。

### c4-13 聚会握了几次手（code，10 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    long long n;
    cin >> n;
    cout << n * (n - 1) / 2 << endl;
    return 0;
}
```

讲评：每个人要和另外 n−1 个人各握一次，n 个人一共数了 n(n−1) 次，但每次握手被两个人各数了一次，所以总数是 n(n−1) ÷ 2。和“配对求和”一样，先想清楚再写算式，long long 一步到位。

### c4-14 上台阶的走法（code，10 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int n;
    cin >> n;
    long long a = 1, b = 1;
    for (int i = 2; i <= n; i = i + 1) {
        long long c = a + b;
        a = b;
        b = c;
    }
    cout << b << endl;
    return 0;
}
```

讲评：走到第 i 级的最后一步只有两种可能：从第 i−1 级迈 1 级上来，或从第 i−2 级迈 2 级上来，所以 f(i) = f(i−1) + f(i−2)，就是斐波那契。这种“后面的答案只用前面几个答案推出来”的想法，是后面学递推与动态规划的第一步。

### c4-15 天平称 3 次的上限（choice，10 分）

答案：D. 27 枚

讲评：天平每称一次有 3 种结果，3 次一共能区分 3×3×3 = 27 种情况，所以最多 27 枚。做法是每次把候选分成 3 堆（9、9、9），称其中两堆就能锁定假币在哪一堆。这和“折半查找”是一个模子，只是把底数 2 换成 3：3ᵏ ≥ n。

### c4-16 猜数最少几次（n 个数）（code，10 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int n;
    cin >> n;
    int k = 0, p = 1;
    while (p < n) {
        p = p * 2;
        k = k + 1;
    }
    cout << k << endl;
    return 0;
}
```

讲评：问 k 次最多能区分 2ᵏ 种情况（每次回答把范围砍一半），所以只要 2ᵏ ≥ n 就够，答案是满足 2ᵏ ≥ n 的最小 k。n = 1 时不用问，输出 0；n = 100 时 2⁶ = 64 < 100 ≤ 128 = 2⁷，是 7 次。

### c4-a1 黑白格判定（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int i, j;
    cin >> i >> j;
    if ((i + j) % 2 == 0) {
        cout << "WHITE" << endl;
    } else {
        cout << "BLACK" << endl;
    }
    return 0;
}
```

讲评：相邻格子颜色相反，所以颜色只由 i + j 的奇偶决定：(1,1) 和是 2，白；(1,2) 和是 3，黑。记住括号：(i + j) % 2 == 0。

### c4-a2 能不能铺满（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int n, m;
    cin >> n >> m;
    if (n * m % 2 == 0) {
        cout << "YES" << endl;
    } else {
        cout << "NO" << endl;
    }
    return 0;
}
```

讲评：一块骨牌占 2 格，所以总格数必须是偶数；只要行数或列数有一个是偶数，就能沿着那一个方向一路铺过去，所以“总格数是偶数”既是必要条件也是充分条件。

### c4-a3 n 天后星期几（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int k, n;
    cin >> k >> n;
    cout << (k - 1 + n) % 7 + 1 << endl;
    return 0;
}
```

讲评：一周 7 天是周期。把星期编号减 1 变成 0~6，加上 n 天，对 7 取余，再加 1 变回 1~7。n 最大到 10 亿也照算不误，因为取余先把大数压回 0~6。

### c4-a4 白格比黑格多几个（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int n;
    cin >> n;
    if (n * n % 2 == 1) {
        cout << 1 << endl;
    } else {
        cout << 0 << endl;
    }
    return 0;
}
```

讲评：n 是偶数时黑白一样多，差 0；n 是奇数时总格数是奇数，白格开头白格结尾，四个角全是白格，白格正好多 1 个。所以只要看 n×n 是奇数还是偶数。

### c4-a5 配对求和（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    long long n;
    cin >> n;
    cout << n * (n + 1) / 2 << endl;
    return 0;
}
```

讲评：把首尾配对：1 + n、2 + (n-1)……每对都是 n+1，一共 n/2 对，所以总和是 n × (n + 1) ÷ 2。10 亿 × 10 亿已经是 10¹⁸ 量级，超过 int 的 21 亿，必须两边都用 long long。

