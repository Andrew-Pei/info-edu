# 教师参考答案

共 2 周 / 16 题 / 280 分。

## 第 1 周 走进信息竞赛

### c1-1 程序从哪里开始（choice，10 分）

答案：A. main()

讲评：main 函数是 C++ 程序唯一的入口，无论它写在文件什么位置，都从 main 的第一条语句开始执行。

### c1-2 endl 的作用（judge，10 分）

答案：正确

讲评：endl = end line，输出一个换行并刷新缓冲区。也可以用 "\n" 换行。

### c1-3 读程序：两行输出（output，10 分）

答案：`Hello / OI`

讲评：第一行输出 Hello 后 endl 换行；第二行输出 OI，没有 endl，所以末尾不换行。

### c1-4 读程序：endl 前后（output，10 分）

答案：`2026 / 2`

讲评：第一行输出 2026 并换行；第二行输出表达式 1+1 的结果 2，再换行。

### c1-5 输出问候语（code，20 分）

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

### c1-6 打印星号塔（code，20 分）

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

## 第 2 周 变量与输入输出

### c2-1 声明变量（choice，10 分）

答案：A. 声明一个名为 a 的整型变量

讲评：int a; 向内存申请一个能放整数的空间，名字叫 a。想给初值应写 int a = 0;。

### c2-2 连续输入（judge，10 分）

答案：正确

讲评：cin 会自动跳过空白字符（空格、换行、制表符），所以两种输入方式都可以。

### c2-3 读程序：表达式输出（output，10 分）

答案：`8 15`

讲评：a+b=8，a*b=15，中间输出一个空格，所以结果是「8 15」。

### c2-4 读程序：赋值覆盖（output，10 分）

答案：`10`

讲评：x = 10; 把盒子里的 5 换成了 10，所以输出 10。

### c2-5 A + B 问题（code，20 分）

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

讲评：注意先 cin 读入，再 cout 输出；输出的是表达式 a+b，不是变量名，也不要写提示语。

### c2-6 两倍的数（code，20 分）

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

讲评：时 = t/3600，分 = t/60%60（先转成总分钟再对 60 取余），秒 = t%60。用到了整除和取余。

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

