import { AXIOM_BUCKET, NO_STORE, axiomError, requireAxiomInsider } from "@/lib/axiom-insider";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const access = await requireAxiomInsider(request);
    if (!access.ok) return access.response;
    const { data, error } = await access.admin.storage.from(AXIOM_BUCKET).download("feeds/appcast.xml");
    if (error || !data) return axiomError("Update feed is not available yet.", 404);
    // Serve exactly the signed bytes. Do not parse, reformat, or replace URLs in this document.
    if (data.size > 1_000_000) return axiomError("Update feed is unavailable.", 503);
    return new Response(await data.arrayBuffer(), {
      headers: { ...NO_STORE, "Content-Type": "application/rss+xml; charset=utf-8" }
    });
  } catch {
    return axiomError("Insider Access is unavailable.", 503);
  }
}
