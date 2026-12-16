# 教师参考答案

共 16 周 / 118 题 / 2340 分。

## 第 1 周 走进 C++

### w1-1 程序从哪里开始（choice，10 分）

答案：A. main()

讲评：main 函数是 C++ 程序唯一的入口，无论它写在文件什么位置，都从 main 的第一条语句开始执行。

### w1-2 endl 的作用（judge，10 分）

答案：正确

讲评：endl = end line，输出一个换行并刷新缓冲区。也可以用 "\n" 换行。

### w1-3 读程序：两行输出（output，10 分）

答案：`Hello / C++`

讲评：第一行输出 Hello 后 endl 换行；第二行输出 C++，没有 endl，所以末尾不换行。

### w1-4 打印星号塔（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    cout << "*" << endl;
    cout << "**" << endl;
    cout << "***" << endl;
    return 0;
}
```

讲评：每行一个 cout，末尾加 endl 换行。也可以用一条 cout 配合 "\n"。

### w1-a1 星号金字塔（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    cout << "    *" << endl;
    cout << "   ***" << endl;
    cout << "  *****" << endl;
    cout << " *******" << endl;
    cout << "*********" << endl;
    return 0;
}
```

讲评：第 i 行有 5−i 个空格和 2i−1 个星号。空格数量差一个就 WA，建议先在纸上画好再写。

### w1-a2 数字金字塔（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    cout << "    1" << endl;
    cout << "   121" << endl;
    cout << "  12321" << endl;
    cout << " 1234321" << endl;
    cout << "123454321" << endl;
    return 0;
}
```

讲评：第一行 4 个空格，之后每行少 1 个空格、数字按 1、121、12321… 对称增长。空格数差一个就 WA。

### w1-a3 空心方框（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    cout << "********" << endl;
    cout << "*      *" << endl;
    cout << "*      *" << endl;
    cout << "*      *" << endl;
    cout << "********" << endl;
    return 0;
}
```

讲评：每行必须恰好 8 个字符。中间是 1 个星号 + 6 个空格 + 1 个星号，数清空格最关键。

## 第 2 周 变量与输入输出

### w2-1 变量声明（choice，10 分）

答案：A. 声明一个名为 a 的整型变量

讲评：int a; 向内存申请一个能放整数的空间，名字叫 a。想给初值应写 int a = 0;。

### w2-2 连续输入（judge，10 分）

答案：正确

讲评：cin 会自动跳过空白字符（空格、换行、制表符），所以两种输入方式都可以。

### w2-3 读程序：表达式输出（output，10 分）

答案：`8 15`

讲评：a+b=8，a*b=15，中间输出一个空格，所以结果是「8 15」。

### w2-4 两数之和（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int a, b;
    cin >> a >> b;
    cout << a + b << endl;
    return 0;
}
```

讲评：注意先 cin 读入，再 cout 输出；输出的是表达式 a+b，不是变量名。

### w2-a1 时间换算（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int t;
    cin >> t;
    cout << t / 3600 << ":" << t / 60 % 60 << ":" << t % 60 << endl;
    return 0;
}
```

讲评：时 = t/3600，分 = t/60%60（先转成总分钟再对 60 取余），秒 = t%60。

### w2-a2 交换两个数（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int a, b;
    cin >> a >> b;
    int t = a; a = b; b = t;
    cout << a << " " << b << endl;
    return 0;
}
```

讲评：交换需要第三个变量暂存：t=a; a=b; b=t。直接写 a=b; b=a; 会把 a 原来的值丢掉。

### w2-a3 长方形的周长和面积（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int a, b;
    cin >> a >> b;
    cout << 2 * (a + b) << " " << a * b << endl;
    return 0;
}
```

讲评：周长要写 2*(a+b)，括号不能省；输出顺序是「周长 面积」。

## 第 3 周 运算与表达式

### w3-1 整除（choice，10 分）

答案：A. 3

讲评：两边都是 int，做整除，17÷5=3 余 2，结果是 3。想得 3.4 要写 17.0/5。

### w3-2 取余运算符（judge，10 分）

答案：正确

讲评：对。17 % 5 = 2，常用来判断奇偶（n % 2 == 0）或取个位（n % 10）。

### w3-3 读程序：三种除法（output，10 分）

答案：`3 1 3.5`

讲评：7/2 整除得 3；7%2 余 1；7.0 是 double，所以 7.0/2 = 3.5。

