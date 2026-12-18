# info-edu 仓库完整探索报告

> 探索时间：2026-12-18　｜　仓库：`Andrew-Pei/info-edu`（public）
> 本地路径：`C:/Users/28444/WorkBuddy/2026-12-18-20-06-21/info-edu`
> 规模：181 文件 / 66 目录 / 约 14 MB（含 .git）；12 次提交；main 分支
> 定位：初一信息科技课件总仓 —— Python/C++ 16 周课件与配套在线评测，GitHub Pages 单站点

---

## 1. 整体架构

```
andrew-pei.github.io/info-edu/   ← 根目录 index.html 导航页（7 张卡片）
├── python-ppt/            互动课件（Python 16 周）
├── cpp-ppt/               互动课件（C++ 16 周）
├── python-oj/             Python 在线评测（128 题 / 2160 分）
├── cpp-oj/                C++ 在线评测（118 题 / 2340 分）
├── python-learning/       Python 自学站点（8 页）
├── typing-speed-test/     打字速度测试（单文件 React）
└── info-olympiad/      信息竞赛入门
    ├── ppt/               课件（2 课）
    └── oj/                配套 OJ（24 题 / 380 分，BigInt 内核支持 64 位 long long）
```

- 全仓**纯静态**，无后端、无构建步骤；`.nojekyll` 保证 GitHub Pages 正常托管。
- 每个子目录原是一个独立仓库，合并时保持内部结构与相对路径不变，可单独双击 `index.html` 离线使用。
- 唯一外部服务：Supabase（仅成绩同步，可选）；唯一 CDN 依赖：`typing-speed-test`。

## 2. 课件模块（python-ppt / cpp-ppt / info-olympiad/ppt）

三套课件**共用完全相同**的 `assets/presentation-enhancements.js`（MD5 一致），是同一框架的三份内容实例。

**机制**
- 每个 `weekNN/index.html` 是单文件：样式与基础翻页脚本内联，再引 `../assets/presentation-enhancements.{css,js}?v=2`。
- 逐条显现：非标题元素自动拆成 step（`ul.points` 按 `li`、`.toc`/`.grid` 按单元格），封面 `.cover` 与尾页 `.end` 整页出现；`data-no-frag` 可排除。
- 交互：空格/方向键/PageUp-Down/点击/滚轮/触摸滑动翻页，`Home`/`End` 跳首尾，`F` 全屏；进页先亮第一条，回退逐条收回。
- 可靠性处理：剪贴板 API 不可用时降级 `execCommand('copy')`；选中文本时不翻页；`MutationObserver` 同步无障碍属性与页面-step。
- cpp-ppt 独有 `assets/img/` 课堂插图（16 张 PNG），`has-figure` 类触发两栏版式。

**课程结构**：均为 16 周（Python/C++），第 8、16 周为测评；info-olympiad 目前 2 课，定位“聚焦、友好、不劝退”，代码统一用万能头 `#include <bits/stdc++.h>`。

## 3. 在线评测 OJ（三套同源框架）

| | python-oj | cpp-oj | info-olympiad/oj |
|---|---|---|---|
| 判题引擎 | Skulpt（Python 解释器） | JSCPP 2.0.9（C++ 解释器） | JSCPP 2.0.9 |
| 题库 | 128 题 / 2160 分 | 118 题 / 2340 分 | 24 题 / 380 分 |
| 运行位置 | Web Worker，主线程降级 | Web Worker | Web Worker |
| 名单校验 | 明文名单 364 人（初2029级 7 个班） | SHA-256 摘要名单，无明文 | 关闭（`OJ_ROSTER = null`） |
| 云端同步 | 已启用 | 已启用 | 关闭（config 留空） |
| 教师密码 | 本机哈希，首次自设 | 本机哈希，首次自设 | 本机哈希，首次自设 |

**判题流程**（以 python-oj 的 `js/judge.js` 为例）
1. 编程题逐测试点跑学生代码，输出比对：忽略行尾空格/末尾空行，数字按数值比较（1e-6 误差）。
2. 状态分类 AC / WA / CE / TLE / RE；语法错误提前中断，剩余测试点补记同状态；按通过比例给分。
3. Worker 超时强制终止防死循环；`file://` 下 Worker 被拒时降级主线程执行。
4. 客观题（选择/判断/读程序/填空）直接比对 `OJAnswers`。
5. info-olympiad 版额外做**万能头展开**：提交里的 `<bits/stdc++.h>` 判题前替换为解释器认识的头文件。

**构建流程**：教师编辑 `tools/bank.source.js`（+ `adv.extra.js`/`weeks/wNN.js`）→ `node tools/build.js` → 用与网站**同一个解释器**实跑标准答案生成测试点期望输出、校验读程序题答案 → 生成 `js/data.js`（题干，已剥离答案）、`js/answers.js`（答案 Base64 打包）、`tools/answer-key.md`。有任何不一致直接报错退出。

