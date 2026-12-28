
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import {
  BriefcaseBusiness,
  Clapperboard,
  Code2,
  Video,
  HeartHandshake,
  Home,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Workflow,
} from "lucide-react";

/* =========================================================
   SERVICE DATA
========================================================= */

const productionServices = [
  {
    slug: "film-media",
    title: "Film & Media",
    icon: Video,
    eyebrow: "CINEMATIC • STORY • PRODUCTION",
    desc:
      "Purpose-driven filmmaking with a cinematic approach. From commercial productions to brand films and original storytelling, we bring creative visions to life.",
    bullets: [
      "Commercial & promotional productions",
      "Cinematic brand films",
      "Short-form & long-form video",
      "Event coverage & post-production",
    ],
    image: "/images/services/film-media.jpg",
    href: "/services/film-media",
  },
  {
    slug: "weddings",
    title: "Weddings",
    icon: HeartHandshake,
    eyebrow: "HIGHLIGHT • CEREMONY • STORY",
    desc:
      "Cinematic wedding films that preserve the emotion, atmosphere, and moments that matter most. Thoughtfully captured and crafted into a timeless story.",
    bullets: [
      "Cinematic wedding highlight films",
      "Full ceremony coverage",
      "Professional vows & speeches audio",
      "Social teasers & digital delivery",
    ],
    image: "/images/services/weddings.jpg",
    href: "/weddings",
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    icon: Home,
    eyebrow: "LISTINGS • PROPERTY • AGENT BRAND",
    desc:
      "Professional visual content designed to showcase properties and strengthen agent brands through intentional photography, cinematic video, and digital media.",
    bullets: [
      "Professional property photography",
      "Cinematic property walkthroughs",
      "Drone footage where permitted",
      "Agent branding & social content",
    ],
    image: "/images/services/real-estate.jpg",
    href: "/services/real-estate",
  },
];

const creativeServices = [
  "Business content management",
  "Professional video & photography",
  "Graphic design & branded content",
  "Social media publishing",
];

const technologyServices = [
  "Website development",
  "Application development",
  "Custom business systems & integrations",
  "Ongoing technical management",
];

type ProductionService = (typeof productionServices)[number];

/* =========================================================
   SHARED COMPONENTS
========================================================= */

function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur">
      {children}
    </span>
  );
}

function Dot() {
  return (
    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[rgba(0,180,255,0.92)] shadow-[0_0_12px_rgba(0,180,255,0.6)]" />
  );
}

function NeonLine() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-[linear-gradient(90deg,rgba(179,106,255,0.95),rgba(0,180,255,0.95),rgba(255,196,92,0.95))] opacity-70 shadow-[0_0_22px_rgba(0,180,255,0.22)]"
    />
  );
}

function SectionTitle({
  kicker,
  title,
  sub,
}: {
  kicker: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2">
        <Dot />

        <p className="text-xs font-semibold tracking-[0.22em] text-white/60">
          {kicker}
        </p>
      </div>

      <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
        {title}
      </h2>

      {sub && (
        <p className="mt-4 leading-relaxed text-white/65">
          {sub}
        </p>
      )}
    </div>
  );
}

/* =========================================================
   ANIMATED BACKGROUND
========================================================= */