### w3-4 三位数逆序（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    cout << (n % 10) * 100 + (n / 10 % 10) * 10 + n / 100 << endl;
    return 0;
}
```

讲评：个位变百位、十位不变、百位变个位。120 会输出 21，因为整数的前导零不显示。

### w3-a1 四位数的和与积（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    int a = n / 1000, b = n / 100 % 10, c = n / 10 % 10, d = n % 10;
    cout << a + b + c + d << " " << a * b * c * d << endl;
    return 0;
}
```

讲评：含 0 的数乘积是 0，比如 7070 的和是 14、积是 0。注意输出顺序是「和 积」。

### w3-a2 分钟换算（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int m;
    cin >> m;
    cout << m / 60 << ":" << m % 60 << endl;
    return 0;
}
```

讲评：1 小时 = 60 分钟，所以小时数是整除 m/60，剩余分钟是 m%60。注意输出中间的冒号。

### w3-a3 四位数逆序（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    int a = n / 1000, b = n / 100 % 10, c = n / 10 % 10, d = n % 10;
    cout << d * 1000 + c * 100 + b * 10 + a << endl;
    return 0;
}
```

讲评：a、b、c、d 分别是千百十个位，逆序就是 d*1000+c*100+b*10+a。个位是 0 时前导零自然不显示。

## 第 4 周 分支结构 if

### w4-1 判断相等（choice，10 分）

答案：A. a == 5

讲评：== 是比较，= 是赋值。写成 if (a = 5) 会把 5 赋给 a，条件恒为真，是初学者最常犯的错。

### w4-2 赋值与比较（judge，10 分）

答案：错误

讲评：错。这是赋值，会把 a 改成 5，并且条件永远成立。

### w4-3 读程序：分支输出（output，10 分）

答案：`pass!`

讲评：85 >= 60 成立，输出 pass；最后的 cout << "!" 不属于 if，一定会执行，所以是 pass!。

### w4-4 及格判断（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    if (n >= 60) cout << "pass" << endl;
    else cout << "fail" << endl;
    return 0;
}
```

讲评：边界值 60 属于及格，所以条件是 >= 60。大小写也要和题目一致。

### w4-a1 三个数的最大值（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int a, b, c;
    cin >> a >> b >> c;
    if (a >= b && a >= c) cout << a << endl;
    else if (b >= c) cout << b << endl;
    else cout << c << endl;
    return 0;
}
```

讲评：先假设 a 最大，再逐个比较；并列时输出哪一个都行，测试数据不区分并列。

### w4-a2 成绩等级（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    if (n >= 90) cout << "A" << endl;
    else if (n >= 80) cout << "B" << endl;
    else if (n >= 70) cout << "C" << endl;
    else if (n >= 60) cout << "D" << endl;
    else cout << "E" << endl;
    return 0;
}
```

讲评：必须从高到低判断，且用 else if 串起来。若从低到高写，85 会先命中「≥60」变成 D。

### w4-a3 中间的数（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int a, b, c;
    cin >> a >> b >> c;
    if ((a > b && a < c) || (a < b && a > c)) cout << a << endl;
    else if ((b > a && b < c) || (b < a && b > c)) cout << b << endl;
    else cout << c << endl;
    return 0;
}
```

讲评：a 在中间有两种情况：b<a<c 或 c<a<b，用 && 和 || 组合。两个数都不在中间，剩下的 c 就是中间数。

## 第 5 周 多分支与逻辑运算

### w5-1 逻辑与（choice，10 分）

答案：A. a 和 b 都大于 0

讲评：&& 是「并且」，两边同时为真结果才为真。

### w5-2 逻辑或（judge，10 分）

答案：错误

讲评：错。|| 是「或者」，只要一边成立就为真；「并且」是 &&。

### w5-3 读程序：多分支（output，10 分）

答案：`C`

讲评：7%2=1 不是偶数，7%3=1 也不是 3 的倍数，走到最后的 else 输出 C。

### w5-4 判断闰年（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int y;
    cin >> y;
    if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) cout << "yes" << endl;
    else cout << "no" << endl;
    return 0;
}
```

讲评：1900 能被 4 整除但也能被 100 整除，不是闰年；2000 能被 400 整除，是闰年。括号不要省。

### w5-a1 月份天数（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int m;
    cin >> m;
    if (m == 2) cout << 28 << endl;
    else if (m == 4 || m == 6 || m == 9 || m == 11) cout << 30 << endl;
    else cout << 31 << endl;
    return 0;
}
```

讲评：小月是 4、6、9、11，2 月单独处理，剩下的全是大月。

