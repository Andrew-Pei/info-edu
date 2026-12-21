/* 云端成绩同步：基于 Supabase（PostgREST），与 Python OJ 共用项目但用独立表 oj_submissions。
 * 未配置 cloud-config.js 时 init() 返回 false，主程序自动退回纯本机模式。
 * 写入走 RPC 函数 oj_web_submit（追加流水），读取走表查询；失败自动重试。 */
(function () {
  'use strict';
  var cfg = window.OJ_CLOUD_CONFIG || {};
  var base = String(cfg.url || '').replace(/\/+$/, '');
  var key = String(cfg.anonKey || '');
  var ok = !!(base && key);
  var listeners = [];
  var TABLE = 'oj_submissions';

  function headers() {
    var h = { 'apikey': key, 'Content-Type': 'application/json', 'Prefer': 'return=minimal' };
    // 旧版 anon key 是 JWT，可同时放进 Authorization；新版 sb_publishable_ 只需 apikey
    if (/^eyJ/.test(key)) h['Authorization'] = 'Bearer ' + key;
    return h;
  }

  // 统一到历史键格式：老数据用「初一(N)班 M号」，新登录生成「初2029级(N)班 M号」，
  // 这里把新格式折算回老格式，保证 pullMine / push 与历史成绩 key 一致（与 store.js canonKlass 对齐）。
  function canonKlass(s) { return String(s || '').trim().replace(/^初2029级(?=\()/, '初一'); }
  function studentKey(name, klass) {
    return String(name || '').trim() + '|' + canonKlass(klass);
  }

  function emit(v) { listeners.forEach(function (f) { try { f(v); } catch (e) {} }); }
  function init() { return ok; }
  function onChange(fn) { if (fn) listeners.push(fn); }

  function request(path, opts) {
    return fetch(base + path, opts).then(function (r) {
      if (!r.ok) return { ok: false, rows: [], error: 'HTTP ' + r.status };
      return r.text().then(function (t) {
        var rows = [];
        try { rows = t ? JSON.parse(t) : []; } catch (e) { rows = []; }
        return { ok: true, rows: rows };
      });
    }).catch(function (e) {
      return { ok: false, rows: [], error: String(e && e.message || e) };
    });
  }

  /* 上报一次提交：追加一条流水；最高分由前端 mergeCloudRows 聚合 */
  function push(rec) {
    if (!ok) return Promise.resolve({ ok: false, reason: 'offline' });
    var body = {
      p_name: String(rec.name || ''),
      p_klass: canonKlass(rec.klass),
      p_pid: String(rec.pid || ''),
      p_score: Number(rec.score) || 0,
      p_max: Number(rec.maxScore) || 0,
      p_status: String(rec.status || ''),
      p_tries: Number(rec.tries) || 1,
      p_machine: String(rec.machineId || ''),
      p_at: new Date(rec.at || Date.now()).toISOString()
    };
    return request('/rest/v1/rpc/oj_web_submit', {
      method: 'POST', headers: headers(), body: JSON.stringify(body)
    }).then(function (r) { return { ok: r.ok, reason: r.error || '' }; });
  }

  function pullMine(name, klass) {
    if (!ok) return Promise.resolve({ ok: false, rows: [], reason: 'offline' });
    var q = '/rest/v1/' + TABLE + '?select=student_key,name,klass,pid,status,score,max_score,tries,submitted_at' +
      '&student_key=eq.' + encodeURIComponent(studentKey(name, klass)) + '&order=submitted_at.asc';
    return request(q, { headers: headers() }).then(function (r) {
      return { ok: r.ok, rows: r.rows, reason: r.error || '' };
    });
  }

  /* 教师端全量拉取：Supabase 单次最多 1000 行，用 offset 分页取完 */
  function pullAll() {
    if (!ok) return Promise.resolve({ ok: false, rows: [], reason: 'offline' });
    var PAGE = 1000;
    function fetchPage(offset, all, attempt) {
      var q = '/rest/v1/' + TABLE + '?select=student_key,name,klass,pid,status,score,max_score,tries,submitted_at' +
        '&order=submitted_at.asc,id.asc&limit=' + PAGE + '&offset=' + offset;
      return request(q, { headers: headers() }).then(function (r) {
        if (!r.ok) {
          /* 网络抖动/限流时重试 3 次 */
          if (attempt < 3) return fetchPage(offset, all, attempt + 1);
          return { ok: false, rows: [], reason: r.error || 'read failed' };
        }
        var next = all.concat(r.rows);
        if (r.rows.length < PAGE || next.length >= 200000) return { ok: true, rows: next, reason: '' };
        return fetchPage(offset + PAGE, next, 0);
      });
    }
    return fetchPage(0, [], 0);
  }

  /* 教师端改班级/学号：把该学生全部流水的姓名+班级改成新值（RPC 需先在 Supabase 部署 teacher-edit-rpc.sql） */
  function rpcCount(r) { return typeof r.rows === 'number' ? r.rows : (Array.isArray(r.rows) && typeof r.rows[0] === 'number' ? r.rows[0] : 0); }
  function editStudent(oldName, oldKlass, newName, newKlass) {
    if (!ok) return Promise.resolve({ ok: false, reason: 'offline' });
    return request('/rest/v1/rpc/oj_web_edit_student', {
      method: 'POST', headers: headers(),
      body: JSON.stringify({
        p_old_name: String(oldName || ''), p_old_klass: canonKlass(oldKlass),
        p_new_name: String(newName || ''), p_new_klass: canonKlass(newKlass), p_new_no: ''
      })
    }).then(function (r) { return { ok: r.ok, changed: rpcCount(r), reason: r.error || '' }; });
  }
  /* 教师端删除学生：删除该姓名+班级下的全部流水 */
  function deleteStudent(name, klass) {
    if (!ok) return Promise.resolve({ ok: false, reason: 'offline' });
    return request('/rest/v1/rpc/oj_web_delete_student', {
      method: 'POST', headers: headers(),
      body: JSON.stringify({ p_name: String(name || ''), p_klass: canonKlass(klass) })
    }).then(function (r) { return { ok: r.ok, changed: rpcCount(r), reason: r.error || '' }; });
  }

  window.OJCloud = {
    init: init, onChange: onChange, emit: emit, push: push, pullMine: pullMine, pullAll: pullAll,
    editStudent: editStudent, deleteStudent: deleteStudent,
    get available() { return ok; }
  };
})();
