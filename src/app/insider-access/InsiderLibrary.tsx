"use client";

import { useState } from "react";
import { Archive, ArrowDownToLine, ArrowUpRight, Clapperboard, FlaskConical, FolderOpen, LayoutGrid, LockKeyhole, LogOut, Monitor, Search, X } from "lucide-react";

type Release = {
  build: number;
  version: string;
  artifact_name: string;
  release_notes: string;
  published_at: string;
};

type Props = {
  release: Release | null;
  previewUrl: string | null;
  email?: string;
  busy: boolean;
  error: string;
  onDownload: () => void;
  onSignOut: () => void;
};

const sections = [
  { label: "All projects", icon: LayoutGrid },
  { label: "Software", icon: Monitor },
  { label: "Film & media", icon: Clapperboard },
  { label: "SMC Labs", icon: FlaskConical },
  { label: "Resources", icon: FolderOpen },
  { label: "Release history", icon: Archive },
] as const;

export default function InsiderLibrary({ release, previewUrl, email, busy, error, onDownload, onSignOut }: Props) {
  const [section, setSection] = useState<string>("All projects");
  const [query, setQuery] = useState("");
  const [showNotes, setShowNotes] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const matches = !query.trim() || "axiom pro 2027 professional video editing macos software".includes(query.trim().toLowerCase());
  const visible = matches && ["All projects", "Software", "Release history"].includes(section) && (section !== "Release history" || !!release);

  return (
    <main className="min-h-screen bg-[#0b0c0f] text-[#f1f1f3] px-5 pb-20 pt-32 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1560px]">
        <header className="flex flex-wrap items-end justify-between gap-5 border-b border-white/10 pb-7">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.19em] text-[#d4b775]"><LockKeyhole size={13}/> SMC Insider Access</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">The Vault</h1>
            <p className="mt-2 text-sm text-[#a1a4ae]">Your private library of SMC projects and releases.</p>
          </div>
          <div className="flex items-center gap-4">
            {email && <span className="hidden text-xs text-white/50 sm:inline">{email}</span>}
            <button onClick={onSignOut} className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-white/80 transition hover:bg-white/10"><LogOut size={15}/> Sign out</button>
          </div>
        </header>
        <div className="mt-8 grid gap-8 lg:grid-cols-[210px_minmax(0,1fr)]">
          <aside aria-label="Library categories" className="flex flex-wrap gap-2 lg:flex-col">
            {sections.map(({label,icon:Icon}) => (
              <button key={label} onClick={() => {setSection(label);setShowNotes(false);}} aria-pressed={section===label}
                className={"flex items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition "+(section===label?"bg-[#d4b775]/10 text-[#e2c58a]":"text-[#a1a4ae] hover:bg-white/5 hover:text-white")}>
                <Icon size={17}/>{label}
              </button>
            ))}
          </aside>
          <section className="min-w-0">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-lg font-medium">{section}</h2>
              <div className="flex w-full items-center gap-3 rounded-lg border border-white/10 bg-[#121419] px-3 py-2.5 sm:w-72">
                <Search size={17} className="shrink-0 text-[#838792]"/>
                <input aria-label="Search projects" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search library" className="w-full bg-transparent text-sm outline-none placeholder:text-[#777c86]"/>
                {query && <button aria-label="Clear search" onClick={()=>setQuery("")}><X size={15}/></button>}
              </div>
            </div>
            {visible ? (
              <article className="overflow-hidden rounded-2xl border border-[#2b303a] bg-[#12151b]">
                <div className="relative bg-[#101a28]">
                  {previewUrl && !imageFailed ? (
                    // Signed, private Supabase artwork URL. No public /public asset is needed.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={previewUrl} alt="AXIOM video editing interface with a cinematic automotive project, monitors and multitrack timeline" referrerPolicy="no-referrer" onError={()=>setImageFailed(true)} className="block aspect-[1.7] w-full object-contain"/>
                  ) : (
                    <div className="flex aspect-[1.7] flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_center,#193550,#10151d_70%)]">
                      <Monitor size={42} className="text-[#56b9f7]"/>
                      <span className="text-3xl font-semibold tracking-wider text-[#e7f4ff]">AXIOM PRO 2027</span>
                      <span className="text-xs text-white/50">Project preview unavailable</span>
                    </div>
                  )}
                  <span className="absolute bottom-3 right-3 rounded bg-black/80 px-2.5 py-1 text-[10px] text-white/80">Promotional mockup</span>
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-5">
                    <div>
                      <p className="mb-2 text-xs font-medium uppercase tracking-widest text-[#70b9f5]">Software · macOS</p>
                      <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">AXIOM PRO 2027</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#aeb3be]">Professional video editing, color, audio and AI-assisted workflows.</p>
                      {release && <p className="mt-3 text-xs text-white/60">Version {release.version} · Build {release.build}</p>}
                    </div>
                    {release ? (
                      <button onClick={onDownload} disabled={busy} className="flex items-center justify-center gap-2 rounded-lg bg-[#1674cb] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2589e2] disabled:opacity-50"><ArrowDownToLine size={17}/>{busy?"Preparing download…":"Download for macOS"}</button>
                    ) : <span role="status" className="rounded-lg border border-white/10 px-4 py-3 text-sm text-white/60">Release in preparation</span>}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                    <p className="flex items-center gap-2 text-xs text-[#aeb3be]"><LockKeyhole size={13}/> For approved Insider members</p>
                    {release?.release_notes && <button onClick={()=>setShowNotes(!showNotes)} aria-expanded={showNotes} className="flex items-center gap-2 text-sm text-[#8acbff]">{showNotes?"Hide release notes":"Release notes"}<ArrowUpRight size={15}/></button>}
                  </div>
                  {showNotes && release?.release_notes && <div className="mt-4 whitespace-pre-wrap rounded-lg bg-black/20 p-4 text-sm leading-relaxed text-white/80">{release.release_notes}</div>}
                  {error && <p role="alert" className="mt-4 text-sm text-red-300">{error}</p>}
                </div>
              </article>
            ) : (
              <div className="flex min-h-60 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/10 text-center">
                <FolderOpen size={30} className="text-[#858994]"/>
                <p className="font-medium">{query ? "No matching projects" : "No items published in this collection yet"}</p>
                <button onClick={()=>{setSection("All projects");setQuery("");}} className="text-sm text-[#d4b775]">View all projects</button>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
