# 教师参考答案

共 2 周 / 24 题 / 380 分。

## 第 1 周 走进信息竞赛

### c1-1 程序从哪里开始（choice，10 分）

答案：A. main()

讲评：main 函数是 C++ 程序唯一的入口，无论它写在文件哪里，都从 main 的第一条语句开始执行。

### c1-2 初赛考什么（choice，10 分）

答案：A. 全是选择题（单选、判断、读程序、完善程序）

讲评：初赛是笔试，题型为单选、判断、读程序、完善程序，都是选择题；复赛才是上机编程题。

### c1-3 复赛的题型（judge，10 分）

答案：正确

讲评：复赛上机写程序解决算法题；CSP-S 及更高级别的比赛基本都是编程题。

### c1-4 输出不能多写字（judge，10 分）

答案：错误

讲评：评测严格比对输出，多余文字会导致答案错误。竞赛输出只要答案本身。

### c1-5 读程序：两行输出（output，10 分）

答案：`Hello / OI`

讲评：第一行输出 Hello 后换行；第二行输出 OI，没有换行。

### c1-6 读程序：算一算（output，10 分）

答案：`2026 / 2`

讲评：第一行输出 2026；第二行输出表达式 1+1 的结果 2。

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

讲评：一行 cout 就够了。注意逗号后有个空格，引号和分号都要用英文半角。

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

讲评：每行一个 cout，末尾加 endl 换行。先照着框架写，把三行输出摆进 main 里。

### c1-9 我的竞赛名片（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    cout << "I love OI" << endl;
    cout << "C++ rules" << endl;
    cout << 2026 << endl;
    return 0;
}
```

讲评：三行三个 cout。注意 "I love OI" 里空格的位置，以及 C++ 的两个加号。

### c1-a1 输出一个方形（code，30 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    cout << "***" << endl;
    cout << "***" << endl;
    cout << "***" << endl;
    return 0;
}
```

讲评：还是只用 cout。每行输出三个星号再换行，重复三次。

## 第 2 周 变量与输入输出

### c2-1 声明变量（choice，10 分）

答案：A. 声明一个名为 a 的整型变量

讲评：int a; 申请一个能放整数的空间，名字叫 a。想给初值应写 int a = 0;。

### c2-2 为什么要声明（choice，10 分）

答案：A. 让电脑先知道有这个变量、给它留好位置

讲评：声明就是告诉编译器：有一个叫这个名字、这种类型的变量，请为它分配空间。之后才能给它赋值、使用它。

### c2-3 连续输入（judge，10 分）

答案：正确

讲评：cin 会自动跳过空格、换行、制表符，所以两种输入方式都可以。

### c2-4 赋值不是等于（judge，10 分）

答案：正确

讲评：单个等号是赋值，把右边的值放进左边的变量；判断相等要另外的写法，后面课会学。

### c2-5 读程序：赋值覆盖（output，10 分）

答案：`10`

讲评：x = 10; 把盒子里的 5 换成了 10，所以输出 10。

### c2-6 读程序：表达式（output，10 分）

答案：`8 15`

讲评：a+b=8，a*b=15，中间输出一个空格，所以结果是「8 15」。

### c2-7 A + B 问题（code，20 分）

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

讲评：先 cin 读入，再 cout 输出表达式 a+b；不要写提示语。

### c2-8 两倍的数（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int x;
    cin >> x;
    cout << x * 2 << endl;
    return 0;
}
```

讲评：读入 x 后输出 x*2。x+x 也可以，但乘法更直接。

### c2-9 三个数的和（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int a, b, c;
    cin >> a >> b >> c;
    cout << a + b + c << endl;
    return 0;
}
```

讲评：读三个数，输出 a+b+c。练的就是"声明多个变量 → 一次读入 → 输出"。

### c2-10 交换输出（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int a, b;
    cin >> a >> b;
    cout << b << " " << a << endl;
    return 0;
}
```

讲评：不用真的交换变量，输出时把顺序倒过来即可：先输出 b，再输出 a。

### c2-11 长方形周长（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    int a, b;
    cin >> a >> b;
    cout << (a + b) * 2 << endl;
    return 0;
}
```

讲评：周长 = (a+b)*2。注意括号，先算和再乘 2。这是一道简单的数学应用题。

### c2-a1 鸡兔同笼（趣味）（code，30 分）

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

讲评：假设全是鸡有 2h 只脚，多出的脚 f-2h 都是兔子多出的 2 只脚，兔 = (f-2h)/2，鸡 = h-兔。古老趣味题，一步算出。

### c2-12 大数读出来（long long）（code，20 分）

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

讲评：int 只有约 21 亿的范围，更大的数要用 long long（约 9.2×10¹⁸）。cin/cout 读写 long long 和 int 写法完全一样，只是变量类型换成 long long。

### c2-13 大数相乘（CSP-J 真题考点）（code，20 分）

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

讲评：10⁹ × 10⁹ = 10¹⁸，远超 int 的 21 亿，必须用 long long。关键：乘号两边的变量都要是 long long；如果只把结果赋给 long long、而 a、b 还是 int，右边会先按 int 算错再赋值，这就是经典的"爆 int"。CSP-J 2022 复赛第一题《乘方》考的就是这个。

