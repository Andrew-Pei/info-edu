/* Supabase 配置：与 Python OJ 共用项目，但用独立表 oj_submissions，互不串成绩。
 * 这里的 publishable key 仅用于匿名读写，本就可公开在前端；请勿把 secret key 填到这里。 */
window.OJ_CLOUD_CONFIG = {
  url: 'https://xpnhjoktlkhonqvxpxmw.supabase.co',
  anonKey: 'sb_publishable_8-_NHhDmth9KRiB_leRN0Q_MpmvIUB1'
};
