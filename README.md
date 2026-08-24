# Ammama’s Stories

A child-safe AI storytelling app built with Next.js, Supabase and Gemini.

## Run locally

1. Copy `.env.example` to `.env.local` and add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `GEMINI_API_KEY`.
2. Run the SQL in `supabase/migrations/001_storyspark.sql` in the Supabase SQL editor.
3. `npm install && npm run dev`

Stories are generated server-side with Gemini. Playback uses the browser's built-in text-to-speech voice, so no audio API key or stored MP3 is needed.
