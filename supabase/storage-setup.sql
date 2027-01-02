-- Supabase Storage Setup for Party of Parents
-- Run this in Supabase SQL Editor

-- 1. Avatars bucket
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

-- 2. Videos bucket
insert into storage.buckets (id, name, public)
values ('videos', 'videos', true)
on conflict (id) do nothing;

-- 3. Avatar policies
create policy "Users can upload own avatar" on storage.objects
  for insert with check (
    bucket_id = 'avatars' and
    auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can update own avatar" on storage.objects
  for update using (
    bucket_id = 'avatars' and
    auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Public can view avatars" on storage.objects
  for select using (bucket_id = 'avatars');

-- 4. Video policies
create policy "Users can upload own videos" on storage.objects
  for insert with check (
    bucket_id = 'videos' and
    auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can update own videos" on storage.objects
  for update using (
    bucket_id = 'videos' and
    auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Public can view videos" on storage.objects
  for select using (bucket_id = 'videos');

-- 5. Add avatar_url to profiles if missing
alter table profiles add column if not exists avatar_url text;

-- 6. Videos table for metadata
create table if not exists videos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  storage_path text not null,
  public_url text,
  created_at timestamptz default now()
);

alter table videos enable row level security;

create policy "Users can view all videos" on videos for select using (true);
create policy "Users can insert own videos" on videos for insert with check (auth.uid() = user_id);
create policy "Users can delete own videos" on videos for delete using (auth.uid() = user_id);
