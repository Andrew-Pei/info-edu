# 教师参考答案

共 2 周 / 33 题 / 590 分。

## 第 1 周 走进信息竞赛

### c1-1 程序从哪里开始（choice，10 分）

答案：A. main()

讲评：main 函数是 C++ 程序唯一的入口，无论它写在文件什么位置，都从 main 的第一条语句开始执行。

### c1-2 竞赛晋级路线（choice，10 分）

答案：A. CSP-J（入门级）

讲评：CSP-J 是入门级，适合刚起步的同学；之后是 CSP-S、NOIP、省选、NOI，最强者才走向 IOI。

### c1-3 endl 的作用（judge，10 分）

答案：正确

讲评：endl = end line，换行并刷新缓冲区；"\n" 只换行，不强制刷新。

### c1-4 评测结果（judge，10 分）

答案：错误

讲评：评测严格比对输出，多余文字会导致 WA。竞赛输出只要答案。

### c1-5 读程序：两行输出（output，10 分）

答案：`Hello / OI`

讲评：第一行输出 Hello 后 endl 换行；第二行输出 OI，没有 endl，所以末尾不换行。

### c1-6 读程序：endl 前后（output，10 分）

答案：`2026 / 2`

讲评：第一行输出 2026 并换行；第二行输出表达式 1+1 的结果 2，再换行。

### c1-7 读程序：转义字符（output，10 分）

答案：`A	B / C\D`

讲评：\t 是制表符，\\ 输出一个反斜杠。注意转义字符以反斜杠开头。

### c1-8 输出问候语（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    cout << "Hello, OI!" << endl;
    return 0;
}
```

讲评：一行 cout 就够了。注意逗号后面有个空格，引号和分号都要用英文半角。

### c1-9 打印星号塔（code，20 分）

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

### c1-10 我的竞赛名片（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    cout << "I love OI" << endl;
    cout << "C++ rules" << endl;
    cout << 2026 << endl;
    return 0;
}
```

讲评：三行三个 cout。注意 "I love OI" 里空格的位置，以及 C++ 的两个加号。

### c1-11 用换行符输出（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    cout << "OI\n2026\n";
    return 0;
}
```

讲评："\n" 只换行不刷新缓冲区，输出量大时比 endl 更快，竞赛常用。

### c1-a1 星号金字塔（code，30 分）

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

讲评：第一行 4 个空格 1 个星号，之后每行少一个空格、多两个星号。空格数差一个就 WA。

### c1-a2 空心方框（code，30 分）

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

讲评：第一行和最后一行是 8 个星号；中间三行是 1 个星号 + 6 个空格 + 1 个星号。

### c1-a3 菱形（循环预告）（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    for(int i=1;i<=4;i++){
        for(int s=0;s<4-i;s++) cout << " ";
        for(int j=0;j<2*i-1;j++) cout << "*";
        cout << endl;
    }
    for(int i=3;i>=1;i--){
        for(int s=0;s<4-i;s++) cout << " ";
        for(int j=0;j<2*i-1;j++) cout << "*";
        cout << endl;
    }
    return 0;
}
```

讲评：循环嵌套预告题：外层控制行，内层分别控制前导空格和星号个数。第 i 行星号 2i-1 个、空格 4-i 个。

## 第 2 周 变量与输入输出

### c2-1 声明变量（choice，10 分）

答案：A. 声明一个名为 a 的整型变量

讲评：int a; 向内存申请一个能放整数的空间，名字叫 a。想给初值应写 int a = 0;。

### c2-2 int 的范围（choice，10 分）

答案：C. 3000000000（30亿）

讲评：int 最大约 21 亿，30 亿已溢出。溢出后结果会绕回成负数，竞赛中必须先看清数据范围。

### c2-3 连续输入（judge，10 分）

答案：正确

讲评：cin 会自动跳过空白字符（空格、换行、制表符），所以两种输入方式都可以。

### c2-4 溢出风险（judge，10 分）

答案：错误

讲评：10^12 远超 int 的 21 亿，会溢出。需要更大的类型。本 OJ 不支持 long long，大数题请用 Dev-C++ 本地练习。

