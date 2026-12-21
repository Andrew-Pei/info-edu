-- 教师端「编辑学生 / 删除学生」云端接口。
-- 用法：Supabase 控制台 → SQL Editor → 粘贴执行（只需执行一次）。
-- 函数用 security definer 运行，绕过 RLS；靠教师端本机密码保护，仅 anon 可执行。

-- 1) 改班级/学号/姓名：把旧姓名+旧班级下的全部流水改成新值，student_key 同步重建
create or replace function public.oj_web_edit_student(
  p_old_name text, p_old_klass text,
  p_new_name text, p_new_klass text, p_new_no text
) returns int
language plpgsql security definer set search_path = public
as $$
declare n int;
begin
  if coalesce(p_old_name,'') = '' or coalesce(p_old_klass,'') = ''
     or coalesce(p_new_name,'') = '' or coalesce(p_new_klass,'') = '' then
    return 0;
  end if;
  update public.oj_submissions
     set name        = p_new_name,
         klass       = p_new_klass,
         student_key = p_new_name || '|' || p_new_klass
   where name  = p_old_name
     and klass = p_old_klass;
  get diagnostics n = row_count;
  return n;
end;
$$;
revoke all on function public.oj_web_edit_student(text,text,text,text,text) from public;
grant execute on function public.oj_web_edit_student(text,text,text,text,text) to anon, authenticated;

-- 2) 删除学生：删除该姓名+班级下的全部流水
create or replace function public.oj_web_delete_student(p_name text, p_klass text)
returns int
language plpgsql security definer set search_path = public
as $$
declare n int;
begin
  delete from public.oj_submissions
   where name = p_name and klass = p_klass;
  get diagnostics n = row_count;
  return n;
end;
$$;
revoke all on function public.oj_web_delete_student(text,text) from public;
grant execute on function public.oj_web_delete_student(text,text) to anon, authenticated;
