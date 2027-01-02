/* 本地数据层：学生身份、提交记录、成绩统计、CSV 导入导出 */
(function () {
  'use strict';
  // 三套 OJ（python-oj / cpp-oj / 本信竞 OJ）曾共用 oj_data_v1，导致名单互相串。
  // 这里改用独立键；LEAGCY_KEY 仅用于首次升级时一次性迁入本机历史数据。
  var KEY = 'oj_olympiad_data_v1';
  var LEGACY_KEY = 'oj_data_v1';
  var DRAFT_PREFIX = 'oly_draft_';
  var meta = window.OJ_DATA.meta;
  var GRADES = ['初2029级', '初2028级', '初2027级', '高2029级', '高2028级', '高2027级'];
  var DEFAULT_GRADE = '初2029级';
  // 教师端隐藏名单：历史测试残留账号，不进成绩表/切班列表/统计。
  // 测试登录账号 测试/0/0 本身仍可登录学生视角，但其成绩记录不对外显示。
  var HIDDEN_NAMES = { '测试': 1, '小明': 1, '测试生': 1, '云测': 1, '云测2': 1 };
  function isHiddenName(n) { return !!HIDDEN_NAMES[String(n || '').trim()]; }
  // 云端历史数据用「初一(N)班 M号」表示初2029级；键名沿用该格式以兼容 3571 行老成绩
  function normalizeKlass(s) { return String(s || '').replace(/^初一(?=\()/, '初2029级'); }
  function canonKlass(s) { return String(s || '').replace(/^初2029级(?=\()/, '初一'); }
  function gradeOf(klass) {
    var s = String(klass || '').trim();
    if (/^初一/.test(s)) return '初2029级'; // 兼容老格式「初一(18)班」「初一一十八班」
    var m = s.match(/^(初|高)\d{4}级/);
    return m ? m[0] : '';
  }
  function makeKlass(grade, cNo, no) {
    var g = GRADES.indexOf(grade) >= 0 ? grade : DEFAULT_GRADE;
    return g + '(' + cNo + ')班 ' + no + '号';
  }

  function defaults() {
    return {
      version: 1,
      students: [],
      currentId: null,
      machineId: uid().slice(1, 6),
      pending: [],
      settings: {
        // 不在发布文件里预置教师密码：本机首次进入教师端时由使用者设置
        teacherPassword: '',
        siteTitle: meta.title,
        school: meta.school,
        showAnalysis: true,
        sequentialUnlock: false,
        showExpected: true,
        examShowFeedback: false
      }
    };
  }

  /* 首次切换到独立键：从旧的共享键 oj_data_v1 一次性迁移。
     只保留"有本题库题目提交记录"的学生（按 pid 白名单过滤），
     别的 OJ 串进来的学生没有任何 c 前缀提交，会被自动剔除，名单由此变干净。 */
  function migrateLegacy() {
    try {
      if (localStorage.getItem(KEY)) return; // 新键已有数据，不重复迁移
      var legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || 'null');
      if (!legacy || !Array.isArray(legacy.students)) return;
      var pm = problemMap();
      var kept = [];
      legacy.students.forEach(function (s) {
        var subs = {}, has = false;
        Object.keys(s.submissions || {}).forEach(function (pid) {
          if (pm[pid]) { subs[pid] = s.submissions[pid]; has = true; }
        });
        if (has) { s.submissions = subs; kept.push(s); }
      });
      var d = defaults();
      d.students = kept;
      d.pending = (legacy.pending || []).filter(function (r) { return r && pm[r.pid]; });
      if (legacy.currentId && kept.some(function (s) { return s.id === legacy.currentId; })) d.currentId = legacy.currentId;
      if (legacy.settings) Object.keys(d.settings).forEach(function (k) {
        if (legacy.settings[k] !== undefined) d.settings[k] = legacy.settings[k];
      });
      if (legacy.machineId) d.machineId = legacy.machineId;
      localStorage.setItem(KEY, JSON.stringify(d));
    } catch (e) { console.warn('旧数据迁移失败，将使用空名单', e); }
  }
  migrateLegacy();

  var data;
  try {
    data = JSON.parse(localStorage.getItem(KEY)) || defaults();
    var d = defaults();
    Object.keys(d.settings).forEach(function (k) {
      if (data.settings[k] === undefined) data.settings[k] = d.settings[k];
    });
    // 站点标题等展示配置跟随线上 data.js，避免老浏览器 localStorage 里的旧标题一直覆盖新值
    data.settings.siteTitle = meta.title;
    if (!Array.isArray(data.students)) data.students = [];
    if (!Array.isArray(data.pending)) data.pending = [];
    if (!data.machineId) { data.machineId = uid().slice(1, 6); }
    // 本地老格式升级为带年级的新文本；云端读取仍走 canonKlass 兼容旧键
    data.students.forEach(function (s) { s.klass = normalizeKlass(s.klass); });
    // 清除历史测试残留账号及其成绩
    data.students = data.students.filter(function (s) { return !isHiddenName(s.name); });
    dedupeStudents();
    migratePoints();
    save();
  } catch (e) { data = defaults(); }

  /* ---------- 分值折算 ----------
     题库调整过单题分值（如进阶题 30→20、第2课 10→5 / 20→10）后，本机和云端的老记录仍带着
     当时的满分 maxScore 与旧分数。若直接拿旧分数去比新满分，旧分制下的部分分（如 20/30）
     会 ≥ 新满分（20），被误判成“已完成”，周格显示成黑色。这里统一按“当时的满分”折算到
     当前分值，并且“是否完成”只按当时是否 AC（全部测试点通过）判断。 */
  function problemMap() {
    var m = {};
    (window.OJ_DATA.weeks || []).forEach(function (w) {
      (w.problems || []).forEach(function (p) { m[p.id] = p; });
    });
    return m;
  }
  function normRecord(r, p) {
    if (!r || !p) return { score: 0, full: false };
    var sc = Number(r.bestScore !== undefined ? r.bestScore : r.score) || 0;
    var mx = Number(r.maxScore !== undefined ? r.maxScore : r.max_score) || p.points || 0;
    var full = r.bestStatus === 'AC' || r.status === 'AC' || (mx > 0 && sc >= mx);
    if (!mx || mx === p.points) return { score: Math.min(sc, p.points), full: full };
    // 旧分制：满分记录记当前满分，部分分按比例向下取整并保证不会等于满分
    var conv = full ? p.points : Math.max(0, Math.min(p.points - 1, Math.floor(sc * p.points / mx)));
    return { score: conv, full: full };
  }
  // 把本机已有的旧分制成绩、待上传队列就地折算为当前分值（幂等，已折算的跳过）
  function migratePoints() {
    var pm = problemMap(), changed = false;
    (data.students || []).forEach(function (s) {
      Object.keys(s.submissions || {}).forEach(function (pid) {
        var p = pm[pid], r = s.submissions[pid];
        if (!p || !r) return;
        if (Number(r.maxScore) === p.points) return;
        var n = normRecord(r, p);
        r.score = n.score; r.bestScore = n.score; r.maxScore = p.points;
        r.bestStatus = n.full ? 'AC' : (r.bestStatus === 'AC' ? 'WA' : (r.bestStatus || r.status || 'WA'));
        changed = true;
      });
    });
    (data.pending || []).forEach(function (r) {
      var p = r && pm[r.pid];
      if (!p) return;
      if (Number(r.maxScore) === p.points) return;
      var n = normRecord(r, p);
      r.score = n.score; r.maxScore = p.points;
      r.status = n.full ? 'AC' : (r.status === 'AC' ? 'WA' : (r.status || 'WA'));
      changed = true;
    });
    if (changed) save();
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); }
    catch (e) { console.warn('本地存储写入失败', e); }
  }

  function uid() {
    return 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function findStudent(name, klass) {
    var n = String(name || '').trim(), k = canonKlass(String(klass || '').trim());
    return data.students.find(function (s) { return s.name === n && canonKlass(s.klass) === k; }) || null;
  }

  function zhNumber(s) {
    var d = { 零: 0, 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
    if (s === '十') return 10;
    var p = s.split('十');
    if (p.length === 2) return (p[0] ? d[p[0]] : 1) * 10 + (p[1] ? d[p[1]] : 0);
    return d[s] === undefined ? null : d[s];
  }

  // 从班级文本中提取班号数字，兼容「初一(18)班30号」「初一十八班」「初一一班」
  function classNo(klass) {
    var s = String(klass || '').replace(/[（(]/g, '(').replace(/[)）]/g, ')');
    var m = s.match(/\((\d+)\)\s*班/) || s.match(/(\d+)\s*班/);
    if (m) return parseInt(m[1], 10);
    m = s.replace(/^初[一二三]/, '').match(/([零一二三四五六七八九十]+)\s*班/);
    return m ? zhNumber(m[1]) : null;
  }

  // 从班级文本中提取学号数字（「…12号」或结尾独立数字）；提取不到返回 null
  function noOf(klass) {
    var s = String(klass || '');
    var m = s.match(/(\d+)\s*号/) || s.match(/(\d+)\s*$/);
    return m ? parseInt(m[1], 10) : null;
  }

  function studentNo(s) { return s.no || noOf(s.klass); }

  // 成绩表只显示班级，不重复带学号
  function classLabel(klass) { return String(klass || '').replace(/\s*\d+\s*号\s*$/, '').trim(); }
  // 只取 "(N)班"，去掉年级前缀与学号；例如 初2029级(3)班 39号 → (3)班
  function classOnly(klass) {
    var s = String(klass || ''), m = s.match(/\([^)]*\)\s*班/);
    if (m) return m[0].replace(/\s+/, '');
    return s.replace(/\s*\d+\s*号\s*$/, '').trim();
  }

  // 同一人的旧记录（班级格式不同、学号缺失）可能在多次同步中建成多行。
  // 按「姓名 + 班号 + 学号」合并；一边有学号时视为同一人，取每题最高分。
  function dedupeStudents() {
    var keep = [];
    data.students.forEach(function (s) {
      var cn = classNo(s.klass), no = studentNo(s), g = gradeOf(s.klass);
      var hit = keep.find(function (x) {
        if (x.name !== s.name || gradeOf(x.klass) !== g || classNo(x.klass) !== cn) return false;
        var xn = studentNo(x);
        return (xn == null || no == null || xn === no);
      });
      if (!hit) { keep.push(s); return; }
      // 优先保留有学号、班级格式更规范的记录
      var sGood = (no != null ? 2 : 0) + (/^\S+\(\d+\)班$/.test(classLabel(s.klass)) ? 1 : 0);
      var hNo = studentNo(hit);
      var hGood = (hNo != null ? 2 : 0) + (/^\S+\(\d+\)班$/.test(classLabel(hit.klass)) ? 1 : 0);
      var target = sGood > hGood ? s : hit, source = target === s ? hit : s;
      if (no != null && target.no == null) target.no = no;
      if (target.createdAt > source.createdAt) target.createdAt = source.createdAt;
      Object.keys(source.submissions || {}).forEach(function (pid) {
        var a = source.submissions[pid], b = target.submissions[pid];
        if (!b || (Number(a.bestScore || a.score || 0) > Number(b.bestScore || b.score || 0))) target.submissions[pid] = a;
        else {
          b.tries = Math.max(Number(b.tries) || 0, Number(a.tries) || 0);
          b.lastAt = Math.max(Number(b.lastAt) || 0, Number(a.lastAt) || 0);
        }
      });
      if (data.currentId === source.id) data.currentId = target.id;
    });
    if (keep.length !== data.students.length) data.students = keep;
  }

  function ensureStudent(name, klass, no) {
    var n = String(name || '').trim(), k = normalizeKlass(String(klass || '').trim());
    var cn = classNo(k), g = gradeOf(k);
    // 规范化匹配：姓名 + 年级 + 班号须一致（不同年级同名同班不会串成绩）
    var s = data.students.find(function (x) {
      return x.name === n && gradeOf(x.klass) === g && cn !== null && classNo(x.klass) === cn;
    }) || findStudent(n, k);
    if (!s) {
      s = { id: uid(), name: n, klass: k, createdAt: Date.now(), submissions: {} };
      data.students.push(s);
    }
    if (no !== undefined && no !== null && String(no) !== '') s.no = parseInt(no, 10);
    data.currentId = s.id;
    save();
    return s;
  }

  function current() {
    return data.students.find(function (s) { return s.id === data.currentId; }) || null;
  }

  function switchStudent(id) {
    if (data.students.some(function (s) { return s.id === id; })) { data.currentId = id; save(); }
    return current();
  }

  function submit(pid, result, extra) {
    var s = current();
    if (!s) return null;
    var p = problemMap()[pid] || null;
    var old = s.submissions[pid] || { tries: 0, score: 0, status: '' };
    // 旧分制记录先折算到当前分值，再与新成绩比最高分，避免旧分虚高
    var oldN = normRecord(old, p || { points: result.maxScore || 0 });
    var rec = {
      status: result.status,
      score: result.score,
      maxScore: result.maxScore || (p ? p.points : 0),
      tries: (old.tries || 0) + 1,
      lastAt: Date.now(),
      lastCode: extra && extra.code || old.lastCode || '',
      lastAnswer: extra && extra.answer !== undefined ? extra.answer : (old.lastAnswer || ''),
      details: result.details || null
    };
    // 取历史最高分，重做错题不会掉分；是否已完成只看是否拿过 AC（全部测试点通过）
    rec.bestScore = Math.max(oldN.score, rec.score);
    rec.bestStatus = (oldN.full || rec.status === 'AC') ? 'AC' : (old.bestStatus || rec.status);
    s.submissions[pid] = rec;
    save();
    return rec;
  }

  function progress(student) {
    var weeks = window.OJ_DATA.weeks;
    var all = weeks.flatMap(function (w) { return w.problems; });
    var sub = student ? student.submissions : {};
    var solved = 0, score = 0, tried = 0;
    all.forEach(function (p) {
      var r = sub[p.id];
      if (r) {
        tried++;
        score += r.bestScore || r.score || 0;
        if (r.bestStatus === 'AC' || (r.bestScore || r.score || 0) >= p.points) solved++;
      }
    });
    var byWeek = weeks.map(function (w) {
      var ps = w.problems, ws = 0, wmax = 0, wdone = 0;
      var bscore = 0, bmax = 0, bdone = 0, btotal = 0;
      var adone = 0, atotal = 0;
      ps.forEach(function (p) {
        wmax += p.points;
        var r = sub[p.id];
        var sc = r ? (r.bestScore || r.score || 0) : 0;
        ws += sc;
        if (r && (r.bestStatus === 'AC' || sc >= p.points)) wdone++;
        if (!p.adv) {
          btotal++; bmax += p.points; bscore += sc;
          if (r && (r.bestStatus === 'AC' || sc >= p.points)) bdone++;
        } else {
          atotal++;
          if (r && (r.bestStatus === 'AC' || sc >= p.points)) adone++;
        }
      });
      return { week: w.id, title: w.title, exam: !!w.exam, score: ws, max: wmax, done: wdone, total: ps.length,
        basicScore: bscore, basicMax: bmax, basicDone: bdone, basicTotal: btotal,
        advDone: adone, advTotal: atotal };
    });
    // 完成度：某周基础任务全部完成记 1 分，某周进阶任务全部完成记 2 分（仅用于排序，不显示）
    var completion = 0;
    byWeek.forEach(function (w) {
      if (w.basicTotal > 0 && w.basicDone === w.basicTotal) completion += 1;
      if (w.advTotal > 0 && w.advDone === w.advTotal) completion += 2;
    });
    return {
      solved: solved, tried: tried, score: score, completion: completion,
      max: meta.totalPoints || all.reduce(function (a, p) { return a + p.points; }, 0),
      total: all.length, byWeek: byWeek
    };
  }

  function leaderboard() {
    return data.students.filter(function (s) { return !isHiddenName(s.name); }).map(function (s) {
      var p = progress(s);
      return {
        id: s.id, name: s.name, klass: s.klass, no: studentNo(s),
        solved: p.solved, score: p.score, completion: p.completion, max: p.max,
        grade: gradeOf(s.klass), cn: classNo(s.klass),
        rate: p.tried ? Math.round(p.solved / p.tried * 100) : 0,
        lastAt: Math.max.apply(null, [0].concat(Object.keys(s.submissions).map(function (k) { return s.submissions[k].lastAt || 0; })))
      };
    }).sort(function (a, b) { return b.completion - a.completion || b.solved - a.solved || a.name.localeCompare(b.name, 'zh'); });
  }

  /* CSV 工具 */
  function csvCell(v) {
    var s = String(v == null ? '' : v).replace(/"/g, '""');
    return /[",\n\r]/.test(s) ? '"' + s + '"' : s;
  }
  function csvParse(text) {
    var rows = [], row = [], cur = '', quoted = false;
    text = String(text).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (quoted) {
        if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else quoted = false; }
        else cur += c;
      } else if (c === '"') quoted = true;
      else if (c === ',') { row.push(cur); cur = ''; }
      else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
      else cur += c;
    }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (x) { return String(x).trim() !== ''; }); });
  }

  function exportSummaryCSV() {
    // 班级列只放纯班级（如 (3)班）：年级有独立列、学号有独立列，班级格不再重复它们。
    // 用每周成绩列取代原来的 通过题数/总题数/得分/满分/正确率；表头标注满分，单元格填得分。
    var weeks = window.OJ_DATA.weeks || [];
    var weekCols = weeks.map(function (w) {
      var full = (w.problems || []).reduce(function (a, p) { return a + (Number(p.points) || 0); }, 0);
      return '第' + w.id + '周(' + (full || 0) + '分)';
    });
    var head = ['姓名', '年级', '班级', '学号'].concat(weekCols).concat(['最近提交']);
    var lines = [head.map(csvCell).join(',')];
    var byId = {};
    data.students.forEach(function (s) { byId[s.id] = s; });
    leaderboard().forEach(function (r) {
      var s = byId[r.id];
      var byWeek = s ? progress(s).byWeek : [];
      var cells = weeks.map(function (w, i) {
        var bw = byWeek[i];
        return bw ? (bw.score || 0) : 0;
      });
      lines.push([r.name, r.grade, classOnly(r.klass), r.no == null ? '' : r.no].concat(cells)
        .concat([r.lastAt ? new Date(r.lastAt).toLocaleString('zh-CN') : '']).map(csvCell).join(','));
    });
    return lines.join('\n');
  }

  /* ───────────────── 教师端成绩表（每个学生一行） ─────────────────
     两种口径：
       1) exportWeekCSV(weekId)  某一课：一行一个学生，列是该课每道题的得分；
       2) exportTotalCSV()       总表：一行一个学生，列是每一课的得分 + 总分。
     都可以传 filterKey（教师端班级下拉的键「年级|班号」），只导当前筛选的班。
     行序按花名册（班号、学号、姓名），并额外给一列“排名”便于登分。 */
  function exportKey(klass) {
    var g = gradeOf(klass) || '其他年级';
    var c = classNo(klass);
    return g + '|' + (c === null || c === undefined ? '其他' : c);
  }
  function weekFull(w) {
    return (w.problems || []).reduce(function (a, p) { return a + (Number(p.points) || 0); }, 0);
  }
  function exportRows(filterKey) {
    var list = leaderboard().filter(function (r) { return !filterKey || exportKey(r.klass) === filterKey; });
    list.sort(function (a, b) {          // 花名册顺序：班号 → 学号 → 姓名
      var ca = (a.cn === null || a.cn === undefined) ? 9999 : a.cn, cb = (b.cn === null || b.cn === undefined) ? 9999 : b.cn;
      if (ca !== cb) return ca - cb;
      var na = (a.no === null || a.no === undefined) ? 9999 : a.no, nb = (b.no === null || b.no === undefined) ? 9999 : b.no;
      if (na !== nb) return na - nb;
      return String(a.name).localeCompare(String(b.name), 'zh');
    });
    return list;
  }
  function pct(a, b) { return b ? Math.round(a / b * 1000) / 10 + '%' : ''; }
  // 名次：只在这张表里排（并列同名次），表按学号顺序出，便于讲评时对着名单念
  function ranksOf(list, scoreOfRow) {
    var sorted = list.slice().sort(function (a, b) { return scoreOfRow(b) - scoreOfRow(a); });
    var rank = {}, prev = null, cur = 0;
    sorted.forEach(function (r, i) {
      var v = scoreOfRow(r);
      if (prev === null || v !== prev) { cur = i + 1; prev = v; }
      rank[r.r.id] = cur;
    });
    return rank;
  }

  function exportWeekCSV(weekId, filterKey) {
    var weeks = window.OJ_DATA.weeks || [];
    var w = weeks.filter(function (x) { return x.id === Number(weekId); })[0];
    if (!w) return '';
    var probs = w.problems || [], max = weekFull(w), byId = {};
    data.students.forEach(function (s) { byId[s.id] = s; });
    var list = exportRows(filterKey);
    var rows = list.map(function (r) {
      var s = byId[r.id], sub = (s && s.submissions) || {};
      var sum = 0, done = 0, lastAt = 0;
      var cells = probs.map(function (p) {
        var rec = sub[p.id];
        var sc = rec ? (rec.bestScore || rec.score || 0) : 0;
        sum += sc;
        if (rec && (rec.bestStatus === 'AC' || sc >= p.points)) done++;
        if (rec && (rec.lastAt || 0) > lastAt) lastAt = rec.lastAt;
        return sc;
      });
      return { r: r, cells: cells, sum: sum, done: done, lastAt: lastAt };
    });
    var rank = ranksOf(rows, function (x) { return x.sum; });
    var head = ['名次', '姓名', '年级', '班级', '学号'].concat(probs.map(function (p) {
      return p.id + '（' + p.points + '分）';
    })).concat(['本课得分', '本课满分', '完成题数', '得分率', '最近提交']);
    var lines = [head.map(csvCell).join(',')];
    rows.forEach(function (x) {
      lines.push([rank[x.r.id], x.r.name, x.r.grade, classOnly(x.r.klass), x.r.no == null ? '' : x.r.no]
        .concat(x.cells)
        .concat([x.sum, max, x.done + '/' + probs.length, pct(x.sum, max),
          x.lastAt ? new Date(x.lastAt).toLocaleString('zh-CN').replace(/\s+$/, '') : ''])
        .map(csvCell).join(','));
    });
    return lines.join('\n');
  }

  function exportTotalCSV(filterKey) {
    var weeks = window.OJ_DATA.weeks || [], byId = {};
    data.students.forEach(function (s) { byId[s.id] = s; });
    var list = exportRows(filterKey);
    var rows = list.map(function (r) {
      var s = byId[r.id];
      var pr = s ? progress(s) : { byWeek: [], score: 0, max: 0, solved: 0, total: 0 };
      var cells = weeks.map(function (w, i) {
        var bw = (pr.byWeek || [])[i];
        return bw ? (bw.score || 0) : 0;
      });
      return { r: r, cells: cells, score: pr.score || 0, max: pr.max || 0, solved: pr.solved || 0, total: pr.total || 0, lastAt: r.lastAt || 0 };
    });
    var rank = ranksOf(rows, function (x) { return x.score; });
    var head = ['名次', '姓名', '年级', '班级', '学号'].concat(weeks.map(function (w) {
      return '第' + String(w.id).padStart(2, '0') + '课 ' + (w.title || '') + '（' + weekFull(w) + '分）';
    })).concat(['总分', '满分', '通过题数', '总题数', '得分率', '最近提交']);
    var lines = [head.map(csvCell).join(',')];
    rows.forEach(function (x) {
      lines.push([rank[x.r.id], x.r.name, x.r.grade, classOnly(x.r.klass), x.r.no == null ? '' : x.r.no]
        .concat(x.cells)
        .concat([x.score, x.max, x.solved, x.total, pct(x.score, x.max),
          x.lastAt ? new Date(x.lastAt).toLocaleString('zh-CN').replace(/\s+$/, '') : ''])
        .map(csvCell).join(','));
    });
    return lines.join('\n');
  }

  function exportDetailCSV(filterKey) {
    var head = ['姓名', '年级', '班级', '学号', '题目ID', '状态', '最高分', '满分', '尝试次数', '提交时间'];
    var lines = [head.map(csvCell).join(',')];
    data.students.filter(function (s) {
      return !isHiddenName(s.name) && (!filterKey || exportKey(s.klass) === filterKey);
    }).forEach(function (s) {
      Object.keys(s.submissions).forEach(function (pid) {
        var r = s.submissions[pid];
        lines.push([s.name, gradeOf(s.klass), classOnly(s.klass), studentNo(s) == null ? '' : studentNo(s), pid,
          r.bestStatus || r.status, r.bestScore || r.score, r.maxScore, r.tries,
          r.lastAt ? new Date(r.lastAt).toLocaleString('zh-CN') : ''].map(csvCell).join(','));
      });
    });
    return lines.join('\n');
  }

  function importDetailCSV(text) {
    var rows = csvParse(text);
    if (rows.length < 2) return { added: 0, updated: 0, error: '文件为空或格式不对' };
    var head = rows[0].map(function (x) { return String(x).trim(); });
    var ix = function (n) { return head.indexOf(n); };
    if (ix('姓名') < 0 || ix('题目ID') < 0 || ix('最高分') < 0) return { added: 0, updated: 0, error: '表头不匹配，请使用「导出明细 CSV」的格式' };
    var added = 0, updated = 0, pm = problemMap();
    rows.slice(1).forEach(function (r) {
      var name = String(r[ix('姓名')] || '').trim(), klass = String(r[ix('班级')] || '').trim();
      var pid = String(r[ix('题目ID')] || '').trim();
      var rawScore = Number(r[ix('最高分')] || 0), rawMax = Number(r[ix('满分')] || 0);
      var parsed = Date.parse(String(r[ix('提交时间')] || ''));
      var stamp = isNaN(parsed) ? Date.now() : parsed;
      var tries = Number(r[ix('尝试次数')] || 1);
      if (!name || !pid) return;
      var p = pm[pid];
      if (!p) return; // 题库里已删除的题不再导入
      // 导入的可能是分值调整前的旧导出文件：按当时满分折算到当前分值
      var st = String(r[ix('状态')] || '');
      var n = normRecord({ status: st, score: rawScore, maxScore: rawMax || p.points }, p);
      var score = n.score;
      // 班级列可能是纯班级「(3)班」（新版导出），也可能是含年级的旧格式。
      // 纯班级时用独立「年级」列补全，重建规范班级文本，保证匹配与新建都不丢年级。
      var g = gradeOf(klass);
      if (!g && ix('年级') >= 0) g = String(r[ix('年级')] || '').trim();
      var klassFull = g && !gradeOf(klass) ? g + klass : klass;
      var cn = classNo(klassFull);
      var s = data.students.find(function (x) {
        return x.name === name && gradeOf(x.klass) === g && cn !== null && classNo(x.klass) === cn;
      }) || findStudent(name, klassFull);
      if (!s) {
        s = { id: uid(), name: name, klass: normalizeKlass(klassFull), createdAt: Date.now(), submissions: {} };
        if (ix('学号') >= 0 && String(r[ix('学号')] || '').trim() !== '') s.no = parseInt(r[ix('学号')], 10) || 0;
        data.students.push(s); added++;
      }
      var old = s.submissions[pid];
      if (!old) { s.submissions[pid] = { status: n.full ? 'AC' : (st || 'WA'), score: score, bestScore: score, bestStatus: n.full ? 'AC' : (st || 'WA'), maxScore: p.points, tries: tries, lastAt: stamp }; updated++; }
      else {
        old.tries = Math.max(old.tries || 0, tries);
        old.lastAt = Math.max(old.lastAt || 0, stamp);
        if (score > (old.bestScore || old.score || 0) || (n.full && old.bestStatus !== 'AC')) {
          old.bestScore = Math.max(score, old.bestScore || old.score || 0);
          old.score = old.bestScore;
          old.maxScore = p.points;
          if (n.full || old.bestStatus === 'AC') old.bestStatus = 'AC';
          updated++;
        }
      }
    });
    if (!data.currentId && data.students.length) data.currentId = data.students[0].id;
    save();
    return { added: added, updated: updated, error: '' };
  }

  /* 待上报队列：断网时先存本机，联网后自动补传 */
  function queuePush(rec) {
    var copy = Object.assign({}, rec);
    copy._id = 'q' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    data.pending.push(copy);
    if (data.pending.length > 400) data.pending.splice(0, data.pending.length - 400);
    save();
    return copy._id;
  }
  function pending() { return data.pending; }
  function dropPending(ids) {
    if (!ids || !ids.length) return;
    var set = {}; ids.forEach(function (i) { set[i] = 1; });
    data.pending = data.pending.filter(function (r) { return !set[r._id]; });
    save();
  }

  /* 把云端流水合并进本机：同一学生同一题只保留最高分 */
  function mergeCloudRows(rows) {
    var best = {}, added = 0, updated = 0;
    // 只接纳题库内 pid，忽略探针/脏数据（如误写入的 __probe__ 记录），避免生成幽灵学生
    var pm = problemMap();
    (rows || []).forEach(function (r) {
      var p = pm[String(r.pid)];
      if (!p) return;
      var k = String(r.student_key) + '||' + String(r.pid);
      // 云端可能是分值调整前的旧记录：先折算到当前分值再比“最高分”
      var n = normRecord({ status: String(r.status || ''), score: Number(r.score) || 0, maxScore: Number(r.max_score) || 0 }, p);
      var cur = best[k];
      if (!cur || n.score > cur.n.score || (n.score === cur.n.score && n.full && !cur.n.full)) best[k] = { r: r, p: p, n: n };
    });
    Object.keys(best).forEach(function (k) {
      var it = best[k], r = it.r, p = it.p, n = it.n;
      var sc = n.score, full = n.full;
      var at = Date.parse(r.submitted_at); if (isNaN(at)) at = Date.now();
      var name = String(r.name || '').trim(), klass = String(r.klass || '').trim();
      if (!name || !r.pid || isHiddenName(name)) return;
      var s = findStudent(name, klass);
      if (!s) {
        // 宽松匹配：姓名 + 年级 + 班号 + 学号（兼容清洗前自由格式，同时隔离跨年级同名同班）
        var cn = classNo(klass), nok = noOf(klass), g = gradeOf(klass);
        s = data.students.find(function (x) {
          var xn = studentNo(x);
          return x.name === name && gradeOf(x.klass) === g && cn !== null && classNo(x.klass) === cn &&
            (xn == null || nok == null || xn === nok);
        }) || null;
        if (s) s.klass = normalizeKlass(klass); // 顺带把旧记录升级为规范格式
      }
      if (!s) { s = { id: uid(), name: name, klass: normalizeKlass(klass), createdAt: Date.now(), submissions: {} }; data.students.push(s); added++; }
      var old = s.submissions[r.pid];
      if (!old) {
        s.submissions[r.pid] = {
          status: full ? 'AC' : String(r.status || 'WA'), score: sc, bestScore: sc,
          bestStatus: full ? 'AC' : String(r.status || 'WA'),
          maxScore: p.points, tries: Number(r.tries) || 1, lastAt: at
        };
        updated++;
      } else {
        var oldSc = Number(old.bestScore || old.score || 0);
        if (sc > oldSc || (full && old.bestStatus !== 'AC')) {
          old.score = Math.max(sc, oldSc);
          old.bestScore = old.score;
          old.maxScore = p.points;
          if (full || old.bestStatus === 'AC') old.bestStatus = 'AC';
          old.lastAt = Math.max(old.lastAt || 0, at);
          old.tries = Math.max(old.tries || 0, Number(r.tries) || 1);
          updated++;
        }
      }
    });
    dedupeStudents();
    save();
    return { added: added, updated: updated };
  }

  /* 教师端改学生姓名/班级/学号：按本机 id 定位，返回旧班级信息供云端同步 */
  function updateStudent(id, name, klass, no) {
    var s = data.students.find(function (x) { return x.id === id; });
    if (!s) return null;
    var old = { name: s.name, klass: s.klass };
    name = String(name || '').trim(); klass = String(klass || '').trim();
    if (name) s.name = name;
    if (klass) s.klass = normalizeKlass(klass);
    if (no !== undefined && no !== null && String(no) !== '') s.no = parseInt(no, 10) || 0;
    dedupeStudents();
    save();
    return old;
  }
  /* 教师端删除学生：按本机 id 删除，返回被删者信息供云端同步 */
  function deleteStudent(id) {
    var s = data.students.find(function (x) { return x.id === id; });
    if (!s) return null;
    var old = { name: s.name, klass: s.klass };
    data.students = data.students.filter(function (x) { return x.id !== id; });
    if (data.currentId === id) data.currentId = null;
    save();
    return old;
  }

  function resetAll() { data = defaults(); save(); }

  /* 只清学生名单与成绩，保留课程设置、教师密码、本机标识（用于开学/换班时重新来过） */
  function clearStudents() {
    data.students = [];
    data.currentId = null;
    data.pending = [];
    save();
  }

  window.OJStore = {
    get data() { return data; },
    get settings() { return data.settings; },
    get machineId() { return data.machineId; },
    save: save, current: current, ensureStudent: ensureStudent, switchStudent: switchStudent, classNo: classNo, classLabel: classLabel,
    visibleStudents: function () { return data.students.filter(function (s) { return !isHiddenName(s.name); }); },
    grades: GRADES, defaultGrade: DEFAULT_GRADE, gradeOf: gradeOf, makeKlass: makeKlass, canonKlass: canonKlass,
    submit: submit, progress: progress, leaderboard: leaderboard,
    exportSummaryCSV: exportSummaryCSV, exportDetailCSV: exportDetailCSV,
    exportWeekCSV: exportWeekCSV, exportTotalCSV: exportTotalCSV, exportKey: exportKey,
    importDetailCSV: importDetailCSV, resetAll: resetAll, clearStudents: clearStudents, csvParse: csvParse,
    queuePush: queuePush, pending: pending, dropPending: dropPending,
    mergeCloudRows: mergeCloudRows, updateStudent: updateStudent, deleteStudent: deleteStudent
  };
})();
