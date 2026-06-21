-- "IA sin humo" — esquema inicial (subscribers, progress, quiz_attempts, feedback)
-- Todas las escrituras pasan por API routes server-side con la service-role key.
-- RLS habilitado y sin policies = ninguna tabla es accesible desde anon/authenticated
-- (la service-role key de Supabase ignora RLS, así que el backend siempre puede operar).

create table if not exists subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  consent_at timestamptz not null,
  consent_version text not null,
  source text not null default 'web',
  created_at timestamptz not null default now()
);

create table if not exists progress (
  id uuid primary key default gen_random_uuid(),
  subscriber_id uuid not null references subscribers (id) on delete cascade,
  lesson_slug text not null,
  status text not null check (status in ('unlocked', 'completed')),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (subscriber_id, lesson_slug)
);

create table if not exists quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  subscriber_id uuid not null references subscribers (id) on delete cascade,
  lesson_slug text not null,
  answers jsonb not null,
  score numeric not null,
  passed boolean not null,
  attempt_no integer not null,
  created_at timestamptz not null default now()
);

create table if not exists feedback (
  id uuid primary key default gen_random_uuid(),
  subscriber_id uuid references subscribers (id) on delete set null,
  lesson_slug text,
  message text not null,
  created_at timestamptz not null default now()
);

alter table subscribers enable row level security;
alter table progress enable row level security;
alter table quiz_attempts enable row level security;
alter table feedback enable row level security;