### w5-a2 合法日期（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int y, m, d;
    cin >> y >> m >> d;
    int days = 0;
    if (m >= 1 && m <= 12) {
        if (m == 2) {
            if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) days = 29;
            else days = 28;
        } else if (m == 4 || m == 6 || m == 9 || m == 11) days = 30;
        else days = 31;
    }
    if (d >= 1 && d <= days) cout << "yes" << endl;
    else cout << "no" << endl;
    return 0;
}
```

讲评：先求该月天数 days：非法月份 days 保持 0，日 d 自然不合法。闰年规则要写全，别漏掉整百年。

### w5-a3 三角形类型（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int a, b, c;
    cin >> a >> b >> c;
    if (a + b > c && a + c > b && b + c > a) {
        if (a == b && b == c) cout << "equilateral" << endl;
        else if (a == b || b == c || a == c) cout << "isosceles" << endl;
        else cout << "scalene" << endl;
    } else cout << "no" << endl;
    return 0;
}
```

讲评：构成三角形要三条「两边之和大于第三边」同时成立。判断类型时先判等边，再判等腰，否则等边会被当成等腰。

## 第 6 周 for 循环

### w6-1 循环次数（choice，10 分）

答案：A. 5 次

讲评：i 依次取 1,2,3,4,5 共 5 次，i 变成 6 时条件不成立退出。

### w6-2 读程序：累加（output，10 分）

答案：`10`

讲评：1+2+3+4 = 10。s += i 等价于 s = s + i。

### w6-3 补全循环条件（fill，10 分）

答案：`i<=n` 或 `i <= n` 或 `i<n+1` 或 `i < n+1`

讲评：要循环到 i 等于 n 为止，所以条件是 i <= n。

### w6-4 求 1 到 n 的和（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, s = 0;
    cin >> n;
    for (int i = 1; i <= n; i++) s += i;
    cout << s << endl;
    return 0;
}
```

讲评：累加器 s 必须在循环前初始化为 0；循环结束后再输出。n=0 时循环一次都不执行，输出 0。

### w6-a1 阶乘之和（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, s = 0, f = 1;
    cin >> n;
    for (int i = 1; i <= n; i++) { f *= i; s += f; }
    cout << s << endl;
    return 0;
}
```

讲评：用一个变量 f 滚动乘出 i!，每轮加进 s。10! = 3628800，总和仍在 int 范围内。

### w6-a2 3 或 5 的倍数和（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, s = 0;
    cin >> n;
    for (int i = 1; i <= n; i++) if (i % 3 == 0 || i % 5 == 0) s += i;
    cout << s << endl;
    return 0;
}
```

讲评：「或」用 ||：i%3==0 || i%5==0。同时是 3 和 5 倍数（如 15）只加一次，正好符合题意。

### w6-a3 素数计数（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, cnt = 0;
    cin >> n;
    for (int i = 2; i <= n; i++) {
        int prime = 1;
        for (int j = 2; j * j <= i; j++) {
            if (i % j == 0) { prime = 0; break; }
        }
        if (prime == 1) cnt++;
    }
    cout << cnt << endl;
    return 0;
}
```

讲评：两层循环：外层枚举 i，内层用 j*j<=i 找因子，找到就标记 prime=0 并 break。判断到 √i 就够了。

## 第 7 周 while 循环

### w7-1 do-while（choice，10 分）

答案：A. 循环体至少执行 1 次

讲评：do...while 是先执行、后判断，所以哪怕条件一开始就不成立，循环体也已经执行过一次。

### w7-2 读程序：数位和（output，10 分）

答案：`10`

讲评：依次取个位 4、3、2、1，累加得 10。每轮 n/=10 让 n 变小，最终 n=0 退出。

### w7-3 补全 while 条件（fill，10 分）

答案：`n>0` 或 `n > 0` 或 `n!=0` 或 `n != 0`

讲评：只要 n 还没被除到 0 就继续取个位，条件是 n > 0。

### w7-4 各位数字之和（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, s = 0;
    cin >> n;
    while (n > 0) { s += n % 10; n /= 10; }
    cout << s << endl;
    return 0;
}
```

讲评：「取个位 + 去掉个位」是处理数字的经典套路，后面判断回文数、统计数字还会用到。

### w7-a1 回文数（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    int m = n, r = 0;
    while (m > 0) { r = r * 10 + m % 10; m /= 10; }
    if (r == n) cout << "yes" << endl;
    else cout << "no" << endl;
    return 0;
}
```

讲评：倒序拼接：r = r×10 + 个位。一位数全是回文数；10 倒过来是 1，不是回文。

