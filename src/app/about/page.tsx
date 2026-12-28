
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Clapperboard,
  BriefcaseBusiness,
  Code2,
  ShieldCheck,
  Target,
  Telescope,
  Lightbulb,
  Layers,
  UserRound,
  Monitor,
} from "lucide-react";

/* =========================================================
   COMPANY DATA
========================================================= */

const capabilities = [
  {
    icon: Clapperboard,
    title: "Creative Production",
    description:
      "Cinematic storytelling, commercial productions, wedding films, photography, and professional visual content.",
    href: "/services",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Solutions",
    description:
      "Ongoing creative partnerships, business content management, branded design, and digital presence management.",
    href: "/services/business-solutions",
  },
  {
    icon: Code2,
    title: "Technology & Development",
    description:
      "Custom websites, mobile applications, business systems, and proprietary technology.",
    href: "/services/business-solutions#technology",
  },
];

const evolution = [
  {
    phase: "The Foundation",
    title: "A passion for cinema.",
    description:
      "Slater Media Company began with a vision to create meaningful visual experiences through filmmaking, cinematography, and storytelling.",
  },
  {
    phase: "The Expansion",
    title: "Beyond the camera.",
    description:
      "Our creative capabilities expanded into professional content management, graphic design, and long-term business partnerships.",
  },
  {
    phase: "The Development",
    title: "Building digital experiences.",
    description:
      "We introduced website development, mobile applications, and custom business systems, bringing creativity and technology together.",
  },
  {
    phase: "The Innovation",
    title: "Creating our own tools.",
    description:
      "With the development of AXIOM, Slater Media Company took the next step toward building proprietary software that supports our creative ambitions.",
  },
  {
    phase: "2027 & Beyond",
    title: "A bigger vision.",
    description:
      "We continue to develop our capabilities as an independent creative and technology company, focused on quality, meaningful partnerships, and purposeful innovation.",
  },
];

const values = [
  {
    icon: Lightbulb,
    title: "Creativity",
    description:
      "Every project begins with an idea. We believe those ideas deserve imagination, intention, and thoughtful execution.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "Honest communication, clear expectations, and accountability are at the foundation of every relationship.",
  },
  {
    icon: Layers,
    title: "Quality",
    description:
      "From the first frame to the final line of code, the details matter. We approach every project with care and purpose.",
  },
  {
    icon: Code2,
    title: "Innovation",
    description:
      "We continually explore new methods, technologies, and possibilities to expand what we are capable of creating.",
  },
];

/* =========================================================
   ANIMATIONS
========================================================= */

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={fadeUp}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* =========================================================
   SHARED COMPONENTS
========================================================= */

function Dot() {
  return (
    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00B4FF] shadow-[0_0_12px_rgba(0,180,255,0.65)]" />
  );
}

function NeonLine() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-[linear-gradient(90deg,rgba(179,106,255,0.95),rgba(0,180,255,0.95),rgba(255,196,92,0.95))] opacity-70"
    />
  );
}

function SectionTitle({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2">
        <Dot />

        <p className="text-xs font-semibold tracking-[0.22em] text-white/60">
          {kicker}
        </p>
      </div>

      <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-2xl leading-relaxed text-white/65">
          {description}
        </p>
      )}
    </div>
  );
}

function Divider() {
  return (
    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
  );
}

/* =========================================================
   BACKGROUND
========================================================= */

