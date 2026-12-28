-- Run against an isolated database after applying the Supabase migrations.
\set ON_ERROR_STOP on
begin;

insert into auth.users (id) values ('08b5e185-888e-47ca-8209-bf394c264bb1');
insert into public.admin_users (user_id) values ('08b5e185-888e-47ca-8209-bf394c264bb1');

select set_config('test.blog.content', $fixture$
{
  "author": "Test author", "category": "bienestar", "featured": true, "image": "/test.webp",
  "es": {
    "title": "Prueba", "summary": "Resumen", "slug": "articulo-de-prueba",
    "seoTitle": "", "description": "", "imageAlt": "", "references": "",
    "body": {"type": "doc", "content": [{"type": "paragraph", "content": [{"type": "text", "text": "Prueba"}]}]}
  },
  "en": {
    "title": "Test", "summary": "Summary", "slug": "test-article",
    "seoTitle": "", "description": "", "imageAlt": "", "references": "",
    "body": {"type": "doc", "content": [{"type": "paragraph", "content": [{"type": "text", "text": "Test"}]}]}
  }
}
$fixture$, true) as blog_test_content \gset

set local role anon;
do $$
begin
  if exists (select 1 from public.blog_list('es', 'all', 0)) or
    public.blog_article('en', 'test-article') is not null then
    raise exception 'A fresh blog must not contain published articles';
  end if;
  if has_function_privilege('public.blog_admin_list(integer)', 'EXECUTE') or
    has_function_privilege('public.blog_save_article(uuid,integer,jsonb,text)', 'EXECUTE') or
    has_function_privilege('public.blog_delete_article(uuid,integer)', 'EXECUTE') or
    has_table_privilege('blog.posts', 'SELECT') then
    raise exception 'Visitor has administrative privileges';
  end if;
end;
$$;

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"f8c35541-beb7-4e31-b89c-38e646da74e6","aal":"aal2"}', true);
do $$
begin
  begin
    perform public.blog_admin_list(0);
    raise exception 'Non-admin can list drafts';
  exception when insufficient_privilege then null; end;
  begin
    perform public.blog_save_article('d2665fd8-49e3-4f4c-a256-792f75e85c2a', null, current_setting('test.blog.content')::jsonb, 'draft');
    raise exception 'Non-admin can save';
  exception when insufficient_privilege then null; end;
end;
$$;

select set_config('request.jwt.claims', '{"sub":"08b5e185-888e-47ca-8209-bf394c264bb1","aal":"aal1"}', true);
do $$
begin
  begin
    perform public.blog_delete_article('d2665fd8-49e3-4f4c-a256-792f75e85c2a', 1);
    raise exception 'Admin without MFA can delete';
  exception when insufficient_privilege then null; end;
  begin
    perform public.blog_save_article('d2665fd8-49e3-4f4c-a256-792f75e85c2a', null, current_setting('test.blog.content')::jsonb, 'publish');
    raise exception 'Admin without MFA can publish';
  exception when insufficient_privilege then null; end;
  begin
    insert into storage.objects (bucket_id, name) values ('blog-covers', 'd2665fd8-49e3-4f4c-a256-792f75e85c2a.webp');
    raise exception 'Admin without MFA can upload';
  exception when insufficient_privilege then null; end;
end;
$$;

select set_config('request.jwt.claims', '{"sub":"08b5e185-888e-47ca-8209-bf394c264bb1","aal":"aal2"}', true);
insert into storage.objects (bucket_id, name, created_at)
  values ('blog-covers', 'd2665fd8-49e3-4f4c-a256-792f75e85c2a.webp', now() - interval '2 days');

do $$
declare
  id constant uuid := 'd2665fd8-49e3-4f4c-a256-792f75e85c2a';
  content jsonb := current_setting('test.blog.content')::jsonb;
  result jsonb;
