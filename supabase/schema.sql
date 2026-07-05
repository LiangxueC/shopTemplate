-- 在 Supabase 项目的 SQL Editor 里跑这一段，建好 shops 表

create table if not exists shops (
  id uuid primary key default gen_random_uuid(),
  shop_id text unique not null,       -- slug，比如 'joes-diner'，用于 URL: /s/joes-diner
  data jsonb not null,                -- 完整的 shop config（见 src/data/SCHEMA.md）
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- demo 链接是公开只读的，所以允许匿名 select
alter table shops enable row level security;

create policy "Public read access"
  on shops for select
  using (true);

-- insert/update 只允许通过 service role key（我们自己的脚本），不对外开放
-- 所以这里不需要额外的 insert/update policy 给 anon role

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists shops_set_updated_at on shops;
create trigger shops_set_updated_at
  before update on shops
  for each row execute function set_updated_at();