### w7-a2 各位数字之积（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, p = 1;
    cin >> n;
    while (n > 0) { p *= n % 10; n /= 10; }
    cout << p << endl;
    return 0;
}
```

讲评：累乘器 p 初始为 1（不是 0）。每轮 p *= 个位，再 n/=10 去掉个位。含有数字 0 时乘积自然是 0。

### w7-a3 最大公约数（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int a, b;
    cin >> a >> b;
    while (b > 0) { int t = a % b; a = b; b = t; }
    cout << a << endl;
    return 0;
}
```

讲评：辗转相除法：当 b 不为 0 时，令 t=a%b、a=b、b=t，循环结束时 a 就是最大公约数。

## 第 8 周 期中测评（测评）

### w8-1 变量声明（choice，10 分）

答案：A. int a = 5;

讲评：类型 + 变量名 + 可选初值 + 分号。变量名不能以数字开头，C++ 的整数类型是 int。

### w8-2 整除结果（judge，10 分）

答案：正确

讲评：对，整数整除丢掉小数部分。

### w8-3 读程序：筛选累加（output，10 分）

答案：`12`

讲评：把 1~6 里的偶数 2、4、6 加起来，得 12。

### w8-4 补全逻辑运算符（fill，10 分）

答案：`&&` 或 `and`

讲评：两个条件要同时成立，用 &&。写成 || 会变成「几乎所有数都满足」。

### w8-5 能被 3 整除的数之和（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, s = 0;
    cin >> n;
    for (int i = 1; i <= n; i++) if (i % 3 == 0) s += i;
    cout << s << endl;
    return 0;
}
```

讲评：循环枚举 1~n，用 % 3 == 0 筛选后累加。也可以从 3 开始每次 +3。

### w8-6 统计偶数个数（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, cnt = 0;
    cin >> n;
    for (int i = 1; i <= n; i++) if (i % 2 == 0) cnt++;
    cout << cnt << endl;
    return 0;
}
```

讲评：计数器 cnt 初始为 0，满足条件就 cnt++。注意是数「个数」，不是求和。

### w8-a1 水仙花数判断（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    int a = n / 100, b = n / 10 % 10, c = n % 10;
    if (a*a*a + b*b*b + c*c*c == n) cout << "yes" << endl;
    else cout << "no" << endl;
    return 0;
}
```

讲评：a、b、c 是百十个位，立方用连乘 a*a*a，别写 ^（C++ 里它是异或）。100~999 中的水仙花数有 153、370、371、407。

### w8-a2 偶数平方和（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, s = 0;
    cin >> n;
    for (int i = 1; i <= n; i++) if (i % 2 == 0) s += i * i;
    cout << s << endl;
    return 0;
}
```

讲评：平方写成 i*i，不要用 ^（C++ 里是异或）。先用 i%2==0 筛选偶数，再累加平方。

### w8-a3 乘法口诀表（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    for (int i = 1; i <= 9; i++) {
        for (int j = 1; j <= i; j++) {
            cout << i << "*" << j << "=" << i * j;
            if (j < i) cout << " ";
        }
        cout << endl;
    }
    return 0;
}
```

讲评：外层 i 是行号，内层 j 从 1 到 i。式子之间加空格但行末不加（用 if(j<i) 判断），最后换行。

## 第 9 周 循环嵌套

### w9-1 内层执行次数（choice，10 分）

答案：A. 6 次

讲评：外层每走 1 次，内层完整走 2 次，3 × 2 = 6。

### w9-2 读程序：星号三角形（output，10 分）

答案：`* / ** / ***`

讲评：第 i 行输出 i 个星号，然后换行。

### w9-3 补全内层条件（fill，10 分）

答案：`j<=i` 或 `j <= i` 或 `j<i+1` 或 `j < i+1`

讲评：第 i 行要输出 i 个星号，所以 j 从 1 到 i，条件是 j <= i。

### w9-4 打印 n 行星号（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) cout << "*";
        cout << endl;
    }
    return 0;
}
```

讲评：换行必须写在外层循环里、内层循环结束后；写错位置会全部挤在一行。

### w9-a1 空心三角形（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        if (i == 1 || i == n) {
            for (int j = 1; j <= i; j++) cout << "*";
        } else {
            cout << "*";
            for (int j = 1; j <= i - 2; j++) cout << " ";
            cout << "*";
        }
        cout << endl;
    }
    return 0;
}
```

讲评：分三种行处理：第一行、最后一行、中间行 = 星号 + (i−2) 个空格 + 星号。

### w9-a2 菱形（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n - i; j++) cout << " ";
        for (int j = 1; j <= 2 * i - 1; j++) cout << "*";
        cout << endl;
    }
    for (int i = n - 1; i >= 1; i--) {
        for (int j = 1; j <= n - i; j++) cout << " ";
        for (int j = 1; j <= 2 * i - 1; j++) cout << "*";
        cout << endl;
    }
    return 0;
}
```

