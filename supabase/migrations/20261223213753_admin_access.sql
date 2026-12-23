create table public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade
);

alter table public.admin_users enable row level security;
revoke all on table public.admin_users from public, anon, authenticated;
grant select on table public.admin_users to authenticated;

create policy "Administrators can read their own membership"
  on public.admin_users for select to authenticated
  using (user_id = (select auth.uid()));

create function public.admin_access()
returns text
language sql
stable
security invoker
set search_path = ''
as $$
  select case
    when not exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    ) then 'denied'
    when (select auth.jwt() ->> 'aal') = 'aal2' then 'authorized'
    else 'mfa_required'
  end;
$$;

revoke all on function public.admin_access() from public, anon, authenticated;
grant execute on function public.admin_access() to authenticated;
