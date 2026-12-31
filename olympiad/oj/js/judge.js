/* 判题引擎：C++ 用浏览器内 JSCPP 解释器，客观题直接比对 */
(function () {
  'use strict';

  var worker = null;
  var pending = {};
  var seq = 0;
  var workerBroken = false;
  /* Worker 第一次启动要先加载 600KB 多的解释器，这段初始化时间不该算进学生的运行时限。
   * 页面一打开就发一个空程序预热，等它跑完才算「热」；未热之前的提交额外放宽等待。 */
  var warm = false;

  function normalize(s) {
    return String(s == null ? '' : s)
      .replace(/\r\n/g, '\n').replace(/\r/g, '\n')
      .split('\n').map(function (l) { return l.replace(/[ \t]+$/g, ''); }).join('\n')
      .replace(/\n+$/, '');
  }

  function noSpace(s) {
    return String(s == null ? '' : s).replace(/\s+/g, '').toLowerCase();
  }

  /* 万能头兼容：课件统一用 #include <bits/stdc++.h>，浏览器解释器不认识它。
   * 提交前把它展开成解释器支持的头文件集合，学生照课件抄写即可正常运行。 */
  var UNIVERSAL_HEADER = '#include <iostream>\n#include <iomanip>\n#include <cstdio>\n#include <cmath>\n#include <cstring>\n#include <cstdlib>\n';
  var UNIVERSAL_HEADER_RE = /^[ \t]*#include\s*[<"]bits\/stdc\+\+\.h[>"][ \t]*$/i;
  /* 展开万能头的同时记下「展开后第几行对应原文第几行」，报错时才能把行号还原给学生。 */
  function expandWithMap(code) {
    var lines = String(code == null ? '' : code).replace(/\r\n?/g, '\n').split('\n');
    var header = UNIVERSAL_HEADER.replace(/\n$/, '').split('\n');
    var out = [], lineMap = [];
    for (var i = 0; i < lines.length; i++) {
      if (UNIVERSAL_HEADER_RE.test(lines[i])) {
        for (var k = 0; k < header.length; k++) { out.push(header[k]); lineMap.push(i + 1); }
      } else { out.push(lines[i]); lineMap.push(i + 1); }
    }
    return { code: out.join('\n'), lines: lines, lineMap: lineMap };
  }
  function expandUniversalHeader(code) {
    return expandWithMap(code).code;
  }

  /* 输出比对：默认逐行、逐词；数字按数值比较，允许 1e-6 误差。
   * exact=true 时严格逐字比对（只忽略行尾空格和末尾空行）：
   * 图形排版、固定字符串等题目的前导空格和中间空格本身就是答案的一部分。 */
  function compareOutput(actual, expected, exact) {
    var a = normalize(actual), b = normalize(expected);
    if (a === b) return true;
    if (exact) return false;
    var la = a.split('\n'), lb = b.split('\n');
    if (la.length !== lb.length) return false;
    for (var i = 0; i < la.length; i++) {
      var ta = la[i].trim().split(/\s+/).filter(Boolean);
      var tb = lb[i].trim().split(/\s+/).filter(Boolean);
      if (ta.length !== tb.length) return false;
      for (var j = 0; j < ta.length; j++) {
        var x = ta[j], y = tb[j];
        if (x === y) continue;
        var nx = Number(x), ny = Number(y);
        if (!isNaN(nx) && !isNaN(ny) && x.trim() !== '' && y.trim() !== '' && Math.abs(nx - ny) <= 1e-6) continue;
        return false;
      }
    }
    return true;
  }

  function classify(err) {
    var s = String(err || '');
    if (/Time limit exceeded/i.test(s)) return 'TLE';
    if (/Parsing Failure|cannot find library|method main is not defined|is not defined|does not exist/i.test(s)) return 'CE';
    return 'RE';
  }

  function cleanError(err) {
    var s = String(err || '');
    var lines = s.replace(/^ERROR:\s*/i, '').split('\n').filter(function (l) { return l.trim() && !/^-+$/.test(l.trim()); });
    return lines.slice(0, 4).join(' / ').slice(0, 300);
  }

  /* JSCPP 的解析报错对初学者没有用：万能头展开后行号整体错位，打印的片段还从 token 中间截断
   * （例如把 Return 0 的错误报成 "line 10: << endl"）。这里把行号映射回学生原文，直接说明第几行、原句是什么。 */
  function explainCompileError(err, originalCode) {
    var s = String(err || '');
    var m = /Parsing Failure:?\s*\n?\s*line\s+(\d+)\s*\(column\s+\d+\)/i.exec(s);
    if (m && originalCode != null) {
      var exp = expandWithMap(originalCode);
      var origLine = exp.lineMap[Number(m[1]) - 1];
      if (origLine && !UNIVERSAL_HEADER_RE.test(exp.lines[origLine - 1] || '')) {
        var snippet = (exp.lines[origLine - 1] || '').trim();
        if (snippet.length > 48) snippet = snippet.slice(0, 45) + '...';
        return '第 ' + origLine + ' 行语法错误：' + snippet +
          '（检查这一行和上一行：分号、括号、关键字大小写、中文标点）';
      }
      return '语法错误：检查 #include 和 main() 的写法，注意分号、括号和大小写';
    }
    if (/cannot find library/i.test(s)) return '编译错误：不支持的 #include，初学统一写 #include <bits/stdc++.h>';
    if (/method main is not defined/i.test(s)) return '编译错误：找不到 main 函数，检查 int main() 是否写对';
    return cleanError(s);
  }

  function spawnWorker() {
    if (workerBroken || typeof Worker === 'undefined') return null;
    try {
      if (worker) { try { worker.terminate(); } catch (e) {} }
      worker = new Worker('js/judge-worker.js?v=2');
      worker.onmessage = function (e) {
        var d = e.data, p = pending[d.id];
        if (!p) { if (d.id === 0) warm = true; return; }
        delete pending[d.id];
        clearTimeout(p.timer);
        p.resolve(d.ok ? { status: 'OK', output: d.out } : { status: classify(d.err), output: '', error: explainCompileError(d.err, p.original) });
      };
      worker.onerror = function () {
        // 本地 file:// 打开时 Worker 常被浏览器拒绝，降级到主线程同步判题
        workerBroken = true;
        try { worker.terminate(); } catch (e) {}
        worker = null;
        Object.keys(pending).forEach(function (k) {
          var p = pending[k]; delete pending[k]; clearTimeout(p.timer);
          runLocal(p.code, p.input, p.timeout, p.original).then(p.resolve);
        });
      };
      /* 预热：空程序，结果丢弃，只用来把解释器加载进内存 */
      try { worker.postMessage({ id: 0, code: 'int main(){return 0;}', input: '', timeout: 1000 }); } catch (e) {}
      return worker;
    } catch (e) { workerBroken = true; return null; }
  }

  /* 主线程降级：本地 file:// 打开时 Worker 不可用 */
  function runLocal(code, input, timeout, original) {
    return new Promise(function (resolve) {
      setTimeout(function () {
        var out = [];
        try {
          /* global JSCPP */
          window.JSCPP.run(code, input || '', {
            stdio: { write: function (s) { out.push(s); } },
            maxTimeout: timeout || 1500
          });
          resolve({ status: 'OK', output: out.join('') });
        } catch (err) {
          resolve({ status: classify(err.message), output: '', error: explainCompileError(err.message, original) });
        }
      }, 10);
    });
  }

  function runCode(code, input, timeout) {
    var original = code;
    code = expandUniversalHeader(code);
    var t = timeout || 1500;
    var w = worker || spawnWorker();
    if (!w) return runLocal(code, input, t, original);
    return new Promise(function (resolve) {
      var id = ++seq;
      var grace = warm ? 1200 : 6000;
      var timer = setTimeout(function () {
        var p = pending[id];
        if (!p) return;
        delete pending[id];
        resolve({ status: 'TLE', output: '', error: '程序运行超过 ' + (t / 1000).toFixed(1) + ' 秒，可能有死循环' });
        try { worker.terminate(); } catch (e) {}
        worker = null;
      }, t + grace);
      pending[id] = { resolve: resolve, timer: timer, code: code, original: original, input: input || '', timeout: t };
      try { w.postMessage({ id: id, code: code, input: input || '', timeout: t }); }
      catch (e) {
        delete pending[id]; clearTimeout(timer);
        workerBroken = true; worker = null;
        runLocal(code, input, t, original).then(resolve);
      }
    });
  }

  /* 客观题判题（答案从打包数据读取） */
  function checkAnswer(problem, answer) {
    var key = window.OJAnswers.get(problem.id).answer;
    if (problem.type === 'choice') {
      var ok = Number(answer) === key;
      return { pass: ok, expected: String.fromCharCode(65 + key) + '. ' + problem.options[key] };
    }
    if (problem.type === 'judge') {
      var ok2 = (answer === true || answer === 'true') === key;
      return { pass: ok2, expected: key ? '正确' : '错误' };
    }
    if (problem.type === 'output') {
      return { pass: compareOutput(answer, key), expected: key };
    }
    if (problem.type === 'fill') {
      var v = noSpace(answer);
      var hit = (key || []).some(function (a) { return noSpace(a) === v; });
      return { pass: hit, expected: key[0] };
    }
    return { pass: false, expected: '' };
  }

  /* 编程题判题：逐测试点运行，按通过比例给分 */
  async function judgeCode(problem, code) {
    var tests = problem.tests || [];
    var outs = window.OJAnswers.outs(problem.id);
    var details = [];
    var passCount = 0;
    var fatal = null;
    for (var i = 0; i < tests.length; i++) {
      var t = tests[i], expected = outs[i] == null ? '' : outs[i];
      var r = await runCode(code, t.in, 2500);
      if (r.status !== 'OK') {
        details.push({ index: i + 1, pass: false, status: r.status, input: t.in, expected: expected, actual: '', error: r.error });
        if (!fatal || r.status === 'CE') fatal = r.status;
        // 编译错误在每组都一样，不必重复跑完
        if (r.status === 'CE') break;
        continue;
      }
      var ok = compareOutput(r.output, expected, !!problem.exact);
      if (ok) passCount++;
      details.push({ index: i + 1, pass: ok, status: ok ? 'AC' : 'WA', input: t.in, expected: expected, actual: r.output, error: '' });
    }
    // 若编译错误提前中断，剩余测试点标记同状态
    while (details.length < tests.length) {
      details.push({ index: details.length + 1, pass: false, status: fatal || 'CE', input: '', expected: '', actual: '', error: '同上' });
    }
    var status = 'WA';
    if (fatal) status = fatal;
    else if (passCount === tests.length) status = 'AC';
    var score = Math.round(problem.points * passCount / tests.length);
    return { status: status, score: score, maxScore: problem.points, details: details, passed: passCount, total: tests.length };
  }

  /* 页面加载后悄悄预热判题线程，避免学生第一次提交付「加载解释器」的时间 */
  function prewarm() {
    if (workerBroken) return;
    setTimeout(function () { if (!worker) spawnWorker(); }, 600);
  }
  try {
    if (typeof document !== 'undefined' && typeof window.addEventListener === 'function') {
      if (document.readyState === 'complete') prewarm();
      else window.addEventListener('load', prewarm);
    }
  } catch (e) {}

  window.OJJudge = {
    runCode: runCode,
    checkAnswer: checkAnswer,
    judgeCode: judgeCode,
    compareOutput: compareOutput,
    normalize: normalize
  };
})();
