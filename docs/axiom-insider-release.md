# AXIOM Insider release setup

This change intentionally fails closed until a real membership and published release exist. It replaces the client-side shared-code gate with Supabase Auth and server-side approval. It does not ship an installer yet.

## Setup (before production deploy)

1. In the existing SMC Supabase project, apply `supabase/migrations/20261227000100_axiom_insider.sql` once. Make sure the target project is correct.
2. In Storage create a **private** bucket named `axiom-insider`. Set its file size limit to accommodate the signed installer; do not add public or broad client policies.
3. Confirm the existing Vercel server environment variables `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` are present. Never expose the service role key in a browser, app, URL or Git.
4. Invite or create approved Supabase Auth users. Grant access by their exact auth user UUID using the SQL editor:

   ```sql
   insert into public.axiom_insider_members (user_id, active)
   values ('<approved-auth-user-uuid>', true);
   ```

   Set `access_until` for time-limited membership, or `active = false` to revoke future downloads. Never auto-approve signups. Existing shared codes are invalid.

## Release workflow

- Archive and export a NEW universal, Developer ID signed, notarized build from the Mac source including the update badge. Use a new build number and production-specific Sparkle EdDSA key, not the QA key. Ensure no development API keys are bundled, test both architectures and sandbox behavior.
- Native production auth is a separate prerequisite: implement an approved-account sign-in, Keychain token refresh, HTTPS-only production feed, and Sparkle authorization headers. Do not enable the production feed in the binary until this works. Keep signed-feed and pre-extraction verification enabled. QA builds are never shipped.
- Upload the final notarized, verified DMG to the PRIVATE bucket at `releases/<build>/<filename>.dmg`. The same DMG may be used as the full Sparkle update archive.
- Insert a release record into `axiom_insider_releases` with its exact version, build, artifact file name, notes, and `published_at` (null until ready). Ensure the file exists before publishing.
- Generate the signed appcast on the Mac with the production key and URLs rooted at `https://slatermediacompany.com/api/axiom/artifacts/<build>/`. Embed release notes. Use full archives only (no deltas until supported by the server). Upload the unmodified signed appcast as `feeds/appcast.xml` last, after all referenced release records are published. Do not rewrite signed XML or download URLs.
- The website issues a temporary signed download URL after checking membership. Native clients request `/api/axiom/updates/appcast.xml` and the stable artifact URLs with a valid Supabase Bearer JWT. The artifact route returns a short-lived storage redirect rather than sending the binary through Vercel. Do not put tokens in feed URLs or appcast XML. Verify on-device that Authorization is not forwarded to the storage origin by a cross-origin redirect. Earlier issued URLs remain usable until they expire (15 minutes).

## Validation before merging/deploying

- `npx tsc --noEmit`, `npm run build`.
- Unauthenticated release/feed/artifact requests: 401.
- Signed-in but unapproved or expired member: 403.
- Approved member with no published releases: authorized page with no download.
- Approved member with a published artifact: correct metadata and a temporary private download URL. Direct bucket URLs must not be public.
- Test revoked membership, old build paths, invalid filenames, expired URLs, genuine update installation, and launch after relaunch. Check the actual distributed DMG and signed feed with the production signing identity.
- A download gate is not runtime DRM: an authorized recipient can copy the downloaded app. Continuous licensed use and Aura service usage need separate entitlement enforcement.
