-- Indexes for foreign keys and common filters
-- Run in Supabase SQL Editor

-- profiles
create index if not exists idx_profiles_location on profiles(location);
create index if not exists idx_profiles_skills on profiles using gin(skills);
create index if not exists idx_profiles_interests on profiles using gin(interests);

-- officials (accountability)
create index if not exists idx_officials_level on officials(level);
create index if not exists idx_officials_jurisdiction on officials(jurisdiction);
create index if not exists idx_officials_status on officials(status);
create index if not exists idx_officials_party on officials(party);

-- sessions (FK + filters)
create index if not exists idx_sessions_official_id on sessions(official_id);
create index if not exists idx_sessions_date on sessions(date desc);
create index if not exists idx_sessions_status on sessions(status);
create index if not exists idx_sessions_type on sessions(type);
create index if not exists idx_sessions_official_date on sessions(official_id, date desc);

-- votes (FK + filters)
create index if not exists idx_votes_official_id on votes(official_id);
create index if not exists idx_votes_date on votes(date desc);
create index if not exists idx_votes_position on votes(position);
create index if not exists idx_votes_official_date on votes(official_id, date desc);
