# 教师参考答案

共 2 周 / 32 题 / 620 分。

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

### c1-9 找错：改好第一个程序（code，20 分）

标准答案：

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
    cout << "Hello, OI!" << endl;
    return 0;
}
```

讲评：第一处：cout 那条语句末尾少了分号；第二处：C++ 区分大小写，return 必须全部小写。改完运行，屏幕上应当只有一行 Hello, OI!。

### c1-a1 空心方框（code，30 分）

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

### c1-a2 等腰三角形（code，30 分）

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

### c1-a3 文字卡片边框（code，30 分）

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

### c1-a4 菱形（code，30 分）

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

### c1-a5 沙漏（code，30 分）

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

### c2-1 刚声明的变量（choice，10 分）

答案：C. 已经为 a 留好了空间，但里面还没有存值，使用前要先赋值

讲评：int a; 只是向电脑申请了一块存整数的空间并起名 a，不会自动放一个值进去。使用变量参与计算前必须先赋值；如果想一开始就是 0，要写成 int a = 0;。

### c2-2 读入一个数（choice，10 分）

答案：A. cin >> a;

讲评：cin 是输入，箭头朝变量（>>）；cout 是输出，箭头朝屏幕（<<）。cin 后面写变量名 a，不能加引号。

### c2-3 一次读两个数（judge，10 分）

答案：错误

讲评：cin 会自动跳过空格和换行。写成 3 5，或者把 3 和 5 分两行写，都能正确读进 a 和 b。

### c2-4 用自己更新自己（judge，10 分）

答案：正确

讲评：先算右边：a + 2 = 7；再把 7 存回左边的 a。所以 a 从 5 变成了 7。

### c2-5 读程序：交换变量（output，10 分）

答案：`5 3 3`

讲评：t 先存下 a 原来的值 3；a 变成 b 的值 5；b 再拿到 t 里的 3。交换完成后 a=5、b=3，而 t 里仍然是 3，所以输出 5 3 3。

### c2-6 读程序：一步步算（output，10 分）

答案：`19 7`

讲评：a 先变成 4×3=12；b = 12-5=7；最后 a = 7+12=19。每一步都用变量当时的值来算，所以结果是 19 7。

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

讲评：先 cin 读入两个数，再输出表达式 a+b。只输出结果本身，不要写“和是”之类的提示语。

### c2-8 长方形的周长和面积（code，20 分）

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

### c2-9 买文具（code，20 分）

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

### c2-10 一共多少分钟（code，20 分）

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

### c2-11 找错：输入输出方向（code，20 分）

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

讲评：int 大约只能存到 ±21 亿；更长的整数要用 long long，范围约 ±9.2×10¹⁸。用 cin、cout 读写 long long 和 int 的写法完全一样，只把类型换成 long long。

### c2-13 大数相乘（code，20 分）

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

### c2-a1 鸡兔同笼（code，30 分）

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

### c2-a2 和差问题（code，30 分）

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

### c2-a3 三位数的数字和（code，30 分）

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

### c2-a4 秒数换算（code，30 分）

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

### c2-a5 年龄问题（code，30 分）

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

