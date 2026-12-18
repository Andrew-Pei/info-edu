# 信息竞赛入门 OJ（配套前两课 · 选拔班）

面向初一学生的信息竞赛入门在线评测网站，是 `../ppt/` 课件的配套练习。定位**聚焦、友好、不劝退**：题目是普通入门题 + 一点趣味数学题，不涉及循环、EOF、格式化、ASCII 等过早的概念。参考 `cpp-oj` 制作，**C++ 代码直接在浏览器里解释运行**，不需要编译器、不上传学生代码。

直接双击 `index.html` 打开即可，无需参数、无需联网。

## 一、现在的内容

| 课程 | 主题 | 题量 |
| --- | --- | --- |
| 第 1 课 | 走进信息竞赛（代码框架 + 输出） | 6 基础 + 3 编程 + 1 进阶 |
| 第 2 课 | 变量与输入输出（声明变量 + cin/cout + A+B + long long 大数） | 6 基础 + 7 编程 + 1 进阶 |

- 题库共 **24 题 / 380 分**（选择、判断、读程序、编程四种题型，32 个测试点）。
- 题型对应课件的竞赛内容：单选、判断、读程序、完善程序属初赛选择题，编程题属复赛。
- 内容梯度：
  - 第 1 课：程序从哪开始、初赛题型、固定代码框架、cout 输出、读程序写结果、打印星号塔（带形状示意图）、我的名片。
  - 第 2 课：声明变量、为什么要声明、cin 连读、赋值、A+B、两倍的数、三个数的和、交换输出、长方形周长、**大数读出来 / 大数相乘（long long，CSP-J 高频考点）**、鸡兔同笼（趣味）。
- 进阶题（a1）链式解锁：做完前一题才开下一题；选做，不计入解锁条件。
- 编程题按测试点逐个运行，返回 AC / WA / CE / TLE / RE。
- 所有代码统一用万能头 `#include <bits/stdc++.h>`，判题端会自动展开为解释器认识的头文件，学生照课件抄写即可运行。

题目 id 用 `c1-` / `c2-` 前缀，与原 `cpp-oj` 的 `w1-` / `w2-` 完全隔离，不会串成绩。

## 二、课堂怎么用

1. 打开网站，填**姓名 + 班级（数字）+ 学号**登录。**当前未启用名单校验**，任意三项都能进入；成绩自动上报到云端，本机浏览器也会留一份。
2. 进入对应课程做题；编程题可点「自测运行」自己给输入看输出，不计分。
3. 点「提交判题」立刻看到每个测试点的结果；做错可反复改，分数取最高的一次。
4. 教师端：姓名填 `admin`、班级 `0`、学号 `0` 进入。首次进入需在本机设置密码（至少 4 位，只存哈希）。教师端可看全班成绩表、完成率、CSV 导出与导入合并。

**云端同步（已启用）**：已接入 Supabase（与 Python/C++ OJ 共用项目和 `oj_submissions` 表）。学生提交自动上报，教师端进入时自动拉取全班成绩；断网时成绩先入本机队列，联网后补传。题目 id 用 `c1-`/`c2-` 前缀，合并按题库白名单过滤，与学生 OJ 的 `w` 前缀成绩互不干扰。

- 配置在 `js/cloud-config.js`（publishable key 本就可公开）。**需要退回纯本机模式**：把 `url` / `anonKey` 改回空字符串即可；网络故障时也会静默降级为本机模式。
- CSV 仍可用：教师端「导出明细」备份，「导入合并」把外部 CSV 并进来。
- 建表 SQL 见 `tools/supabase-web.sql`（项目里已建好，无需重复执行）。

## 三、判题引擎

使用 JSCPP 2.0.9（MIT）在浏览器内解释执行 C++，判题跑在 Web Worker 里，死循环不会卡死页面，超时强制终止。