function Stars() {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return null;

  const items = [
    { top: "12%", left: "8%", delay: 0.3, dur: 2.4, size: 220 },
    { top: "28%", left: "68%", delay: 0.8, dur: 2.1, size: 260 },
    { top: "52%", left: "22%", delay: 1.2, dur: 2.7, size: 240 },
    { top: "66%", left: "80%", delay: 1.6, dur: 2.2, size: 260 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {items.map((s, i) => (
        <motion.div
          key={i}
          className="absolute opacity-0"
          style={{ top: s.top, left: s.left }}
          initial={{ opacity: 0, x: -40, y: -20 }}
          animate={{
            opacity: [0, 0.7, 0],
            x: [-40, s.size],
            y: [-20, s.size * 0.35],
          }}
          transition={{
            delay: s.delay,
            duration: s.dur,
            repeat: Infinity,
            repeatDelay: 2.2,
            ease: "easeOut",
          }}
        >
          <div className="h-[2px] w-[260px] -rotate-[20deg] rounded-full bg-gradient-to-r from-white/0 via-white/70 to-white/0 blur-[0.3px]" />
        </motion.div>
      ))}
    </div>
  );
}

function PageBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.10),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.08),transparent_42%),radial-gradient(circle_at_40%_80%,rgba(255,255,255,0.06),transparent_45%)]" />

      <div className="absolute -top-52 left-[10%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(179,106,255,0.20),transparent_60%)] blur-3xl" />

      <div className="absolute -top-40 right-[5%] h-[680px] w-[680px] rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.16),transparent_62%)] blur-3xl" />

      <div className="absolute -bottom-52 left-[35%] h-[720px] w-[720px] rounded-full bg-[radial-gradient(circle,rgba(255,196,92,0.12),transparent_62%)] blur-3xl" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_35%,rgba(0,0,0,0.55)_72%,rgba(0,0,0,0.85)_100%)]" />

      <Stars />
    </div>
  );
}

/* =========================================================
   BUSINESS SOLUTIONS — FLAGSHIP SERVICE
========================================================= */

function BusinessSolutionsCard() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 24,
      }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.6 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] backdrop-blur shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_24px_100px_rgba(0,0,0,0.5)]"
    >
      {/* Flagship image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9] md:aspect-[3/1]">
        <Image
          src="/images/services/marketing.jpg"
          alt="Slater Media Company creative and technology services"
          fill
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.035]"
        />

        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-black/35 to-black/15" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />

        {/* Category label */}
        <div className="absolute left-5 right-5 top-5 md:left-8 md:top-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-4 py-2 text-[10px] font-semibold tracking-wider text-white/85 backdrop-blur-md sm:text-xs">
            <Dot />
            CREATIVE • DIGITAL • TECHNOLOGY
          </div>
        </div>

        {/* Flagship title */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-9">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/15 bg-black/40 backdrop-blur-md md:h-16 md:w-16">
              <BriefcaseBusiness className="h-6 w-6 text-white/90 md:h-8 md:w-8" />
            </div>

            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                Business Solutions
              </h2>

              <p className="mt-2 hidden text-sm text-white/65 sm:block md:text-base">
                Your dedicated creative and technology partner.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Flagship content */}
      <div className="relative p-6 sm:p-8 md:p-10">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.09),transparent_65%)] blur-3xl" />

        <div className="relative">
          <p className="max-w-4xl text-base leading-relaxed text-white/70 md:text-lg">
            Professional creative and technology solutions for
            established businesses. From ongoing content management
            to custom digital development, Slater Media Company
            brings your creative and technical needs together under
            one roof.
          </p>

          {/* Creative and technology capabilities */}
          <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-6">
            {/* Creative Services */}
            <div className="group/creative relative overflow-hidden rounded-2xl border border-white/10 bg-black/20 p-6 transition-colors duration-300 hover:border-white/20 md:p-7">
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(179,106,255,0.13),transparent_65%)] opacity-70 blur-2xl transition-opacity group-hover/creative:opacity-100" />

              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5">
                  <Clapperboard className="h-6 w-6 text-[#78CFFF]" />
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight md:text-2xl">
                  Creative Services
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Consistent, professional content that reflects
                  your business, strengthens your brand, and
                  maintains your digital presence.
                </p>

                <ul className="mt-6 grid gap-3">
                  {creativeServices.map((service) => (
                    <li
                      key={service}
                      className="flex items-start gap-3 text-sm text-white/80"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white/45" />

                      <span>{service}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-white/45">
                    <Dot />
                    Ongoing partnerships & individual projects
                  </span>
                </div>
              </div>
            </div>

            {/* Technology Services */}
            <div className="group/technology relative overflow-hidden rounded-2xl border border-white/10 bg-black/20 p-6 transition-colors duration-300 hover:border-white/20 md:p-7">
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.15),transparent_65%)] opacity-70 blur-2xl transition-opacity group-hover/technology:opacity-100" />

              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5">
                  <Code2 className="h-6 w-6 text-[#78CFFF]" />
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight md:text-2xl">
                  Technology Services
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Purpose-built digital experiences and custom
                  systems designed around the way your business
                  operates.
                </p>

                <ul className="mt-6 grid gap-3">
                  {technologyServices.map((service) => (
                    <li
                      key={service}
                      className="flex items-start gap-3 text-sm text-white/80"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white/45" />

                      <span>{service}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-white/45">
                    <Dot />
                    Custom development & ongoing support
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Flagship actions */}
          <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/services/business-solutions"
              className="group/button inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-white/90"
            >
              Explore Business Solutions

              <ArrowRight className="h-4 w-4 transition-transform group-hover/button:translate-x-1" />
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white"
            >
              Start a project
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <NeonLine />
    </motion.article>
  );
}