**成绩与云端**
- 本机 `localStorage` 存成绩；Supabase 表 `oj_submissions` 以流水方式追加，每次提交一行，前端按“姓名+班级+题目 ID”取最高分。
- python-oj / cpp-oj 共用同一 Supabase 项目（`xpnhjoktlkhonqvxpxmw.supabase.co`），独立表、互不串成绩；info-olympiad 已接入 Supabase（共用项目/表，题目 id 用 c 前缀隔离）。
- 断网先入本机待传队列，联网补传；云端读失败重试 3 次；教师端全量拉取按 1000 行分页。
- CSV 导出/多文件合并通道，适配机房还原卡场景；历史班级键做兼容归一化。

## 4. 自学站点与工具

- **python-learning**：8 个静态页（首页/基础语法/数据类型/控制结构/函数与模块/常用算法/练习/大纲）+ `styles.css` + `script.js`（滚动高亮、平滑锚点、答案开关、复制按钮、IntersectionObserver 入场、移动端菜单）。纯静态无依赖。
- **typing-speed-test**：649 行单文件，React 18 + Babel + Tailwind + Google Fonts 全部走 CDN —— **全仓唯一不离线可用**的模块，校园内网若无外网会打不开。

## 5. 关键发现与隐患

1. **明文学生名单**：`python-oj/js/roster.js` 里 364 名学生的姓名、班级、学号是**明文**公开在前端的；而 `cpp-oj` 已改为 SHA-256 摘要。仓库是 public，任何人都可读取。建议按 cpp-oj 方式改摘要化。
2. **Supabase anon key 公开**：`cloud-config.js` 里的 `sb_publishable_...` 是设计上可公开的 publishable key，但配合宽松 RLS（允许匿名读全部成绩、通过 RPC 匿名追加），知道网址的人能读取/写入成绩表。README 已注明“不适合高利害正式考试”。
3. **`oj_web_cleanup()` 权限过宽**：`tools/supabase-web.sql` 把清理函数的 EXECUTE 授予 `anon`，任何匿名用户可调用它删除测试账号流水（影响面有限，但应收回）。
4. **文档与现实不一致**：
   - `cpp-oj/README.md` 第 98 行称 `tools/bank.source.js`“本地才有，不在仓库里”，但该文件实际**已纳入 Git**（60 KB，含答案），第 91 行也说纳入版本管理 —— 自相矛盾。既已入库，等于标准答案公开，需明确其定位。
   - `python-ppt/README.md` 第 38 行仍写配套 OJ 目录为 `grade7-python-oj/`，实际已改名 `python-oj/`。
   - `cpp-ppt/README.md`、`python-learning/README.md` 仍指向各自独立旧域名，总仓实际统一在 `info-edu/` 子路径下。
5. **三套 OJ 代码分叉演进**：`hash.js`/`secure.js` 三套完全一致，`store.js`/`cloud.js`/`judge-worker.js` 在 cpp 与竞赛版一致而 Python 版不同，`app.js`/`judge.js`/`roster.js` 三套各异。修复共性问题需改多处，容易漏同步。
6. **测评答案非加密**：`answers.js` 仅 Base64，README 已明示“不是加密”，测评周需现场管理。

## 6. 维护入口速查

| 要改什么 | 改哪里 |
|---|---|
| 课件内容 | 对应 `weekNN/index.html`；交互规则改任一 `presentation-enhancements.js` 后同步三处 |
| 课件插图 | `cpp-ppt/assets/img/`，按 `wNN-xxx.png` 命名，正文用 `<figure class="figure">` |
| OJ 题目/答案 | `tools/bank.source.js`（+ 扩展包 / `weeks/wNN.js`）→ `node tools/build.js` |
| 学生名单 | python-oj 直接编辑 `roster.js`；cpp-oj 改本地明文名单后跑 `tools/build-roster.js` |
| 云端开关 | 各 OJ 的 `js/cloud-config.js`（留空即关闭） |
| 云端表结构 | `tools/supabase.sql`（Python）/ `tools/supabase-web.sql`（C++/竞赛） |
| 新增子项目 | 拷入目录 + 改根 `index.html` 卡片 + 改根 README 表格 |
| 发布 | `git push origin main`，GitHub Pages 自动更新 |

---

结论：这是一个设计成熟、面向课堂实际场景（离线、机房还原卡、防冒名、CSV 汇总）的教学站点集合，课件/OJ 框架复用度高、构建校验严谨。主要待处理项是**明文名单的隐私风险**、**Supabase 匿名权限收紧**，以及**文档与代码的几处过时/矛盾引用**。
