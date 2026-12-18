-- 清空「信息竞赛入门 OJ」的云端名单与成绩
-- 只删 pid 以 c 开头的记录（信竞 OJ 的 c1- / c2- 题），
-- 共用同表的 C++ OJ（w* 前缀）以及独立的 Python OJ（oj_scores 表）不受影响。
-- 匿名 publishable key 只有读取和提交权限，删除必须在 Supabase 控制台执行：
--   Supabase → SQL Editor → New query → 粘贴本段 → Run
-- 建议先用教师端「导出明细」备份 CSV；delete 不可撤销。

-- 1) 先看会删掉多少条、涉及多少人（可选）
select count(*) as rows, count(distinct student_key) as students
  from public.oj_submissions
 where pid like 'c%';

-- 2) 执行删除
delete from public.oj_submissions where pid like 'c%';