讲评：把菱形拆成向上的三角和向下的三角两个循环，每行的套路都是「n−i 个空格 + 2i−1 个星号 + 换行」。

### w9-a3 数字三角形（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) cout << i;
        cout << endl;
    }
    return 0;
}
```

讲评：外层 i 既是行号也是要输出的数字，内层循环 i 次 cout << i。换行在内层循环之后。

## 第 10 周 数组基础

### w10-1 合法下标（choice，10 分）

答案：A. 0 ~ 9

讲评：10 个元素，编号从 0 开始，最后一个是 a[9]。

### w10-2 数组越界（judge，10 分）

答案：错误

讲评：错。a[5] 只有 a[0]~a[4]，a[5] 越界，可能改到别的内存，是很危险的错误。

### w10-3 读程序：数组元素（output，10 分）

答案：`10`

讲评：a[0]=2，a[3]=8，相加得 10。

### w10-4 找最大值（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, a[100];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    int m = a[0];
    for (int i = 1; i < n; i++) if (a[i] > m) m = a[i];
    cout << m << endl;
    return 0;
}
```

讲评：把 m 初始化成 a[0]，再逐个比较更新。不要初始化成 0 —— 数据全是负数时就会错。

### w10-a1 第二大值（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, a[100];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    int m1 = a[0];
    for (int i = 1; i < n; i++) if (a[i] > m1) m1 = a[i];
    int m2 = 0, found = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] < m1 && (!found || a[i] > m2)) { m2 = a[i]; found = 1; }
    }
    if (found == 1) cout << m2 << endl;
    else cout << "no" << endl;
    return 0;
}
```

讲评：两轮扫描：先求最大值 m1，再在所有小于 m1 的数里求最大。用 found 标记有没有「第二大」，全相同时输出 no。

### w10-a2 最大值与最小值（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, a[100];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    int mx = a[0], mn = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] > mx) mx = a[i];
        if (a[i] < mn) mn = a[i];
    }
    cout << mx << " " << mn << endl;
    return 0;
}
```

讲评：mx 和 mn 都初始化成 a[0]（不能初始化成 0，否则全是负数时会错），一轮循环同时更新。

### w10-a3 高于平均分的人数（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, a[100], s = 0;
    cin >> n;
    for (int i = 0; i < n; i++) { cin >> a[i]; s += a[i]; }
    int cnt = 0;
    for (int i = 0; i < n; i++) if (a[i] * n > s) cnt++;
    cout << cnt << endl;
    return 0;
}
```

讲评：为避免浮点误差，用「a[i]×n > 总和 s」来判断 a[i] 是否大于平均值 s/n。「严格大于」不包含等于平均值的数。

## 第 11 周 数组应用

### w11-1 部分初始化（choice，10 分）

答案：A. 0

讲评：初始化列表没写全的元素会被自动补 0，所以 a[3]、a[4] 都是 0。

### w11-2 读程序：修改数组（output，10 分）

答案：`6 10`

讲评：每个元素乘 2 后数组是 2,4,6,8,10，a[2]=6，a[4]=10。

### w11-3 补全遍历条件（fill，10 分）

答案：`i<n` 或 `i < n` 或 `i<=n-1` 或 `i <= n-1`

讲评：下标 0 到 n-1，所以条件是 i < n。写成 i <= n 会多读一个元素。

### w11-4 逆序输出（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, a[100];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int i = n - 1; i >= 0; i--) cout << a[i] << " ";
    cout << endl;
    return 0;
}
```

讲评：倒着遍历即可。每个数后都跟一个空格也没关系，判题会忽略行尾空格。

### w11-a1 众数（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, cnt[101] = {0};
    cin >> n;
    for (int i = 0; i < n; i++) { int x; cin >> x; cnt[x]++; }
    int best = 0, mode = 0;
    for (int v = 1; v <= 100; v++) {
        if (cnt[v] > best) { best = cnt[v]; mode = v; }
    }
    cout << mode << endl;
    return 0;
}
```

讲评：用计数数组统计每个数出现的次数，再从小到大扫一遍——只有「严格大于」才更新，并列时自然保留最小的那个。

### w11-a2 数组逆序存放（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, a[100];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int i = 0; i < n / 2; i++) {
        int t = a[i]; a[i] = a[n - 1 - i]; a[n - 1 - i] = t;
    }
    for (int i = 0; i < n; i++) cout << a[i] << " ";
    cout << endl;
    return 0;
}
```

