import { createClient } from "@supabase/supabase-js";

export const axiomSupabase = createClient(
  process.env.NEXT_PUBLIC_AXIOM_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_AXIOM_SUPABASE_ANON_KEY!
);
