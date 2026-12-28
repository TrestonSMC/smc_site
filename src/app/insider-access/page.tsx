"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Lock } from "lucide-react";
import InsiderLibrary from "./InsiderLibrary";
import type { Session } from "@supabase/supabase-js";
import { axiomSupabase as supabase } from "@/lib/axiom-supabase";

type Release = {
  build: number;
  version: string;
  artifact_name: string;
  release_notes: string;
  published_at: string;
};

export default function InsiderAccessPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [release, setRelease] = useState<Release | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next);
      setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const abort = new AbortController();
    setAuthorized(false);
    setRelease(null);
    setPreviewUrl(null);
    setError("");
    if (!session) return () => abort.abort();
    fetch("/api/axiom/release", {
      headers: { Authorization: `Bearer ${session.access_token}` },
      cache: "no-store",
      signal: abort.signal,
    }).then(async (response) => {
      const data = await response.json();
      if (abort.signal.aborted) return;
      if (!response.ok) throw new Error(data.error || "Access could not be verified.");
      setRelease(data.release);
      setPreviewUrl(typeof data.previewUrl === "string" ? data.previewUrl : null);
      setAuthorized(true);
    }).catch((err: unknown) => {
      if (!abort.signal.aborted) setError(err instanceof Error ? err.message : "Access could not be verified.");
    });
    return () => abort.abort();
  }, [session]);

  const unlock = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const { error: loginError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (loginError) setError("Sign-in failed. Check your credentials or contact SMC.");
      else setPassword("");
    } catch {
      setError("Sign-in is unavailable. Try again.");
    } finally {
      setBusy(false);
    }
  };

  const lock = async () => {
    setAuthorized(false);
    setRelease(null);
    setPreviewUrl(null);
    setEmail("");
    setPassword("");
    setError("");
    const { error: signOutError } = await supabase.auth.signOut({ scope: "local" });
    if (signOutError) setError("Could not sign out. Please try again.");
  };

  const download = async () => {
    if (!session || !release) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/axiom/release", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({ build: release.build }),
        cache: "no-store",
      });
      const data = await response.json();
      if (!response.ok || typeof data.url !== "string") throw new Error(data.error || "Download unavailable.");
      window.location.assign(data.url);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Download unavailable.");
    } finally {
      setBusy(false);
    }
  };

  const fadeUp = useMemo(
    () => ({
      hidden: { opacity: 0, y: 14 },
      visible: { opacity: 1, y: 0 },
    }),
    []
  );

  if (authorized) {
    return <InsiderLibrary release={release} previewUrl={previewUrl} email={session?.user.email} busy={busy} error={error} onDownload={download} onSignOut={lock} />;
  }

  return (
    <main className="relative min-h-screen text-white overflow-hidden bg-transparent">
      {/* Cinematic background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.video
          initial={{ scale: 1.05 }}
          animate={{ scale: 1.12 }}
          transition={{ duration: 22, ease: "linear" }}
          className="h-full w-full object-cover brightness-[0.62] contrast-[1.05]"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </motion.video>
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.12),transparent_45%)]" />
      </div>

      <div className="relative z-10">
        {/* Private Room Card */}
        <section className="px-6 pt-32 pb-20">
          <div className="mx-auto max-w-4xl">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="relative rounded-[36px] border border-[rgba(212,175,55,0.36)] bg-white/[0.04] backdrop-blur-xl p-10 md:p-14
                         shadow-[0_30px_110px_rgba(0,0,0,0.75),0_0_0_1px_rgba(212,175,55,0.12),0_0_50px_rgba(212,175,55,0.14)]"
            >
              {/* Subtle gold glow edge */}
              <div
                className="pointer-events-none absolute -inset-px rounded-[36px] opacity-70"
                style={{
                  background:
                    "radial-gradient(900px circle at 25% 0%, rgba(212,175,55,0.18), transparent 55%)",
                }}
              />

              {loading ? (
                <div className="text-center text-white/70">Checking your session…</div>
              ) : !authorized ? (
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 text-xs tracking-widest text-[rgba(212,175,55,0.88)] font-semibold">
                    <Lock className="h-4 w-4" />
                    RESTRICTED
                  </div>

                  <h1 className="mt-6 text-4xl md:text-5xl font-semibold tracking-tight">
                    Insider Access
                  </h1>

                  <p className="mt-5 text-white/72 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                    Access our world
                    <br />
                    The newest release from Slater Media Company — built to redefine how you experience content.
                    Get early access to development projects, private SMC drops, curated resources, and more.
                    <br />
                    <span className="text-white/85 font-semibold">
                      Sign in with your approved Insider account.
                    </span>
                  </p>

                  {session ? (
                    <div className="mt-10 space-y-4">
                      <p role="status" className="text-sm text-white/70">
                        {error || "Verifying your Insider membership…"}
                      </p>
                      <button onClick={lock} className="text-sm underline">Sign out</button>
                    </div>
                  ) : (
                    <form onSubmit={unlock} className="mt-10 max-w-md mx-auto space-y-4">
                      <label className="block text-left text-sm text-white/75">
                        Email
                        <input type="email" autoComplete="username" required value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-[#d4af37]" />
                      </label>
                      <label className="block text-left text-sm text-white/75">
                        Password
                        <input type="password" autoComplete="current-password" required value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-[#d4af37]" />
                      </label>
                      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
                      <button type="submit" disabled={busy}
                        className="w-full rounded-full border border-[#d4af37]/50 bg-black/40 px-6 py-3 text-sm font-semibold hover:bg-black/60 disabled:opacity-60">
                        {busy ? "Signing in…" : "Sign in →"}
                      </button>
                      <p className="text-xs text-white/50">Access is by invitation only. Contact SMC to request access or reset your password.</p>
                    </form>
                  )}
                </div>
              ) : null}

              <div className="mt-14 text-center text-xs text-white/35">
                © {new Date().getFullYear()} Slater Media Company
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  );
}