讲评：逆序存放要两两交换 a[i] 与 a[n−1−i]，只循环到 n/2 即可，否则换两次等于没换。

### w11-a3 去重保序（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, seen[101] = {0};
    cin >> n;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (seen[x] == 0) { seen[x] = 1; cout << x << " "; }
    }
    cout << endl;
    return 0;
}
```

讲评：用 seen[x] 记录某个数是否出现过。第一次出现时输出并标记，之后遇到同样的数就跳过，天然保证按首次出现顺序。

## 第 12 周 字符与 ASCII

### w12-1 字符运算（choice，10 分）

答案：A. B

讲评：字符按 ASCII 码参与运算，'A' 是 65，+1 得 66，即 'B'。

### w12-2 字符常量（judge，10 分）

答案：错误

讲评：错。单引号是字符 'A'，双引号是字符串 "A"，两者类型不同。

### w12-3 读程序：大小写转换（output，10 分）

答案：`A`

讲评：小写字母的 ASCII 码比对应大写字母大 32，减 32 后变成 'A'。

### w12-4 大写转小写（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    char c;
    cin >> c;
    c = c + 32;
    cout << c << endl;
    return 0;
}
```

讲评：char 变量可以直接加减整数，结果再按字符输出。

### w12-a1 凯撒加密（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    char c;
    int k;
    cin >> c >> k;
    char r = (c - 'A' + k) % 26 + 'A';
    cout << r << endl;
    return 0;
}
```

讲评：先把字母转成 0~25 的位置，加 k 后对 26 取余，再转回字母。Z + 1 = (25+1)%26 = 0 → A。

### w12-a2 字符分类（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    char c;
    cin >> c;
    if (c >= 'A' && c <= 'Z') cout << "upper" << endl;
    else if (c >= 'a' && c <= 'z') cout << "lower" << endl;
    else if (c >= '0' && c <= '9') cout << "digit" << endl;
    else cout << "other" << endl;
    return 0;
}
```

讲评：字符按 ASCII 码比较大小：大写 A~Z、小写 a~z、数字 0~9 各是一段连续区间，用 >= 和 <= 判断即可。

### w12-a3 小写批量转大写（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    char c;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> c;
        c = c - 32;
        cout << c;
    }
    cout << endl;
    return 0;
}
```

讲评：cin >> c 会自动跳过空白，连续读入 n 个字符。小写转大写是 c = c − 32，输出时不要加空格。

## 第 13 周 函数基础

### w13-1 返回值类型（choice，10 分）

答案：A. 函数返回值的类型

讲评：最前面的 int 是返回值类型，括号里的 int a、int b 才是参数。

### w13-2 读程序：函数调用（output，10 分）

答案：`25`

讲评：f(3)=9，f(4)=16，相加得 25。

### w13-3 补全 return（fill，10 分）

答案：`return`

讲评：函数要把结果交回调用处，必须用 return。

### w13-4 判断素数（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int isPrime(int n){
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++) if (n % i == 0) return 0;
    return 1;
}
int main(){
    int n;
    cin >> n;
    if (isPrime(n) == 1) cout << "yes" << endl;
    else cout << "no" << endl;
    return 0;
}
```

讲评：1 不是素数要单独处理；只要找到一个能整除的因子就可以立刻 return 0。

### w13-a1 完数判断（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    int s = 1;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            s += i;
            if (i != n / i) s += n / i;
        }
    }
    if (n > 1 && s == n) cout << "yes" << endl;
    else cout << "no" << endl;
    return 0;
}
```

讲评：因数和从 1 开始算（1 是所有数的因数），枚举 i 到 √n，i 与 n/i 成对加入。注意 1 不是完数（s=1 恰好等于 n，所以要单独排除 n>1）。

### w13-a2 最大公约数函数（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int gcd(int a, int b){
    while (b > 0) { int t = a % b; a = b; b = t; }
    return a;
}
int main(){
    int a, b;
    cin >> a >> b;
    cout << gcd(a, b) << endl;
    return 0;
}
```

讲评：函数里用 while 辗转相除，循环结束时返回 a。把第 7 周的辗转相除法包装成函数，main 只管输入输出。

