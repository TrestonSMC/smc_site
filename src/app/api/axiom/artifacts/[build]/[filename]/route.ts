import { NextResponse } from "next/server";
import { AXIOM_BUCKET, NO_STORE, artifactPath, axiomError, requireAxiomInsider } from "@/lib/axiom-insider";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request, context: { params: Promise<{ build: string; filename: string }> }) {
  try {
    const access = await requireAxiomInsider(request);
    if (!access.ok) return access.response;
    const { build, filename } = await context.params;
    if (!/^[1-9][0-9]{0,9}$/.test(build) || Number(build) > 2147483647 ||
        !/^[A-Za-z0-9_-][A-Za-z0-9_.-]{0,150}\.(dmg|zip)$/.test(filename) || filename.includes("..")) {
      return axiomError("Release not found.", 404);
    }
    const { data, error } = await access.admin.from("axiom_insider_releases")
      .select("build,artifact_name")
      .eq("build", Number(build)).eq("artifact_name", filename)
      .lte("published_at", new Date().toISOString()).maybeSingle();
    if (error) return axiomError("Release information is unavailable.", 503);
    if (!data) return axiomError("Release not found.", 404);
    const result = await access.admin.storage.from(AXIOM_BUCKET)
      .createSignedUrl(artifactPath(data.build, data.artifact_name), 900);
    if (result.error || !result.data?.signedUrl) return axiomError("Download is unavailable.", 503);
    const response = NextResponse.redirect(result.data.signedUrl, 307);
    for (const [key, value] of Object.entries(NO_STORE)) response.headers.set(key, value);
    return response;
  } catch {
    return axiomError("Insider Access is unavailable.", 503);
  }
}
