create table if not exists listens (
  id bigserial primary key,
  listened_at timestamptz not null,
  title text not null,
  artist text not null default '',
  album text not null default '',
  duration_ms bigint not null default 0,
  played_ms bigint not null default 0,
  source_app text not null default '',
  unique (listened_at, title, source_app)  -- makes upload retries safe
);