### w13-a3 各位数字之和函数（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int sumDigits(int n){
    int s = 0;
    while (n > 0) { s += n % 10; n /= 10; }
    return s;
}
int main(){
    int n;
    cin >> n;
    cout << sumDigits(n) << endl;
    return 0;
}
```

讲评：函数内用 s 累加各位：s += n%10、n/=10，最后 return s。这个以后判断完数、哈沙德数都能复用。

## 第 14 周 递归初步

### w14-1 递归的必要条件（choice，10 分）

答案：A. 递归终止条件

讲评：没有出口就会一直调用下去，直到栈溢出。

### w14-2 读程序：递归阶乘（output，10 分）

答案：`24`

讲评：f(4)=4×f(3)=4×3×f(2)=4×3×2×f(1)=24。

### w14-3 补全递归式（fill，10 分）

答案：`n*f(n-1)` 或 `n * f(n - 1)` 或 `f(n-1)*n` 或 `n*f(n - 1)`

讲评：n! = n × (n-1)!，所以返回 n * f(n-1)。

### w14-4 递归求阶乘（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int fact(int n){
    if (n <= 1) return 1;
    return n * fact(n - 1);
}
int main(){
    int n;
    cin >> n;
    cout << fact(n) << endl;
    return 0;
}
```

讲评：出口写成 n <= 1 返回 1，就能同时覆盖 0! 和 1!。

### w14-a1 递归斐波那契（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int fib(int n){
    if (n <= 2) return 1;
    return fib(n - 1) + fib(n - 2);
}
int main(){
    int n;
    cin >> n;
    cout << fib(n) << endl;
    return 0;
}
```

讲评：两个出口：n=1 和 n=2 都返回 1（写成 n <= 2）。fib(15) = 610。

### w14-a2 递归求和（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int sum(int n){
    if (n <= 1) return 1;
    return n + sum(n - 1);
}
int main(){
    int n;
    cin >> n;
    cout << sum(n) << endl;
    return 0;
}
```

讲评：出口是 n<=1 返回 1，递归式是 n + sum(n−1)。把大问题 1+…+n 拆成 n 加上规模小 1 的同类问题。

### w14-a3 递归逆序输出（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
void rev(int n){
    if (n < 10) { cout << n; return; }
    cout << n % 10;
    rev(n / 10);
}
int main(){
    int n;
    cin >> n;
    rev(n);
    cout << endl;
    return 0;
}
```

讲评：一位数是出口，直接输出；否则先输出个位 n%10，再递归处理 n/10。这样天然从低位到高位输出。n=1000 会输出 0001。

## 第 15 周 枚举与综合

### w15-1 枚举思想（choice，10 分）

答案：A. 把所有可能的情况逐一列举并检验

讲评：枚举不聪明但很可靠，只要范围不大，让计算机一个个试最快。

### w15-2 读程序：计数（output，10 分）

答案：`2`

讲评：1~20 里 7 的倍数是 7 和 14，共 2 个。

### w15-3 含数字 7 的数（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int has7(int x){
    while (x > 0) { if (x % 10 == 7) return 1; x /= 10; }
    return 0;
}
int main(){
    int n, cnt = 0;
    cin >> n;
    for (int i = 1; i <= n; i++) if (has7(i) == 1) cnt++;
    cout << cnt << endl;
    return 0;
}
```

讲评：外层枚举 1~n，内层用「取个位 + 去个位」检查每一位，注意 77 只算一个数。

### w15-4 鸡兔同笼（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int h, f;
    cin >> h >> f;
    int ok = 0;
    for (int c = 0; c <= h; c++) {
        int r = h - c;
        if (2 * c + 4 * r == f) { cout << c << " " << r << endl; ok = 1; break; }
    }
    if (ok == 0) cout << "no" << endl;
    return 0;
}
```

讲评：枚举鸡 c 从 0 到 h，兔 r = h − c，检查脚数是否等于 f。用 ok 标记是否找到解。

### w15-a1 百钱买百鸡（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    int ok = 0;
    for (int x = 0; x <= n / 5 && ok == 0; x++) {
        for (int y = 0; y <= n / 3 && ok == 0; y++) {
            int z = n - x - y;
            if (z >= 0 && z % 3 == 0 && 5 * x + 3 * y + z / 3 == n) {
                cout << x << " " << y << " " << z << endl;
                ok = 1;
            }
        }
    }
    if (ok == 0) cout << "no" << endl;
    return 0;
}
```

讲评：枚举公鸡 x 和母鸡 y，小鸡 z = n − x − y 由数量方程确定，只需检查 z 是 3 的倍数且总价等于 n。找到第一个解就停。