function PageBackground() {
  const reduceMotion = useReducedMotion();

  const stars = [
    { top: "8%", left: "12%", delay: 0.3 },
    { top: "24%", left: "68%", delay: 0.9 },
    { top: "48%", left: "20%", delay: 1.4 },
    { top: "74%", left: "75%", delay: 2 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.07),transparent_35%)]" />

      <div className="absolute -left-64 -top-48 h-[800px] w-[800px] rounded-full bg-[radial-gradient(circle,rgba(179,106,255,0.20),transparent_65%)] blur-3xl" />

      <div className="absolute -right-64 top-0 h-[850px] w-[850px] rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.16),transparent_65%)] blur-3xl" />

      <div className="absolute -left-72 top-[35%] h-[800px] w-[800px] rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.08),transparent_65%)] blur-3xl" />

      <div className="absolute -right-72 top-[60%] h-[750px] w-[750px] rounded-full bg-[radial-gradient(circle,rgba(179,106,255,0.12),transparent_65%)] blur-3xl" />

      <div className="absolute -bottom-72 left-[25%] h-[800px] w-[800px] rounded-full bg-[radial-gradient(circle,rgba(255,196,92,0.09),transparent_65%)] blur-3xl" />

      {!reduceMotion &&
        stars.map((star, index) => (
          <motion.div
            key={index}
            className="absolute"
            style={{
              top: star.top,
              left: star.left,
            }}
            initial={{ opacity: 0, x: -40, y: -20 }}
            animate={{
              opacity: [0, 0.65, 0],
              x: [-40, 240],
              y: [-20, 85],
            }}
            transition={{
              delay: star.delay,
              duration: 2.5,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "easeOut",
            }}
          >
            <div className="h-px w-[250px] -rotate-[20deg] bg-gradient-to-r from-transparent via-white/75 to-transparent" />
          </motion.div>
        ))}
    </div>
  );
}

/* =========================================================
   FOUNDER PORTRAIT
========================================================= */

function FounderPortrait() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 shadow-[0_24px_90px_rgba(0,0,0,0.5)]">
      {!imageFailed ? (
        <Image
          src="/images/about/treston-slater.jpg"
          alt="Treston Slater, founder of Slater Media Company"
          fill
          sizes="(max-width: 767px) 100vw, 450px"
          className="object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,180,255,0.13),transparent_65%)]" />

          <UserRound
            aria-hidden="true"
            className="relative h-24 w-24 stroke-1 text-white/15"
          />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/10" />

      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          Treston Slater
        </h2>

        <p className="mt-1 text-sm text-white/65">
          Founder, Slater Media Company
        </p>
      </div>

      <NeonLine />
    </div>
  );
}

/* =========================================================
   CAPABILITY CARD
========================================================= */

function CapabilityCard({
  icon: Icon,
  title,
  description,
  href,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}) {
  return (
    <motion.article
      variants={fadeUp}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-7 backdrop-blur transition hover:border-white/20"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#00B4FF]/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5">
        <Icon className="h-6 w-6 text-[#78CFFF]" />
      </div>

      <h3 className="relative mt-6 text-xl font-semibold tracking-tight">
        {title}
      </h3>

      <p className="relative mt-3 text-sm leading-relaxed text-white/65">
        {description}
      </p>

      <div className="relative mt-auto pt-7">
        <Link
          href={href}
          className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-white"
        >
          Explore capabilities

          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.article>
  );
}

/* =========================================================
   ACTUAL AXIOM INTERFACE
========================================================= */