> **64 位整数支持**：本站的 `vendor/jscpp.js` 是基于 JSCPP 2.0.9 源码改造的 **BigInt 内核版本**（原版用 JS Number 只有 53 位精度）。`long long` 现在**完整精确支持到 9.2×10¹⁸**：大数字面量（`long long a = 10000000000;`）、`cin` 读入大数、四则运算与比较全部正确。注意：这是竞赛 OJ 专用引擎，`cpp-oj` 仍是原版引擎，两者互不影响。

- **万能头兼容**：提交代码里的 `#include <bits/stdc++.h>` 会在判题前自动展开为 `<iostream>/<iomanip>/<cstdio>/<cmath>/<cstring>/<cstdlib>`，与课件写法一致（改动见 `js/judge.js` 与 `tools/build.js` 的 `expandUniversalHeader`）。
- **支持**：`cin/cout/endl`、int/double/char、**long long（64 位精确）**、if/else、switch、for/while、数组、函数、递归、`iomanip`、`cmath`、`cstdio`、三目运算符。
- **暂不支持**：`string` 类、`vector`、`max()`/`min()`、`sort` 等 STL，以及 `char(x)` 函数式强制转换。前两节课用不到这些。
- 输出比对忽略行尾空格与末尾空行，数字按数值比较（允许 1e-6 误差）。
- 已验证：全部 12 道编程题（含 2 道 long long 教学题）标准答案均 AC，WA / CE / TLE 分类正确，回归测试 **34 项全过**（`node tools/test-judge.js`）。

## 四、改题 / 加课（教师本地操作）

源文件是 `tools/bank.source.js`（含标准答案）；`tools/adv.extra.js` 是进阶题扩展包（当前留空）。改完执行：

```bash
node tools/build.js
```

脚本会：用网站同一个解释器实跑每道编程题的标准答案生成期望输出；实跑每道「读程序写结果」题核对答案；再生成 `js/data.js`（题干，已剥离答案）、`js/answers.js`（答案，Base64）和 `tools/answer-key.md`（教师参考答案）。

题面配图：给题目加 `figure: 'img/xxx.svg'` 字段即可在题干下显示图片（图片放 `oj/img/`），例如星号塔题的 `img/star-tower.svg`。

加第 3 课：在 `bank.source.js` 的 `weeks` 里追加一个对象（`id: 3`，题目 id 用 `c3-` 前缀），重新构建即可；前端课程目录、进度、解锁都按 `weeks` 自动生成，无需改页面。

注意：`js/data.js` 与 `js/answers.js` 是生成文件，不要手动编辑。

## 五、目录结构

```
index.html              页面入口
css/style.css           样式
vendor/jscpp.js         浏览器内 C++ 解释器（离线 bundle）
img/star-tower.svg      星号塔题的输出形状示意图
js/data.js              课程与题库（自动生成，无答案）
js/answers.js           答案数据（自动生成，Base64）
js/hash.js              姓名+班号摘要算法
js/roster.js            名单摘要（当前为空 = 不校验）
js/secure.js            答案数据解码
js/judge-worker.js      判题 Worker
js/judge.js             判题引擎（万能头展开、输出比对、AC/WA/CE/TLE/RE、评分）
js/store.js             本机成绩、CSV 导入导出、云端记录合并
js/cloud-config.js      Supabase 配置（已填 = 云端已启用；清空即退回纯本机）
js/cloud.js             云端成绩同步（失败静默降级为本机）
js/app.js               页面与交互（含教师端）
tools/bank.source.js    题库源（含标准答案）
tools/adv.extra.js      进阶题扩展包（当前留空）
tools/build.js          题库构建与校验（含万能头展开）
tools/answer-key.md     教师参考答案（自动生成）
```

## 六、部署

静态站点即可，GitHub Pages / 任意静态托管都行；把 `../ppt/` 和 `oj/` 一起部署，两个目录分别访问。判题全在浏览器完成，无服务器成本。
