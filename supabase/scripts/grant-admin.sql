\set ON_ERROR_STOP on

with confirmed_user as (
  select id
  from auth.users
  where id = :'admin_user_id'::uuid and email_confirmed_at is not null
), membership as (
  insert into public.admin_users (user_id)
  select id from confirmed_user
  on conflict (user_id) do nothing
)
select exists (select 1 from confirmed_user) as admin_user_confirmed \gset

\if :admin_user_confirmed
  \echo 'Acceso de administración concedido.'
\else
  do $$
  begin
    raise exception 'La cuenta debe existir en Auth y tener el correo confirmado.';
  end;
  $$;
\endif
