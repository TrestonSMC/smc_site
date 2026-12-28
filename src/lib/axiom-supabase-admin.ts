import "server-only";
import { createClient } from "@supabase/supabase-js";

export function getAxiomSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_AXIOM_SUPABASE_URL;
  const key = process.env.AXIOM_SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error("Missing AXIOM Supabase configuration.");
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  });
}
