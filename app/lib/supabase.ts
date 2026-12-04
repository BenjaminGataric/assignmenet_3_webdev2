// sets up one shared Supabase client so every API route talks to the same database
// the URL and key come from .env.local so they aren't hardcoded in the repo
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
);
