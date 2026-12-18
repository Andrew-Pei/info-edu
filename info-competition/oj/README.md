# 信息竞赛入门 OJ（配套前两课 · 选拔班）

面向**选拔出来的初一学生**的信息竞赛入门在线评测网站，是 `../ppt/` 课件的配套练习。题目比普通入门班**更多、更难**：加入循环、EOF 多组输入、格式化输出、ASCII 运算和趣味题。参考 `cpp-oj` 制作，**C++ 代码直接在浏览器里解释运行**，不需要编译器、不上传学生代码。

直接双击 `index.html` 打开即可，无需参数、无需联网。

## 一、现在的内容

| 课程 | 主题 | 题量 |
| --- | --- | --- |
| 第 1 课 | 走进信息竞赛（第一个程序） | 11 基础 + 3 进阶 |
| 第 2 课 | 变量与输入输出（A+B 与进阶技巧） | 14 基础 + 5 进阶 |

- 题库共 **33 题 / 590 分**（选择、判断、读程序、编程四种题型，51 个测试点）。
- 难度梯度：
  - 基础：输出图案、转义字符、A+B、两倍的数、保留两位小数。
  - 进阶：菱形（循环嵌套）、多组 A+B（读到 EOF）、数字反转、各位数字之和、时间换算、鸡兔同笼（趣味）。
- 进阶题按 a1→a2→a3→… 链式解锁：做完前一题才开下一题；选做，不计入解锁条件。
- 编程题按测试点逐个运行，返回 AC / WA / CE / TLE / RE；基础题就有 4–5 组测试点，只过样例拿不到满分。

题目 id 用 `c1-` / `c2-` 前缀，与原 `cpp-oj` 的 `w1-` / `w2-` 完全隔离，不会串成绩。

## 二、课堂怎么用

1. 打开网站，填**姓名 + 班级（数字）+ 学号**登录。**当前未启用名单校验**，任意三项都能进入；成绩存在这台电脑的浏览器里。
2. 进入对应课程做题；编程题可点「自测运行」自己给输入看输出，不计分。
3. 点「提交判题」立刻看到每个测试点的结果；做错可反复改，分数取最高的一次。
4. 教师端：姓名填 `admin`、班级 `0`、学号 `0` 进入。首次进入需在本机设置密码（至少 4 位，只存哈希）。教师端可看全班成绩表、完成率、CSV 导出与导入合并。

**换电脑 / 机房还原卡**：默认纯本机模式，成绩不会自动同步。用教师端的「导出明细」拿到 CSV，拷到另一台机器「导入合并」即可汇总。

**开启云端同步（可选）**：在 `js/cloud-config.js` 填入 Supabase 的 `url` + publishable key，并建好 `oj_submissions` 表与 `oj_web_submit` 函数（见 `tools/supabase-web.sql`），提交会自动上报；填回空字符串即关闭，失败时静默降级为本机模式。

## 三、判题引擎

使用 JSCPP 2.0.9（MIT）在浏览器内解释执行 C++，判题跑在 Web Worker 里，死循环不会卡死页面，超时强制终止。

- **支持**：`#include <iostream>`、`cin/cout/endl`、int/double/char、if/else、switch、for/while/do-while、break/continue、数组（含多维）、函数、递归、`iomanip`（fixed/setprecision）、`cmath`（sqrt/abs）、`cstdio`（printf/scanf）、三目运算符。
- **暂不支持**：`string` 类、`vector`、`max()`/`min()`、`sort` 等 STL，以及 `long long`、`char(x)` 函数式强制转换。需要比大小就自己写 if；字符转换写成 `char d = c + 32;`；大数题用 Dev-C++ 本地练。
- 输出比对忽略行尾空格与末尾空行，数字按数值比较（允许 1e-6 误差）。
- 已验证：33 题的全部 18 道编程题标准答案均 AC，WA/CE/TLE 分类正确（回归测试 25 项全过）。

## 四、改题 / 加课（教师本地操作）

源文件是 `tools/bank.source.js`（含标准答案）；`tools/adv.extra.js` 是进阶题扩展包（当前留空）。改完执行：

```bash
node tools/build.js
```

脚本会：用网站同一个解释器实跑每道编程题的标准答案生成期望输出；实跑每道「读程序写结果」题核对答案；再生成 `js/data.js`（题干，已剥离答案）、`js/answers.js`（答案，Base64）和 `tools/answer-key.md`（教师参考答案）。

加第 3 课：在 `bank.source.js` 的 `weeks` 里追加一个对象（`id: 3`，题目 id 用 `c3-` 前缀），重新构建即可；前端课程目录、进度、解锁都按 `weeks` 自动生成，无需改页面。

注意：`js/data.js` 与 `js/answers.js` 是生成文件，不要手动编辑。

## 五、目录结构

```
index.html              页面入口
css/style.css           样式
vendor/jscpp.js         浏览器内 C++ 解释器（离线 bundle）
js/data.js              课程与题库（自动生成，无答案）
js/answers.js           答案数据（自动生成，Base64）
js/hash.js              姓名+班号摘要算法
js/roster.js            名单摘要（当前为空 = 不校验）
js/secure.js            答案数据解码
js/judge-worker.js      判题 Worker
js/judge.js             判题引擎（输出比对、AC/WA/CE/TLE/RE、评分）
js/store.js             本机成绩、CSV 导入导出、云端记录合并
js/cloud-config.js      云服务配置（当前留空 = 纯本机）
js/cloud.js             云端成绩同步（可选，失败静默降级）
js/app.js               页面与交互（含教师端）
tools/bank.source.js    题库源（含标准答案）
tools/adv.extra.js      进阶题扩展包（当前留空）
tools/build.js          题库构建与校验
tools/answer-key.md     教师参考答案（自动生成）
```

## 六、部署

静态站点即可，GitHub Pages / 任意静态托管都行；把 `../ppt/` 和 `oj/` 一起部署，两个目录分别访问。判题全在浏览器完成，无服务器成本。