### c2-5 读程序：表达式输出（output，10 分）

答案：`8 15`

讲评：a+b=8，a*b=15，中间输出一个空格，所以结果是「8 15」。

### c2-6 读程序：赋值覆盖（output，10 分）

答案：`10`

讲评：x = 10; 把盒子里的 5 换成了 10，所以输出 10。

### c2-7 读程序：字符与 ASCII（output，10 分）

答案：`65 / a`

讲评：'A' 的 ASCII 是 65，加 32 变成 97，也就是小写 'a'。注意本判题环境不支持 char(x) 这种函数式转换，要用 char d = c + 32; 这样的赋值写法。

### c2-8 读程序：整除与取余（output，10 分）

答案：`1:1:1`

讲评：3661 秒 = 1 小时 1 分 1 秒。时=t/3600，分=t/60%60，秒=t%60。

### c2-9 A + B 问题（code，20 分）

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

讲评：先 cin 读入，再 cout 输出表达式 a+b；不要写提示语，否则 WA。

### c2-10 两倍的数（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int x;
    cin >> x;
    cout << x * 2 << endl;
    return 0;
}
```

讲评：读入 x 后输出表达式 x*2。别写成 x+x 也可以，但乘法更直接。

### c2-11 保留两位小数（code，20 分）

标准答案：

```cpp
#include <iostream>
#include <iomanip>
using namespace std;
int main(){
    double x;
    cin >> x;
    cout << fixed << setprecision(2) << x << endl;
    return 0;
}
```

讲评：fixed << setprecision(2) 按小数形式保留两位，自动四舍五入。别忘了 #include <iomanip>。

### c2-12 多组 A + B（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int a, b;
    while (cin >> a >> b) {
        cout << a + b << endl;
    }
    return 0;
}
```

讲评：cin >> a >> b 读到输入末尾会返回 false，while 循环正好用它判断是否继续。竞赛最常见的输入模式。

### c2-13 大写转小写（趣味）（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    char c;
    cin >> c;
    char d = c + 32;
    cout << d << endl;
    return 0;
}
```

讲评：'A'=65，'a'=97，相差 32。把 c+32 赋给一个 char 变量再输出；本判题环境不支持 char(x) 函数式转换。

### c2-14 数字字符变数值（code，20 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    char c;
    cin >> c;
    cout << c - '0' << endl;
    return 0;
}
```

讲评：字符 '7' 的 ASCII 是 55，'0' 是 48，相减得 7。读入数字字符时非常常用。

### c2-a1 时间换算（code，30 分）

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

讲评：时 = t/3600，分 = t/60%60，秒 = t%60。用到了整除和取余。

### c2-a2 交换输出（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int a, b;
    cin >> a >> b;
    cout << b << " " << a << endl;
    return 0;
}
```

讲评：不需要真的交换变量，输出时把顺序倒过来即可：先 cout << b，再 cout << a。

### c2-a3 数字反转（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    int r = 0;
    while (n > 0) {
        r = r * 10 + n % 10;
        n /= 10;
    }
    cout << r << endl;
    return 0;
}
```

讲评：每次取个位 n%10 接到答案末尾（r = r*10 + 个位），再 n/=10 去掉个位。1200 反转后前导 0 自然消失，得 21。

### c2-a4 各位数字之和（code，30 分）

标准答案：

```cpp
#include <iostream>
using namespace std;
int main(){
    int n;
    while (cin >> n) {
        int s = 0;
        while (n > 0) {
            s += n % 10;
            n /= 10;
        }
        cout << s << endl;
    }
    return 0;
}
```

讲评：外层 while 读多组数据，内层 while 用 %10 拆出每一位累加。竞赛入门最核心的循环技巧。

### c2-a5 鸡兔同笼（趣味）（code，30 分）

标准答案：

```cpp
#include <iostream>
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

讲评：假设全是鸡有 2h 只脚，多出的脚 f-2h 都是兔子多出的 2 只脚，兔 = (f-2h)/2，鸡 = h-兔。古老问题，一步解决。

