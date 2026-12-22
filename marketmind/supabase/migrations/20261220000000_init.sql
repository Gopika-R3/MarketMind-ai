create table public.workspaces (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.workspaces enable row level security;
create policy "owner only" on public.workspaces for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
