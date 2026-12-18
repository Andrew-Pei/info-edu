/* 判题 Worker：在独立线程里运行 C++ 解释器，死循环不会卡住页面 */
/* global importScripts, JSCPP, postMessage, onmessage */

/* JSCPP 打包文件检测到没有 window 时会走「Worker 通信模式」，不再导出 JSCPP 全局，
 * 而是自己接管 onmessage；那样本文件里的 JSCPP.run 就会报 is not defined。
 * 这里补上最小的 window / document，让它走普通模式并把 JSCPP 挂到 self 上。 */
self.window = self;
self.document = {};
importScripts('../vendor/jscpp.js');

onmessage = function (e) {
  const msg = e.data;
  const out = [];
  try {
    JSCPP.run(msg.code, msg.input || '', {
      stdio: { write: function (s) { out.push(s); } },
      maxTimeout: msg.timeout || 1500
    });
    postMessage({ id: msg.id, ok: true, out: out.join('') });
  } catch (err) {
    postMessage({ id: msg.id, ok: false, err: String((err && err.message) || err) });
  }
};