/* =========================================================
   PRODUCTION SERVICE CARDS
========================================================= */

function ProductionCard({ service }: { service: ProductionService }) {
  const Icon = service.icon;
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      variants={{
        hidden: {
          opacity: reduceMotion ? 1 : 0,
          y: reduceMotion ? 0 : 20,
        },
        visible: {
          opacity: 1,
          y: 0,
        },
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] backdrop-blur shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_20px_70px_rgba(0,0,0,0.38)]"
    >
      {/* Hover glow */}
      <div className="pointer-events-none absolute -inset-24 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(179,106,255,0.15),transparent_60%)] blur-2xl" />

        <div className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.12),transparent_60%)] blur-2xl" />
      </div>

      {/* Service image */}
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden">
        <Image
          src={service.image}
          alt={`${service.title} services`}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 380px"
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.06]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />

        {/* Service label */}
        <div className="absolute left-4 right-4 top-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/45 px-3 py-1.5 text-[9px] font-semibold tracking-wide text-white/80 backdrop-blur-sm sm:text-[10px]">
            <Dot />
            {service.eyebrow}
          </div>
        </div>

        {/* Service title */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/15 bg-black/40 backdrop-blur-sm">
              <Icon className="h-5 w-5 text-white/90" />
            </div>

            <h3 className="text-2xl font-semibold tracking-tight">
              {service.title}
            </h3>
          </div>
        </div>
      </div>

      {/* Card content */}
      <div className="relative flex flex-1 flex-col p-6">
        <p className="text-sm leading-relaxed text-white/65">
          {service.desc}
        </p>

        <ul className="mt-6 grid gap-3">
          {service.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2.5 text-sm text-white/75"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white/45" />

              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Card actions */}
        <div className="mt-auto pt-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <Link
              href={service.href}
              className="group/button inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              Learn more

              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/button:translate-x-0.5" />
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-1 text-xs font-semibold text-white/60 transition hover:text-white"
            >
              Get started
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <NeonLine />
    </motion.article>
  );
}

/* =========================================================
   MAIN SERVICES PAGE
========================================================= */

