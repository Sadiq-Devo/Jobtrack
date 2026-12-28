create table public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  company text not null,
  job_title text not null,
  status text not null default 'Applied',
  applied_on date not null default current_date,
  notes text,
  created_at timestamptz not null default now()
);

create index applications_user_id_created_at_idx
  on public.applications (user_id, created_at desc);

alter table public.applications enable row level security;

revoke all on table public.applications from anon, public;
grant select, insert, update, delete on table public.applications to authenticated;

create policy "Users can read their own applications"
  on public.applications
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can create their own applications"
  on public.applications
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own applications"
  on public.applications
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own applications"
  on public.applications
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);
