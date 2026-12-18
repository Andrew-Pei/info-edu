/* 判题 Worker：在独立线程里运行 C++ 解释器，死循环不会卡住页面 */
/* global importScripts, JSCPP, postMessage, onmessage */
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
