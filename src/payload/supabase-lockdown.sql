-- Run once in the Supabase SQL editor after the first migration creates
-- the `payload` schema. Supabase auto-exposes schemas over its REST Data
-- API to the `anon`/`authenticated` roles; Payload is the only thing that
-- should ever read or write this schema, so revoke their access explicitly
-- (in addition to removing `payload` from Project Settings -> Data API ->
-- Exposed schemas, which must also be done in the dashboard).

revoke all on schema payload from anon, authenticated;
revoke all on all tables in schema payload from anon, authenticated;
revoke all on all sequences in schema payload from anon, authenticated;
alter default privileges in schema payload revoke all on tables from anon, authenticated;
alter default privileges in schema payload revoke all on sequences from anon, authenticated;
