-- Government Accountability & Voting Transparency schema
-- Sources: Congress.gov, FEC, state legislative records, local government minutes
-- All data must cite verifiable public records. Distinguishes confirmed absence vs unavailable data.

create table if not exists officials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  office text not null,
  level text not null check (level in ('federal', 'state', 'county', 'municipal', 'school_board')),
  jurisdiction text not null,
  party text,
  status text default 'active' check (status in ('active', 'former', 'appointed')),
  photo_url text,
  source_url text,
  created_at timestamptz default now()
);

create table if not exists sessions (
  id uuid primary key default gen_random_uuid(),
  official_id uuid references officials(id) on delete cascade,
  date date not null,
  type text not null check (type in ('floor', 'committee', 'work_session', 'hearing')),
  committee text,
  status text not null check (status in ('present', 'absent', 'excused', 'unavailable')),
  source_url text,
  notes text,
  created_at timestamptz default now()
);

create table if not exists votes (
  id uuid primary key default gen_random_uuid(),
  official_id uuid references officials(id) on delete cascade,
  date date not null,
  bill text not null,
  description text,
  position text not null check (position in ('yes', 'no', 'abstain', 'absent', 'present')),
  result text,
  source_url text,
  created_at timestamptz default now()
);

alter table officials enable row level security;
alter table sessions enable row level security;
alter table votes enable row level security;

create policy "public read officials" on officials for select using (true);
create policy "public read sessions" on sessions for select using (true);
create policy "public read votes" on votes for select using (true);
