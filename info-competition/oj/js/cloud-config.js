/* Supabase 配置：与 Python/C++ OJ 共用同一项目，学生提交自动上报到 oj_submissions 表。
 * 题目 id 用 c1-/c2- 前缀，与学生 OJ 的 w1-/w2- 隔离；合并按题库 pid 白名单过滤，成绩不会串。
 * 这里的 publishable key 仅用于匿名读写，本就可公开在前端；请勿把 secret key 填到这里。
 * 需要退回纯本机模式时，把 url / anonKey 改回空字符串即可（失败也会静默降级）。 */
window.OJ_CLOUD_CONFIG = {
  url: 'https://xpnhjoktlkhonqvxpxmw.supabase.co',
  anonKey: 'sb_publishable_8-_NHhDmth9KRiB_leRN0Q_MpmvIUB1'
};