export default function ServicesPage() {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 18,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.1,
      },
    },
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-neutral-950 text-white">
      <PageBackground />

      <div className="relative">

        {/* =================================================
            HERO
        ================================================= */}

        <section className="relative">
          <div className="mx-auto max-w-6xl px-6 pb-14 pt-28 md:pb-20 md:pt-36">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="mx-auto max-w-4xl text-center"
            >
              {/* Hero pills */}
              <motion.div
                variants={fadeUp}
                className="flex flex-wrap justify-center gap-3"
              >
                <Pill>
                  <Sparkles className="h-4 w-4 text-white/80" />
                  Creative expertise
                </Pill>

                <Pill>
                  <Workflow className="h-4 w-4 text-white/80" />
                  Technical innovation
                </Pill>

                <Pill>
                  <ShieldCheck className="h-4 w-4 text-white/80" />
                  One standard, always
                </Pill>
              </motion.div>

              {/* Hero headline */}
              <motion.h1
                variants={fadeUp}
                className="mt-8 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
              >
                Built to create.

                <span className="mt-2 block bg-gradient-to-r from-white via-white/90 to-white/55 bg-clip-text text-transparent">
                  Engineered to innovate.
                </span>
              </motion.h1>

              {/* Hero description */}
              <motion.p
                variants={fadeUp}
                className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg"
              >
                Slater Media Company brings creative production and
                technology together. From cinematic storytelling
                and professional content to custom digital
                experiences, we turn vision into reality.
              </motion.p>

              {/* Hero buttons */}
              <motion.div
                variants={fadeUp}
                className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"
              >
                <Link
                  href="#business-solutions"
                  className="group/button inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-white/90"
                >
                  <Dot />

                  Explore services

                  <ArrowRight className="h-4 w-4 transition-transform group-hover/button:translate-x-1" />
                </Link>

                <Link
                  href="/#showroom"
                  className="group/button inline-flex items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  View our work

                  <ArrowRight className="h-4 w-4 transition-transform group-hover/button:translate-x-1" />
                </Link>
              </motion.div>

              {/* Hero separator */}
              <motion.div
                variants={fadeUp}
                className="mt-14 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
            </motion.div>
          </div>
        </section>

        {/* =================================================
            BUSINESS SOLUTIONS
        ================================================= */}

        <section
          id="business-solutions"
          className="relative scroll-mt-28"
        >
          <div className="mx-auto max-w-6xl px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="mb-6"
            >
              <div className="flex items-center gap-2">
                <Dot />

                <p className="text-xs font-semibold tracking-[0.22em] text-white/60">
                  BUSINESS SOLUTIONS
                </p>
              </div>
            </motion.div>

            <BusinessSolutionsCard />
          </div>
        </section>

        {/* =================================================
            PRODUCTION SERVICES
        ================================================= */}

        <section
          id="production-services"
          className="relative scroll-mt-28"
        >
          <div className="mx-auto max-w-6xl px-6 pb-16 pt-20 md:pb-20 md:pt-24">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <SectionTitle
                kicker="PRODUCTION SERVICES"
                title="Every story deserves intention."
                sub="Professional production for brands, people, and properties. Built around the story, the experience, and the details that make it yours."
              />
            </motion.div>

            {/* Three-column production layout */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={stagger}
              className="mt-9 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {productionServices.map((service) => (
                <ProductionCard
                  key={service.slug}
                  service={service}
                />
              ))}
            </motion.div>
          </div>
        </section>

        {/* =================================================
            FINAL CALL TO ACTION
        ================================================= */}

        <section className="relative">
          <div className="mx-auto max-w-6xl px-6 pb-20">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="relative overflow-hidden py-16 text-center md:py-20"
            >
              {/* CTA ambient lighting */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[650px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.08),transparent_65%)] blur-3xl" />

              <div className="relative">
                <motion.div
                  variants={fadeUp}
                  className="flex items-center justify-center gap-2"
                >
                  <Dot />

                  <p className="text-xs font-semibold tracking-[0.22em] text-white/50">
                    YOUR VISION. OUR EXPERTISE.
                  </p>
                </motion.div>

                <motion.h2
                  variants={fadeUp}
                  className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl"
                >
                  Let&apos;s build something together.
                </motion.h2>

                <motion.p
                  variants={fadeUp}
                  className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/65"
                >
                  Every project starts with a conversation. Tell us
                  what you envision, and we&apos;ll determine how to
                  bring it to life.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  className="mt-8 flex justify-center"
                >
                  <Link
                    href="/#contact"
                    className="group/button inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-7 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-white/90"
                  >
                    Start a conversation

                    <ArrowRight className="h-4 w-4 transition-transform group-hover/button:translate-x-1" />
                  </Link>
                </motion.div>
              </div>
            </motion.div>

            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          </div>
        </section>

        {/* =================================================
            FOOTER
        ================================================= */}

        <footer className="px-6 pb-10 text-center text-sm text-white/40">
          © {new Date().getFullYear()} Slater Media Company — The
          Creatives Express
        </footer>
      </div>
    </main>
  );
}





