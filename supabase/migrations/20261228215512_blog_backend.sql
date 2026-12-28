create schema blog;
revoke all on schema blog from public;
grant usage on schema blog to anon, authenticated;

create table blog.posts (
  id uuid primary key,
  draft jsonb not null,
  version integer not null default 1 check (version > 0),
  last_published_slugs jsonb not null default '{}',
  first_published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table blog.publications (
  post_id uuid primary key references blog.posts on delete cascade,
  content jsonb not null,
  published_at timestamptz not null,
  modified_at timestamptz
);

create unique index blog_one_featured on blog.publications ((true))
  where content @> '{"featured":true}';

create table blog.slugs (
  language text not null check (language in ('es', 'en')),
  slug text not null check (length(slug) <= 200 and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  post_id uuid not null references blog.posts on delete cascade,
  is_draft boolean not null,
  was_published boolean not null,
  primary key (language, slug),
  check (is_draft or was_published)
);

create index blog_slugs_post on blog.slugs (post_id);
create unique index blog_one_draft_slug on blog.slugs (post_id, language) where is_draft;

create table blog.retired_covers (path text primary key);

alter table blog.posts enable row level security;
alter table blog.publications enable row level security;
alter table blog.slugs enable row level security;
alter table blog.retired_covers enable row level security;

revoke all on all tables in schema blog from public, anon, authenticated;
grant select on blog.publications, blog.slugs to anon, authenticated;

create policy blog_read_publications on blog.publications
  for select to anon, authenticated using (true);

create policy blog_read_published_slugs on blog.slugs
  for select to anon, authenticated using (
    was_published and exists (select 1 from blog.publications p where p.post_id = slugs.post_id)
  );

create function blog.require_admin() returns void
language plpgsql stable set search_path = '' as $$
begin
  if public.admin_access() is distinct from 'authorized' then
    raise exception using errcode = '42501', message = 'blog_forbidden';
  end if;
end;
$$;

create function blog.publication_record(p blog.publications) returns jsonb
language sql stable set search_path = '' as $$
  select case when p.post_id is not null then jsonb_build_object(
    'content', p.content, 'publishedAt', p.published_at, 'modifiedAt', p.modified_at
  ) end;
$$;

create function blog.admin_record(p blog.posts, live blog.publications) returns jsonb
language sql stable set search_path = '' as $$
  select jsonb_build_object(
    'id', p.id, 'version', p.version, 'draft', p.draft,
    'updatedAt', p.updated_at, 'lastPublishedSlugs', p.last_published_slugs,
    'published', blog.publication_record(live)
  );
$$;

create function blog.card(content jsonb, locale text) returns jsonb
language sql immutable set search_path = '' as $$
  select (content - array['es', 'en']) || jsonb_build_object(locale, jsonb_build_object(
    'title', content #>> array[locale, 'title'],
    'summary', content #>> array[locale, 'summary'],
    'slug', content #>> array[locale, 'slug'],
    'imageAlt', content #>> array[locale, 'imageAlt']
  ));
$$;

create function public.blog_list(locale text, category text, page_offset integer)
returns setof jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('id', p.post_id, 'content', blog.card(p.content, locale))
  from blog.publications p
  where locale in ('es', 'en') and (category = 'all' or p.content ->> 'category' = category)
  order by (category = 'all' and p.content @> '{"featured":true}') desc, p.published_at desc, p.post_id
  limit 100 offset greatest(page_offset, 0);
$$;

create function public.blog_article(locale text, article_slug text)
returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('id', p.post_id, 'published', blog.publication_record(p))
  from blog.slugs s join blog.publications p on p.post_id = s.post_id
  where s.language = locale and s.slug = article_slug and s.was_published;
$$;

create function blog.admin_list(page_offset integer) returns setof jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  perform blog.require_admin();
  return query
    select jsonb_build_object(
      'id', p.id, 'version', p.version, 'updatedAt', p.updated_at,
      'draft', blog.card(p.draft, 'es') || blog.card(p.draft, 'en'),
      'published', live.post_id is not null,
      'pending', live.post_id is not null and p.draft is distinct from live.content
    )
    from blog.posts p left join blog.publications live on live.post_id = p.id
    order by p.updated_at desc, p.id limit 100 offset greatest(page_offset, 0);
end;
$$;

create function blog.admin_article(target uuid) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  perform blog.require_admin();
  return (select blog.admin_record(p, live)
    from blog.posts p left join blog.publications live on live.post_id = p.id where p.id = target);
end;
$$;

create function blog.valid_link(address text, web_only boolean) returns boolean
language sql immutable set search_path = '' as $$
  select coalesce(address !~ '[[:cntrl:][:space:]\\]' and (
    address ~* '^https?://[^/?#]+' or (not web_only and address ~* '^(/([^/]|$)|#|mailto:)')
  ), false);
$$;

create function blog.valid_body(node jsonb, depth integer default 0) returns boolean
language plpgsql immutable set search_path = '' as $$
declare
  child jsonb;
  kind text := node ->> 'type';
begin
  if depth > 30 or jsonb_typeof(node) is distinct from 'object' or kind is null then return false; end if;
  if depth = 0 and kind <> 'doc' then return false; end if;
  if kind = 'text' then
    if jsonb_typeof(node -> 'text') is distinct from 'string' or node ? 'content' then return false; end if;
    if not node ? 'marks' then return true; end if;
    if jsonb_typeof(node -> 'marks') is distinct from 'array' then return false; end if;
    for child in select value from jsonb_array_elements(node -> 'marks') loop
      if coalesce(child ->> 'type', '') not in ('bold', 'italic', 'link') then return false; end if;
      if child ->> 'type' = 'link' and not blog.valid_link(child #>> '{attrs,href}', false) then return false; end if;
    end loop;
    return true;
  end if;
  if kind = 'hardBreak' then return not node ? 'content'; end if;
  if kind not in ('doc', 'paragraph', 'heading', 'blockquote', 'bulletList', 'orderedList', 'listItem') then return false; end if;
  if kind = 'heading' and coalesce(node #>> '{attrs,level}', '') not in ('2', '3') then return false; end if;
  if kind = 'orderedList' and node #> '{attrs,start}' is not null and
    (node #>> '{attrs,start}') !~ '^[0-9]{1,9}$' then return false; end if;
  if not node ? 'content' then return kind in ('paragraph', 'heading'); end if;
  if jsonb_typeof(node -> 'content') is distinct from 'array' then return false; end if;
  if kind not in ('paragraph', 'heading') and jsonb_array_length(node -> 'content') = 0 then return false; end if;
  for child in select value from jsonb_array_elements(node -> 'content') loop
    if not blog.valid_body(child, depth + 1) then return false; end if;
    if (case
      when kind in ('paragraph', 'heading') then child ->> 'type' not in ('text', 'hardBreak')
      when kind in ('bulletList', 'orderedList') then child ->> 'type' <> 'listItem'
      else child ->> 'type' not in ('paragraph', 'heading', 'blockquote', 'bulletList', 'orderedList')
    end) then return false; end if;
  end loop;
  return true;
end;
$$;

create function blog.valid_cover_path(path text) returns boolean
language sql immutable set search_path = '' as $$
  select coalesce(path ~ '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\.(jpg|png|webp|gif|avif)$', false);
$$;

create function blog.validate_content(content jsonb, publishing boolean) returns void
language plpgsql set search_path = '' as $$
declare
  locale text;
  translation jsonb;
  field text;
  address text;
  cover_path text := content ->> 'coverPath';
  image text := content ->> 'image';
begin
  if jsonb_typeof(content) is distinct from 'object' or octet_length(content::text) > 400000
    or (content - array['es', 'en', 'author', 'category', 'featured', 'image', 'coverPath']) <> '{}' then
    raise exception using errcode = '22023', message = 'blog_invalid';
  end if;
  foreach field in array array['author', 'category', 'image'] loop
    if jsonb_typeof(content -> field) is distinct from 'string' then
      raise exception using errcode = '22023', message = 'blog_invalid', detail = 'shared.' || field;
    end if;
  end loop;
  if jsonb_typeof(content -> 'featured') is distinct from 'boolean' or length(image) > 2048
    or length(content ->> 'author') > 200 or length(content ->> 'category') > 50 then
    raise exception using errcode = '22023', message = 'blog_invalid';
  end if;
  if content ? 'coverPath' and (
    not blog.valid_cover_path(cover_path) or image <> '' or
    exists (select 1 from blog.retired_covers c where c.path = cover_path) or not exists (
      select 1 from storage.objects where bucket_id = 'blog-covers' and name = cover_path
    )
  ) then raise exception using errcode = '22023', message = 'blog_invalid', detail = 'shared.image'; end if;
  if publishing then
    if content ->> 'category' not in ('maternidad', 'relaciones', 'bienestar') then
      raise exception using errcode = '22023', message = 'blog_invalid', detail = 'shared.category';
    end if;
    if (content ->> 'author') !~ '[^[:space:]]' then
      raise exception using errcode = '22023', message = 'blog_invalid', detail = 'shared.author';
    end if;
    if cover_path is null and not (blog.valid_link(image, true) or
      (image ~ '^/[^/]' and blog.valid_link(image, false))) then
      raise exception using errcode = '22023', message = 'blog_invalid', detail = 'shared.image';
    end if;
  end if;
  foreach locale in array array['es', 'en'] loop
    translation := content -> locale;
    if jsonb_typeof(translation) is distinct from 'object' or
      (translation - array['title', 'summary', 'slug', 'seoTitle', 'description', 'imageAlt', 'body', 'references']) <> '{}' then
      raise exception using errcode = '22023', message = 'blog_invalid';
    end if;
    foreach field in array array['title', 'summary', 'slug', 'seoTitle', 'description', 'imageAlt', 'references'] loop
      if jsonb_typeof(translation -> field) is distinct from 'string' or
        (publishing and field in ('title', 'summary') and (translation ->> field) !~ '[^[:space:]]') then
        raise exception using errcode = '22023', message = 'blog_invalid', detail = locale || '.' || field;
      end if;
    end loop;
    if not blog.valid_body(translation -> 'body') or (publishing and not exists (
      select 1 from jsonb_path_query(translation -> 'body', '$.** ? (@.type == "text").text') value
      where (value #>> '{}') ~ '[^[:space:]]'
    )) then raise exception using errcode = '22023', message = 'blog_invalid', detail = locale || '.body'; end if;
    if publishing then
      if length(translation ->> 'slug') > 200 or (translation ->> 'slug') !~ '^[a-z0-9]+(-[a-z0-9]+)*$' then
        raise exception using errcode = '22023', message = 'blog_invalid', detail = locale || '.slug';
      end if;
      for address in select btrim(value, E' \t\r') from regexp_split_to_table(translation ->> 'references', E'\n') value loop
        if address <> '' and not blog.valid_link(address, true) then
          raise exception using errcode = '22023', message = 'blog_invalid', detail = locale || '.references';
        end if;
      end loop;
    end if;
  end loop;
end;
$$;

create function blog.reserve_slugs(target uuid, content jsonb, publishing boolean) returns void
language plpgsql set search_path = '' as $$
declare
  locale text;
  candidate text;
begin
  delete from blog.slugs where post_id = target and not was_published;
  update blog.slugs set is_draft = false where post_id = target and is_draft;
  foreach locale in array array['es', 'en'] loop
    candidate := content #>> array[locale, 'slug'];
    if length(candidate) <= 200 and candidate ~ '^[a-z0-9]+(-[a-z0-9]+)*$' then
      insert into blog.slugs as existing (language, slug, post_id, is_draft, was_published)
        values (locale, candidate, target, true, publishing)
        on conflict (language, slug) do update set
          is_draft = true, was_published = existing.was_published or excluded.was_published
        where existing.post_id = excluded.post_id;
      if not found then
        raise exception using errcode = '23505', message = 'blog_duplicate_slug', detail = locale || '.duplicate';
      end if;
    end if;
  end loop;
end;
$$;

create function blog.save_article(target uuid, expected_version integer, content jsonb, operation text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  current_post blog.posts;
  live blog.publications;
  old_featured uuid;
  edited_at timestamptz;
begin
  perform blog.require_admin();
  if target is null or operation is null or operation not in ('draft', 'publish', 'withdraw') then
    raise exception using errcode = '22023', message = 'blog_invalid';
  end if;

  -- The CMS has one shared slug registry and one featured slot.
  perform pg_advisory_xact_lock(681302411);
  edited_at := clock_timestamp();
  select * into current_post from blog.posts where id = target;
  select * into live from blog.publications where post_id = target;

  if current_post.id is not null and expected_version is null and current_post.version = 1
    and current_post.draft = content and (
      (operation = 'draft' and live.post_id is null) or
      (operation = 'publish' and live.content = content)
    ) then return blog.admin_record(current_post, live); end if;

  if (current_post.id is null and expected_version is not null) or
    (current_post.id is not null and current_post.version is distinct from expected_version) then
    raise exception using errcode = '40001', message = 'blog_conflict';
  end if;
  if operation = 'withdraw' and live.post_id is null then
    raise exception using errcode = '40001', message = 'blog_conflict';
  end if;

  perform blog.validate_content(content, operation = 'publish');
  if current_post.id is null then
    insert into blog.posts (id, draft, updated_at) values (target, content, edited_at) returning * into current_post;
  else
    update blog.posts set draft = content, version = version + 1, updated_at = edited_at
      where id = target returning * into current_post;
  end if;
  perform blog.reserve_slugs(target, content, operation = 'publish');

  if operation = 'publish' then
    if content @> '{"featured":true}' then
      update blog.publications p set content = jsonb_set(p.content, '{featured}', 'false')
        where p.post_id <> target and p.content @> '{"featured":true}' returning p.post_id into old_featured;
      update blog.posts set draft = jsonb_set(draft, '{featured}', 'false'), version = version + 1, updated_at = edited_at
        where id = old_featured;
    end if;
    update blog.posts set first_published_at = coalesce(first_published_at, edited_at),
      last_published_slugs = jsonb_build_object('es', content #>> '{es,slug}', 'en', content #>> '{en,slug}')
      where id = target returning * into current_post;
    insert into blog.publications as p (post_id, content, published_at)
      values (target, content, current_post.first_published_at)
      on conflict (post_id) do update set content = excluded.content, published_at = excluded.published_at,
        modified_at = case when p.content is distinct from excluded.content then edited_at else p.modified_at end;
  elsif operation = 'withdraw' then
    delete from blog.publications where post_id = target;
  end if;

  select * into live from blog.publications where post_id = target;
  return blog.admin_record(current_post, live);
end;
$$;

create function blog.delete_article(target uuid, expected_version integer) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform blog.require_admin();
  perform pg_advisory_xact_lock(681302411);
  delete from blog.posts where id = target and version = expected_version;
  if not found then raise exception using errcode = '40001', message = 'blog_conflict'; end if;
end;
$$;

create function public.blog_admin_list(page_offset integer) returns setof jsonb
language sql stable set search_path = '' as $$ select * from blog.admin_list(page_offset); $$;

create function public.blog_admin_article(post_id uuid) returns jsonb
language sql stable set search_path = '' as $$ select blog.admin_article(post_id); $$;

create function public.blog_save_article(post_id uuid, expected_version integer, article jsonb, operation text) returns jsonb
language sql set search_path = '' as $$ select blog.save_article(post_id, expected_version, article, operation); $$;

create function public.blog_delete_article(post_id uuid, expected_version integer) returns void
language sql set search_path = '' as $$ select blog.delete_article(post_id, expected_version); $$;

create function blog.cover_is_retired(cover_path text) returns boolean
language sql stable security definer set search_path = '' as $$
  select public.admin_access() = 'authorized' and exists (
    select 1 from blog.retired_covers c where c.path = cover_path
  );
$$;

create function blog.claim_unused_covers() returns setof text
language plpgsql security definer set search_path = '' as $$
declare
  candidates text[];
begin
  perform blog.require_admin();
  -- The same lock as publication prevents a cover from being attached after it is claimed.
  perform pg_advisory_xact_lock(681302411);
  select array(
    select o.name from storage.objects o where o.bucket_id = 'blog-covers'
      and o.created_at < now() - interval '24 hours'
      and not exists (select 1 from blog.posts p where p.draft ->> 'coverPath' = o.name)
      and not exists (select 1 from blog.publications p where p.content ->> 'coverPath' = o.name)
      order by o.created_at, o.name limit 50
  ) into candidates;

  insert into blog.retired_covers (path) select unnest(candidates) on conflict do nothing;
  return query select unnest(candidates);
end;
$$;

create function public.blog_claim_unused_covers() returns setof text
language sql set search_path = '' as $$ select * from blog.claim_unused_covers(); $$;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('blog-covers', 'blog-covers', false, 1500000, array['image/jpeg','image/png','image/webp','image/gif','image/avif']);

create index blog_public_cover_path on blog.publications ((content ->> 'coverPath')) where content ? 'coverPath';

create policy blog_admin_upload_cover on storage.objects for insert to authenticated with check (
  bucket_id = 'blog-covers' and (select public.admin_access()) = 'authorized'
    and blog.valid_cover_path(name) and not blog.cover_is_retired(name)
);

create policy blog_admin_read_cover on storage.objects for select to authenticated using (
  bucket_id = 'blog-covers' and (select public.admin_access()) = 'authorized'
);

create policy blog_admin_remove_unused_cover on storage.objects for delete to authenticated using (
  bucket_id = 'blog-covers' and blog.cover_is_retired(name)
);

create policy blog_public_read_cover on storage.objects for select to anon, authenticated using (
  bucket_id = 'blog-covers' and exists (
    select 1 from blog.publications p where p.content ? 'coverPath' and p.content ->> 'coverPath' = objects.name
  )
);

revoke execute on all functions in schema blog from public, anon, authenticated;
grant execute on function blog.publication_record(blog.publications), blog.card(jsonb, text) to anon, authenticated;
grant execute on function blog.valid_cover_path(text), blog.admin_list(integer), blog.admin_article(uuid),
  blog.save_article(uuid, integer, jsonb, text), blog.delete_article(uuid, integer),
  blog.cover_is_retired(text), blog.claim_unused_covers() to authenticated;

revoke execute on function public.blog_list(text, text, integer), public.blog_article(text, text),
  public.blog_admin_list(integer), public.blog_admin_article(uuid), public.blog_save_article(uuid, integer, jsonb, text),
  public.blog_delete_article(uuid, integer), public.blog_claim_unused_covers() from public, anon, authenticated;
grant execute on function public.blog_list(text, text, integer), public.blog_article(text, text) to anon, authenticated;
grant execute on function public.blog_admin_list(integer), public.blog_admin_article(uuid),
  public.blog_save_article(uuid, integer, jsonb, text), public.blog_delete_article(uuid, integer),
  public.blog_claim_unused_covers() to authenticated;