function AxiomInterface() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#090B10] shadow-[0_30px_100px_rgba(0,0,0,0.6)] md:rounded-2xl">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.035] px-4 py-3">
        <Monitor className="h-4 w-4 text-white/40" />

        <span className="text-xs font-medium text-white/60">
          AXIOM PRO — Editing Workspace
        </span>
      </div>

      {!imageFailed ? (
        <Image
          src="/images/about/axiom-interface.png"
          alt="Actual AXIOM PRO professional video editing interface developed by Slater Media Company"
          width={1920}
          height={1080}
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="h-auto w-full"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="grid aspect-video place-items-center">
          <div className="text-center">
            <Monitor className="mx-auto h-10 w-10 text-white/20" />

            <p className="mt-3 text-sm text-white/45">
              AXIOM PRO
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   ABOUT PAGE
========================================================= */

export default function AboutPage() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="relative min-h-screen overflow-hidden bg-neutral-950 text-white">
      <PageBackground />

      <div className="relative">

        {/* ================================================
            HERO
        ================================================ */}

        <section className="mx-auto max-w-6xl px-6 pb-16 pt-28 md:pb-24 md:pt-36">
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={stagger}
            className="mx-auto max-w-4xl text-center"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium tracking-wider text-white/70"
            >
              <Dot />
              ABOUT SLATER MEDIA COMPANY
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-7 text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl"
            >
              Creativity without
              <span className="mt-2 block bg-gradient-to-r from-white via-white/85 to-white/50 bg-clip-text text-transparent">
                boundaries.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg"
            >
              An independent creative and technology company
              built on the belief that imagination should never
              be limited by capability.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"
            >
              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-7 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-white/90"
              >
                Our capabilities

                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/#showroom"
                className="inline-flex items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold transition hover:bg-white/10"
              >
                View our work
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>

          <div className="mt-14 md:mt-20">
            <Divider />
          </div>
        </section>

        {/* ================================================
            MEET THE FOUNDER
        ================================================ */}

        <section
          id="founder"
          className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-20 md:pb-28"
        >
          <Reveal>
            <div className="grid items-center gap-10 md:grid-cols-12 md:gap-16">

              {/* Portrait */}

              <div className="md:col-span-5">
                <FounderPortrait />
              </div>

              {/* Founder biography */}

              <div className="md:col-span-7">
                <div className="flex items-center gap-2">
                  <Dot />

                  <p className="text-xs font-semibold tracking-[0.22em] text-white/60">
                    MEET THE FOUNDER
                  </p>
                </div>

                <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
                  Treston Slater.
                </h2>

                <p className="mt-3 text-sm font-medium text-[#78CFFF] md:text-base">
                  Founder & Creative Director
                </p>

                <div className="mt-7 space-y-5 leading-relaxed text-white/65">
                  <p>
                    Treston founded Slater Media Company with
                    a passion for filmmaking, storytelling, and
                    the creative process behind bringing ideas
                    to life.
                  </p>

                  <p>
                    His background spans video production,
                    cinematography, post-production, creative
                    design, and digital development. With an
                    interest in both the artistic and technical
                    sides of creation, he has continued to
                    expand the capabilities of Slater Media
                    Company beyond traditional media production.
                  </p>

                  <p>
                    From producing cinematic content to
                    developing websites, mobile applications,
                    and custom business systems, his approach
                    brings creative vision and technical
                    execution together.
                  </p>

                  <p>
                    That same ambition led to the development
                    of AXIOM, Slater Media Company's proprietary
                    video editing application, representing a
                    new chapter in the company's commitment
                    to innovation.
                  </p>
                </div>

                <div className="mt-8 border-l-2 border-[#00B4FF]/50 pl-5">
                  <p className="text-lg font-medium leading-relaxed text-white/85 md:text-xl">
                    Creating without limitations has always
                    been at the heart of Slater Media Company.
                  </p>
                </div>

                <div className="mt-8">
                  <div className="font-semibold tracking-tight">
                    Treston Slater
                  </div>

                  <div className="mt-1 text-xs text-white/45">
                    Founder, Slater Media Company
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ================================================
            WHO WE ARE
        ================================================ */}

        <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          <div className="mb-16">
            <Divider />
          </div>

          <Reveal>
            <div className="grid gap-10 lg:grid-cols-2">
              <SectionTitle
                kicker="WHO WE ARE"
                title="More than a media company."
              />

              <div className="space-y-5 leading-relaxed text-white/65">
                <p>
                  Slater Media Company is a Phoenix,
                  Arizona-based creative and technology
                  company bringing professional production,
                  business solutions, and digital development
                  together under one brand.
                </p>

                <p>
                  Our foundation is built on storytelling.
                  Our capabilities extend into technology.
                  Together, they allow us to approach projects
                  from both a creative and technical
                  perspective.
                </p>

                <p>
                  Whether we are documenting an important
                  moment, managing a business's creative
                  presence, or developing a custom digital
                  solution, we approach every project with
                  the same commitment to quality and intention.
                </p>
              </div>
            </div>
          </Reveal>

          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={stagger}
            className="mt-10 grid items-stretch gap-5 md:grid-cols-3"
          >
            {capabilities.map((item) => (
              <CapabilityCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
                href={item.href}
              />
            ))}
          </motion.div>
        </section>

        {/* ================================================
            COMPANY EVOLUTION
        ================================================ */}

        <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          <Reveal>
            <SectionTitle
              kicker="OUR EVOLUTION"
              title="Always looking forward."
              description="Slater Media Company continues to evolve through the exploration of new creative disciplines, technologies, and opportunities."
            />
          </Reveal>

          <div className="relative mt-12">
            <div className="absolute bottom-5 left-[7px] top-5 w-px bg-gradient-to-b from-[#00B4FF]/60 via-white/20 to-transparent md:left-[199px]" />

            <div className="grid gap-10">
              {evolution.map((item) => (
                <Reveal
                  key={item.phase}
                  className="relative grid gap-4 pl-9 md:grid-cols-[200px_1fr] md:gap-10 md:pl-0"
                >
                  <div className="absolute left-0 top-2 grid h-4 w-4 place-items-center rounded-full border border-[#00B4FF]/30 bg-neutral-950 md:left-[192px]">
                    <Dot />
                  </div>

                  <div className="pt-0.5 md:pr-8 md:text-right">
                    <span className="text-xs font-semibold tracking-wider text-[#78CFFF]">
                      {item.phase}
                    </span>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
                    <h3 className="text-xl font-semibold tracking-tight">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================
            PROPRIETARY TECHNOLOGY — AXIOM
        ================================================ */}

        <section
          id="innovation"
          className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-20 md:pb-28"
        >
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B1018] p-6 shadow-[0_24px_100px_rgba(0,0,0,0.55)] sm:p-9 md:p-12">

              {/* Ambient lighting */}

              <div className="pointer-events-none absolute -right-44 -top-64 h-[800px] w-[800px] rounded-full bg-[radial-gradient(circle,rgba(0,150,255,0.17),transparent_65%)] blur-3xl" />

              <div className="pointer-events-none absolute -bottom-72 -left-52 h-[650px] w-[650px] rounded-full bg-[radial-gradient(circle,rgba(70,90,220,0.12),transparent_65%)] blur-3xl" />

              <div className="relative">

                {/* Innovation introduction */}

                <div className="max-w-3xl">
                  <div className="flex items-center gap-2">
                    <Dot />

                    <span className="text-xs font-semibold tracking-[0.22em] text-[#78CFFF]">
                      INNOVATION FROM WITHIN
                    </span>
                  </div>

                  <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
                    When existing tools aren't enough,
                    <span className="mt-1 block text-white/65">
                      we build our own.
                    </span>
                  </h2>

                  <p className="mt-6 max-w-2xl leading-relaxed text-white/65">
                    Our commitment to innovation extends beyond
                    the services we provide. We are also
                    developing the technology behind our
                    creative process.
                  </p>
                </div>

                {/* AXIOM product identity */}

                <div className="mt-10 flex flex-wrap items-end justify-between gap-4 md:mt-16">
                  <div>
                    <div className="text-4xl font-bold tracking-[0.16em] text-white md:text-6xl">
                      AXIOM
                      <span className="ml-2 text-lg font-medium tracking-widest text-[#78CFFF] md:text-2xl">
                        PRO
                      </span>
                    </div>

                    <p className="mt-3 max-w-md text-sm text-white/50">
                      Proprietary video editing software developed
                      by Slater Media Company.
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full border border-[#00B4FF]/20 bg-[#00B4FF]/5 px-4 py-2 text-xs font-medium text-[#78CFFF]">
                    <Dot />
                    DEVELOPED IN-HOUSE
                  </div>
                </div>

                {/* Actual software screenshot */}

                <div className="mt-7">
                  <AxiomInterface />
                </div>

                <p className="mt-3 text-xs text-white/40">
                  AXIOM PRO — Native macOS editing environment.
                </p>

                {/* About the technology */}

                <div className="mt-9 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-2 md:gap-12">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">
                      A new chapter for SMC.
                    </h3>

                    <p className="mt-4 leading-relaxed text-white/65">
                      AXIOM marks a significant step in the
                      evolution of Slater Media Company. By
                      developing our own video editing
                      application, we are exploring new ways
                      to support creative workflows and expand
                      our technical capabilities.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">
                      Innovation with purpose.
                    </h3>

                    <p className="mt-4 leading-relaxed text-white/65">
                      Building proprietary technology is about
                      more than developing software. It reflects
                      our belief that creative possibilities
                      expand when we have greater control over
                      the tools we use to bring ideas to life.
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {[
                    "Native macOS development",
                    "Professional editing workflows",
                    "In-house software innovation",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-white/65"
                    >
                      <Dot />
                      {item}
                    </div>
                  ))}
                </div>

                {/* No download links or product CTA */}

                <div className="mt-10 border-t border-white/10 pt-8 text-center">
                  <p className="mx-auto max-w-2xl text-xl font-medium leading-relaxed text-white/85 md:text-2xl">
                    We're not simply adapting to the future
                    of creative production.
                    <span className="mt-1 block text-[#78CFFF]">
                      We're actively building it.
                    </span>
                  </p>
                </div>
              </div>

              <NeonLine />
            </div>
          </Reveal>
        </section>

        {/* ================================================
            MISSION & VISION
        ================================================ */}

        <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          <Reveal>
            <SectionTitle
              kicker="WHAT DRIVES US"
              title="Purpose behind everything we create."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-8 backdrop-blur md:p-10">
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/5">
                  <Target className="h-7 w-7 text-[#78CFFF]" />
                </div>

                <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                  Our Mission
                </h3>

                <p className="mt-4 text-lg leading-relaxed text-white/65">
                  To transform ideas into meaningful creative
                  and digital experiences through quality,
                  innovation, and purposeful execution.
                </p>

                <NeonLine />
              </div>
            </Reveal>

            <Reveal>
              <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-8 backdrop-blur md:p-10">
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/5">
                  <Telescope className="h-7 w-7 text-[#78CFFF]" />
                </div>

                <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                  Our Vision
                </h3>

                <p className="mt-4 text-lg leading-relaxed text-white/65">
                  To become a leading independent creative and
                  technology company that continually expands
                  what is possible through storytelling,
                  development, and innovation.
                </p>

                <NeonLine />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================================================
            COMPANY VALUES
        ================================================ */}

        <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          <Reveal>
            <SectionTitle
              kicker="OUR VALUES"
              title="One standard, always."
              description="The principles that guide how we create, develop, and work with the people who trust us with their ideas."
            />
          </Reveal>

          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={stagger}
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <motion.article
                  key={value.title}
                  variants={fadeUp}
                  className="rounded-3xl border border-white/10 bg-white/[0.035] p-7"
                >
                  <Icon className="h-7 w-7 text-[#78CFFF]" />

                  <h3 className="mt-5 text-lg font-semibold tracking-tight">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {value.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </section>

        {/* ================================================
            FINAL CTA
        ================================================ */}

        <section className="mx-auto max-w-6xl px-6 pb-20">
          <Divider />

          <Reveal className="relative py-20 text-center md:py-28">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[700px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.08),transparent_65%)] blur-3xl" />

            <div className="relative">
              <p className="text-xs font-semibold tracking-[0.22em] text-white/50">
                SLATER MEDIA COMPANY
              </p>

              <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                The only limit is what we
                <span className="block text-white/65">
                  haven't imagined yet.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl leading-relaxed text-white/65">
                From creative production to custom technology,
                every great project starts with an idea.
                Let's bring yours to life.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/services"
                  className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-7 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-white/90"
                >
                  Explore our capabilities

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold transition hover:bg-white/10"
                >
                  Start a conversation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Divider />
        </section>

        <footer className="px-6 pb-10 text-center text-sm text-white/40">
          © {new Date().getFullYear()} Slater Media Company — The
          Creatives Express
        </footer>
      </div>
    </main>
  );
}


