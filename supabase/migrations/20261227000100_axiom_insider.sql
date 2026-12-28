-- AXIOM: explicit access grants only, managed by trusted administrators.
begin;

create table public.axiom_insider_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  active boolean not null default false,
  access_until timestamptz,
  created_at timestamptz not null default now()
);

create table public.axiom_insider_releases (
  build integer primary key check (build > 0),
  version text not null check (version ~ '^[0-9]+(\.[0-9]+){0,2}$'),
  artifact_name text not null check (
    artifact_name ~ '^[A-Za-z0-9_-][A-Za-z0-9_.-]{0,150}\.(dmg|zip)$'
    and position('..' in artifact_name) = 0
  ),
  release_notes text not null default '',
  published_at timestamptz
);

alter table public.axiom_insider_members enable row level security;
alter table public.axiom_insider_releases enable row level security;
revoke all on public.axiom_insider_members, public.axiom_insider_releases from anon, authenticated;
grant select, insert, update, delete on public.axiom_insider_members, public.axiom_insider_releases to service_role;

-- Prevent pre-existing broad storage policies from granting direct client access to this bucket.
-- The bucket must be created PRIVATE via the Supabase dashboard before uploading binaries.
create policy axiom_private_no_direct_client_access
  on storage.objects as restrictive for all to anon, authenticated
  using (bucket_id <> 'axiom-insider')
  with check (bucket_id <> 'axiom-insider');

commit;