begin
  if exists (select 1 from public.blog_admin_list(0)) then
    raise exception 'A fresh blog must not contain drafts';
  end if;
  content := content || '{"image":"","coverPath":"d2665fd8-49e3-4f4c-a256-792f75e85c2a.webp"}';
  result := public.blog_save_article(id, null, content, 'draft');
  if result ->> 'version' <> '1' or public.blog_article('es', 'articulo-de-prueba') is not null then
    raise exception 'Draft is visible or was not saved';
  end if;
  if public.blog_save_article(id, null, content, 'draft') is distinct from result then raise exception 'Create was not idempotent'; end if;
  if exists (select 1 from public.blog_claim_unused_covers() path where path = content ->> 'coverPath') then
    raise exception 'Cover attached to a draft was claimed for cleanup';
  end if;
  begin
    perform public.blog_save_article(id, 1, jsonb_set(content, '{en,body}', '{"type":"doc","content":[]}'), 'publish');
    raise exception 'Invalid document was published';
  exception when invalid_parameter_value then null; end;
  begin
    perform public.blog_save_article('580f90b8-39c6-40c0-9ded-077e415e61f3', null, content, 'publish');
    raise exception 'Two articles reserved the same slugs';
  exception when unique_violation then null; end;
  result := public.blog_save_article(id, 1, content, 'publish');
  if result #>> '{published,content,es,slug}' is distinct from 'articulo-de-prueba' or
    (select count(*) from public.blog_list('es', 'all', 0) rows(value) where value #>> '{content,featured}' = 'true') <> 1 then
    raise exception 'Featured publication failed';
  end if;
  perform set_config('test.blog.first_published_at', result #>> '{published,publishedAt}', true);
  content := jsonb_set(content, '{es,slug}', '"articulo-nuevo"');
  perform public.blog_save_article(id, 2, content, 'draft');
  if public.blog_article('es', 'articulo-nuevo') is not null or public.blog_article('es', 'articulo-de-prueba') is null then
    raise exception 'Saving draft changed the public URL';
  end if;
  begin
    perform public.blog_save_article(id, 2, content, 'publish');
    raise exception 'Stale editor can overwrite another edit';
  exception when serialization_failure then null; end;
  begin
    perform public.blog_delete_article(id, 2);
    raise exception 'Stale editor can delete another edit';
  exception when serialization_failure then null; end;
  perform public.blog_save_article(id, 3, content, 'publish');
end;
$$;

set local role anon;
do $$
begin
  if public.blog_article('es', 'articulo-de-prueba') #>> '{published,content,es,slug}' is distinct from 'articulo-nuevo' then
    raise exception 'Previous URL does not resolve to the new canonical URL';
  end if;
  if not exists (select 1 from storage.objects where name = 'd2665fd8-49e3-4f4c-a256-792f75e85c2a.webp') then
    raise exception 'Published cover is private';
  end if;
end;
$$;

set local role authenticated;
do $$
declare
  id constant uuid := 'd2665fd8-49e3-4f4c-a256-792f75e85c2a';
  article jsonb := public.blog_admin_article(id) -> 'draft';
  result jsonb;
begin
  perform public.blog_save_article(id, 4, article, 'withdraw');
  if public.blog_article('es', 'articulo-de-prueba') is not null or public.blog_admin_article(id) is null then
    raise exception 'Withdrawal did not hide only the public article';
  end if;
  result := public.blog_save_article(id, 5, article, 'publish');
  if result #>> '{published,publishedAt}' is distinct from current_setting('test.blog.first_published_at') then
    raise exception 'Republishing did not preserve the first publication date';
  end if;
  perform public.blog_delete_article(id, 6);
  if public.blog_admin_article(id) is not null or public.blog_article('es', 'articulo-de-prueba') is not null then
    raise exception 'Deletion did not remove the article and its routes';
  end if;
  if not exists (select 1 from public.blog_claim_unused_covers() path where path = article ->> 'coverPath') then
    raise exception 'Old unreferenced cover was not claimed for cleanup';
  end if;
  begin
    perform public.blog_save_article(id, null, article, 'draft');
    raise exception 'A cover claimed for cleanup can be reattached';
  exception when invalid_parameter_value then null; end;
end;
$$;

set local role anon;
do $$
begin
  if exists (select 1 from storage.objects where name = 'd2665fd8-49e3-4f4c-a256-792f75e85c2a.webp') then
    raise exception 'Visitors can access an unpublished cover';
  end if;
end;
$$;

rollback;