### w15-a2 完全平方数（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    for (int i = 1; i * i <= n; i++) cout << i * i << " ";
    cout << endl;
    return 0;
}
```

讲评：不用逐个判断，直接枚举 i 并输出 i*i，循环条件 i*i<=n 保证不超范围，天然从小到大且无重复。

### w15-a3 回文数计数（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, cnt = 0;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        int m = i, r = 0;
        while (m > 0) { r = r * 10 + m % 10; m /= 10; }
        if (r == i) cnt++;
    }
    cout << cnt << endl;
    return 0;
}
```

讲评：复用第 7 周回文数的判断：把 i 倒序拼成 r，若 r==i 就是回文数。外层枚举 1~n 逐个检验。

## 第 16 周 期末测评（测评）

### w16-1 循环结构（choice，10 分）

答案：A. for 的三个部分用分号隔开

讲评：for (初始化; 条件; 更新)，三部分用分号隔开。条件一开始就不成立时，循环体一次都不执行。

### w16-2 数组下标（judge，10 分）

答案：正确

讲评：对，int a[n] 的合法下标是 0 ~ n-1。

### w16-3 函数返回值（choice，10 分）

答案：A. 立即结束并把值返回给调用处

讲评：return 会结束本函数；只有 main 里的 return 才会结束整个程序。

### w16-4 读程序：综合（output，10 分）

答案：`5`

讲评：5→16→8→4→2→1，共变化 5 次后 n=1，cnt=5。

### w16-5 补全累加（fill，10 分）

答案：`i%2==1` 或 `i % 2 == 1` 或 `i%2!=0` 或 `i % 2 != 0`

讲评：奇数除以 2 余 1，用 i % 2 == 1 筛选。

### w16-6 求平均分（code，20 分）

标准答案：

```cpp
#include <iostream>
#include <iomanip>
using namespace std;
int main(){
    int n, s = 0;
    cin >> n;
    for (int i = 0; i < n; i++) { int x; cin >> x; s += x; }
    double avg = (double)s / n;
    cout << fixed << setprecision(2) << avg << endl;
    return 0;
}
```

讲评：s / n 是两个 int 相除会整除丢精度，必须写成 (double)s / n 或 s * 1.0 / n。

### w16-7 斐波那契数列（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    int a = 1, b = 1;
    if (n <= 2) cout << 1 << endl;
    else {
        for (int i = 3; i <= n; i++) { int c = a + b; a = b; b = c; }
        cout << b << endl;
    }
    return 0;
}
```

讲评：只保留最近两项，滚动更新。n=1、2 要单独处理，避免数组或循环越界。

### w16-8 统计素数个数（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int isPrime(int x){
    if (x < 2) return 0;
    for (int i = 2; i * i <= x; i++) if (x % i == 0) return 0;
    return 1;
}
int main(){
    int n, cnt = 0;
    cin >> n;
    for (int i = 2; i <= n; i++) if (isPrime(i) == 1) cnt++;
    cout << cnt << endl;
    return 0;
}
```

讲评：把第 13 周的 isPrime 函数拿来复用，外面套一层枚举即可。100 以内有 25 个素数。

### w16-a1 成绩统计（code，30 分）

标准答案：

```cpp
#include <iostream>
#include <iomanip>
using namespace std;
int main(){
    int n, a[100];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    int mx = a[0], mn = a[0], s = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] > mx) mx = a[i];
        if (a[i] < mn) mn = a[i];
        s += a[i];
    }
    double avg = (double)s / n;
    cout << mx << " " << mn << " " << fixed << setprecision(2) << avg << endl;
    return 0;
}
```

讲评：一轮循环同时求最大、最小与总和。平均分要用 (double)s / n，再用 fixed + setprecision(2) 控制两位小数。

### w16-a2 成绩分段统计（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, a = 0, b = 0, c = 0, d = 0;
    cin >> n;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (x >= 90) a++;
        else if (x >= 80) b++;
        else if (x >= 60) c++;
        else d++;
    }
    cout << a << " " << b << " " << c << " " << d << endl;
    return 0;
}
```

讲评：四个计数器分别统计各段。用 else if 从高到低判断，每个成绩只会被归入一段。

### w16-a3 选择排序（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n, a[50];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int i = 0; i < n - 1; i++) {
        int k = i;
        for (int j = i + 1; j < n; j++) if (a[j] < a[k]) k = j;
        int t = a[i]; a[i] = a[k]; a[k] = t;
    }
    for (int i = 0; i < n; i++) cout << a[i] << " ";
    cout << endl;
    return 0;
}
```

讲评：选择排序：第 i 轮在 i~n−1 中找最小值下标 k，再交换 a[i] 与 a[k]。共需 n−1 轮，最后一轮只剩一个元素不用排。

