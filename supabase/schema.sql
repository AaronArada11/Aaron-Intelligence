-- Supabase pgvector schema & RLS for Aaron Intelligence RAG knowledge base
-- Apply via Supabase SQL Editor or migration pipeline.

create extension if not exists vector;

create table if not exists public.documents (
  id bigserial primary key,
  source text not null,
  chunk_id integer not null,
  content text not null,
  embedding vector(3072) not null,
  created_at timestamptz not null default now(),
  unique (source, chunk_id)
);

-- Enable Row-Level Security so public /chat queries can safely use SUPABASE_ANON_KEY
alter table public.documents enable row level security;

drop policy if exists "Allow public read-only access to knowledge chunks" on public.documents;
create policy "Allow public read-only access to knowledge chunks"
  on public.documents
  for select
  to anon, authenticated
  using (true);

-- Note: Only service_role (offline backend/ingest.py) can insert/update/delete rows.

drop function if exists public.match_documents(vector, integer);

create or replace function public.match_documents(
  query_embedding vector(3072),
  match_count integer default 4
)
returns table (
  id bigint,
  source text,
  chunk_id integer,
  content text,
  similarity double precision
)
language sql
stable
security invoker
set search_path = public
as $$
  select
    d.id,
    d.source,
    d.chunk_id,
    d.content,
    1 - (d.embedding <=> query_embedding) as similarity
  from public.documents d
  order by d.embedding <=> query_embedding
  limit match_count;
$$;

grant execute on function public.match_documents(vector(3072), integer) to anon, authenticated;
