import { NextResponse } from "next/server";
import { AXIOM_BUCKET, NO_STORE, RELEASE_FIELDS, artifactPath, axiomError, requireAxiomInsider } from "@/lib/axiom-insider";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const access = await requireAxiomInsider(request);
    if (!access.ok) return access.response;
    const { data, error } = await access.admin.from("axiom_insider_releases")
      .select(RELEASE_FIELDS)
      .lte("published_at", new Date().toISOString())
      .order("build", { ascending: false }).limit(1).maybeSingle();
    if (error) return axiomError("Release information is unavailable.", 503);
    const preview = await access.admin.storage.from(AXIOM_BUCKET)
      .createSignedUrl("artwork/axiom-preview.png", 900);
    return NextResponse.json({ release: data, previewUrl: preview.error ? null : preview.data?.signedUrl ?? null }, { headers: NO_STORE });
  } catch (error) {
    console.error("AXIOM API ERROR:", error instanceof Error ? error.message : typeof error);
    return axiomError("Insider Access is unavailable.", 503);
  }
}

export async function POST(request: Request) {
  try {
    const access = await requireAxiomInsider(request);
    if (!access.ok) return access.response;
    const body = await request.json().catch(() => null);
    const build = body?.build;
    if (typeof build !== "number" || !Number.isSafeInteger(build) || build < 1 || build > 2147483647) {
      return axiomError("Invalid release.", 400);
    }
    const { data, error } = await access.admin.from("axiom_insider_releases")
      .select("build,artifact_name")
      .eq("build", build).lte("published_at", new Date().toISOString()).maybeSingle();
    if (error) return axiomError("Release information is unavailable.", 503);
    if (!data) return axiomError("Release not found.", 404);
    const result = await access.admin.storage.from(AXIOM_BUCKET)
      .createSignedUrl(artifactPath(data.build, data.artifact_name), 900, { download: true });
    if (result.error || !result.data?.signedUrl) return axiomError("Download is not available yet.", 503);
    return NextResponse.json({ url: result.data.signedUrl }, { headers: NO_STORE });
  } catch (error) {
    console.error("AXIOM API ERROR:", error instanceof Error ? error.message : typeof error);
    return axiomError("Insider Access is unavailable.", 503);
  }
}
