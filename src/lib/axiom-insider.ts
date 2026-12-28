import { NextResponse } from "next/server";
import { getAxiomSupabaseAdmin as getSupabaseAdmin } from "@/lib/axiom-supabase-admin";

export const AXIOM_BUCKET = "axiom-insider";
export const NO_STORE = { "Cache-Control": "private, no-store, max-age=0", Vary: "Authorization" };

export function axiomError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: NO_STORE });
}

// Every request authenticates against Supabase Auth and an explicit, server-managed entitlement.
export async function requireAxiomInsider(request: Request) {
  const token = request.headers.get("authorization")?.match(/^Bearer ([^\s]+)$/i)?.[1];
  if (!token) return { ok: false as const, response: axiomError("Sign in to Insider Access.", 401) };

  const authClient = getSupabaseAdmin();
  const { data: { user }, error } = await authClient.auth.getUser(token);
  const admin = getSupabaseAdmin();
  if (error || !user) return { ok: false as const, response: axiomError("Sign in again.", 401) };

  const { data: membership, error: membershipError } = await admin
    .from("axiom_insider_members")
    .select("active,access_until")
    .eq("user_id", user.id)
    .maybeSingle();

  if (membershipError) {
    console.error("AXIOM MEMBERSHIP ERROR:", membershipError.code, membershipError.message);
    return { ok: false as const, response: axiomError("Insider Access is unavailable.", 503) };
  }
  if (!membership?.active || (membership.access_until && Date.parse(membership.access_until) <= Date.now())) {
    return { ok: false as const, response: axiomError("Your account does not have active AXIOM Insider access.", 403) };
  }
  return { ok: true as const, admin };
}

export const RELEASE_FIELDS = "build,version,artifact_name,release_notes,published_at";

export function artifactPath(build: number, filename: string) {
  return `releases/${build}/${filename}`;
}
