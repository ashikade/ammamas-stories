create table if not exists public.stories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  story_text text not null,
  keywords jsonb not null default '[]'::jsonb,
  mood text not null default 'Surprise Me',
  word_count integer not null,
  audio_path text,
  created_at timestamptz not null default now()
);
create index if not exists stories_user_created_idx on public.stories (user_id, created_at desc);
alter table public.stories enable row level security;
create policy "Users read own stories" on public.stories for select using (auth.uid() = user_id);
create policy "Users create own stories" on public.stories for insert with check (auth.uid() = user_id);
create policy "Users delete own stories" on public.stories for delete using (auth.uid() = user_id);

insert into storage.buckets (id, name, public) values ('story-audio', 'story-audio', false) on conflict (id) do nothing;
create policy "Users read their story audio" on storage.objects for select using (bucket_id = 'story-audio' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Users add their story audio" on storage.objects for insert with check (bucket_id = 'story-audio' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Users remove their story audio" on storage.objects for delete using (bucket_id = 'story-audio' and (storage.foldername(name))[1] = auth.uid()::text);
