
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Clapperboard,
  Camera,
  Palette,
  CalendarDays,
  Globe,
  Smartphone,
  Database,
  Settings,
  CheckCircle2,
  BriefcaseBusiness,
  Layers,
  MessageSquare,
  ClipboardList,
  Workflow,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

/* =========================================================
   SERVICE DATA
========================================================= */

const creativeServices = [
  {
    icon: Clapperboard,
    title: "Video Production",
    description:
      "Professional visual storytelling designed around your business, products, people, and services.",
    features: [
      "Promotional videos",
      "Short-form content",
      "Corporate interviews",
      "Product & service showcases",
    ],
  },
  {
    icon: Camera,
    title: "Photography",
    description:
      "Intentional imagery that accurately represents the quality and identity of your business.",
    features: [
      "Product photography",
      "Professional headshots",
      "Business & lifestyle imagery",
      "Event photography",
    ],
  },
  {
    icon: Palette,
    title: "Creative Design",
    description:
      "Consistent branded assets that bring your business's visual identity together across digital platforms.",
    features: [
      "Promotional graphics",
      "Event & announcement designs",
      "Digital marketing assets",
      "Branded visual content",
    ],
  },
  {
    icon: CalendarDays,
    title: "Content Management",
    description:
      "A structured approach to maintaining an active, professional, and consistent digital presence.",
    features: [
      "Content calendars",
      "Caption development",
      "Social media scheduling",
      "Content publishing",
    ],
  },
];

const technologyServices = [
  {
    icon: Globe,
    title: "Website Development",
    description:
      "Custom websites built around your brand, your customers, and the needs of your business.",
    features: [
      "Custom website design",
      "Responsive development",
      "Content management systems",
      "E-commerce & integrations",
    ],
  },
  {
    icon: Smartphone,
    title: "Application Development",
    description:
      "Purpose-built applications that connect your business with its customers and employees.",
    features: [
      "iOS & Android applications",
      "Customer-facing platforms",
      "Internal business applications",
      "Authentication & subscriptions",
    ],
  },
  {
    icon: Database,
    title: "Business Systems",
    description:
      "Custom digital tools designed to organize operations and simplify the way your business works.",
    features: [
      "Administrative dashboards",
      "Inventory & data management",
      "Employee management tools",
      "Workflow automation",
    ],
  },
  {
    icon: Settings,
    title: "Technology Management",
    description:
      "Ongoing support and maintenance to help keep your digital infrastructure current and reliable.",
    features: [
      "Website & application updates",
      "Content maintenance",
      "Technical troubleshooting",
      "System improvements",
    ],
  },
];

const partnershipModels = [
  {
    icon: CalendarDays,
    title: "Ongoing Creative Partnerships",
    description:
      "A recurring partnership built around your business's ongoing creative and content needs.",
    features: [
      "Scheduled content production",
      "Graphic design & creative support",
      "Content planning & publishing",
      "Website content updates",
      "Monthly performance summaries",
    ],
    featured: true,
    label: "Monthly retainer",
  },
  {
    icon: Layers,
    title: "Custom Projects",
    description:
      "Individual creative productions and technology projects with clearly defined objectives and deliverables.",
    features: [
      "Website development",
      "Application development",
      "Custom business systems",
      "Commercial video production",
      "Project-based creative services",
    ],
    featured: false,
    label: "Project-based",
  },
  {
    icon: ShieldCheck,
    title: "Ongoing Technical Support",
    description:
      "Continued maintenance and support for your website, applications, and business systems.",
    features: [
      "Website & app maintenance",
      "Technical updates",
      "System monitoring as agreed",
      "Troubleshooting",
      "Scoped enhancements",
    ],
    featured: false,
    label: "Support agreement",
  },
];

const process = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Discovery",
    description:
      "We learn about your business, your current digital presence, and what you need from a creative and technology partner.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Planning",
    description:
      "We establish a clear scope, production schedule, deliverables, and a partnership structure tailored to your needs.",
  },
  {
    number: "03",
    icon: Workflow,
    title: "Execution",
    description:
      "We create, develop, and deliver the agreed work with a focus on quality, consistency, and communication.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Continued Support",
    description:
      "We review completed work, monitor relevant performance metrics, and identify opportunities for future improvements.",
  },
];

/* =========================================================
   SHARED COMPONENTS
========================================================= */

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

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
   BACKGROUND
========================================================= */

function PageBackground() {
  const reduceMotion = useReducedMotion();

  const stars = [
    { top: "8%", left: "12%", delay: 0.3 },
    { top: "24%", left: "68%", delay: 0.9 },
    { top: "48%", left: "20%", delay: 1.4 },
    { top: "74%", left: "75%", delay: 2.0 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(255,255,255,0.07),transparent_35%)]" />

      <div className="absolute -left-64 -top-40 h-[750px] w-[750px] rounded-full bg-[radial-gradient(circle,rgba(179,106,255,0.18),transparent_65%)] blur-3xl" />

      <div className="absolute -right-64 top-20 h-[850px] w-[850px] rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.15),transparent_65%)] blur-3xl" />

      <div className="absolute -left-72 top-[40%] h-[800px] w-[800px] rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.08),transparent_65%)] blur-3xl" />

      <div className="absolute -right-72 top-[65%] h-[750px] w-[750px] rounded-full bg-[radial-gradient(circle,rgba(179,106,255,0.10),transparent_65%)] blur-3xl" />

      <div className="absolute -bottom-72 left-1/3 h-[800px] w-[800px] rounded-full bg-[radial-gradient(circle,rgba(255,196,92,0.08),transparent_65%)] blur-3xl" />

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
   CAPABILITY CARD
========================================================= */

type Capability = (typeof creativeServices)[number];

function CapabilityCard({
  service,
  color = "blue",
}: {
  service: Capability;
  color?: "blue" | "purple";
}) {
  const Icon = service.icon;

  const accent =
    color === "purple"
      ? "text-[#C7A5FF]"
      : "text-[#78CFFF]";

  return (
    <motion.article
      variants={fadeUp}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur transition-colors duration-300 hover:border-white/20 md:p-7"
    >
      <div
        className={`pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
          color === "purple"
            ? "bg-[#9860E5]/10"
            : "bg-[#00B4FF]/10"
        }`}
      />

      <div className="relative">
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5">
          <Icon className={`h-6 w-6 ${accent}`} />
        </div>

        <h3 className="mt-5 text-xl font-semibold tracking-tight">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-white/60">
          {service.description}
        </p>
      </div>

      <ul className="relative mt-auto grid gap-3 pt-7">
        {service.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2.5 text-sm text-white/75"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />

            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

/* =========================================================
   BUSINESS SOLUTIONS PAGE
========================================================= */

export default function BusinessSolutionsPage() {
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
          >
            <motion.div variants={fadeUp}>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                All services
              </Link>
            </motion.div>

            <div className="mx-auto mt-12 max-w-4xl text-center md:mt-16">
              <motion.div
                variants={fadeUp}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold tracking-wider text-white/75"
              >
                <Dot />
                SMC BUSINESS SOLUTIONS
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="mt-7 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-7xl"
              >
                Your business.
                <span className="mt-2 block bg-gradient-to-r from-white via-white/90 to-white/50 bg-clip-text text-transparent">
                  Our creative and technical expertise.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg"
              >
                Professional creative services, digital development,
                and ongoing support for established businesses.
                Everything you need to create, maintain, and
                strengthen your digital presence — under one company.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"
              >
                <Link
                  href="/#contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-7 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-white/90"
                >
                  Start a conversation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="#capabilities"
                  className="inline-flex items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold transition hover:bg-white/10"
                >
                  Explore capabilities
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Panoramic image */}

          <Reveal className="mt-14 md:mt-20">
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 shadow-[0_24px_100px_rgba(0,0,0,0.6)] sm:aspect-[21/9] md:aspect-[3/1]">
              <Image
                src="/images/services/marketing.jpg"
                alt="Slater Media Company business solutions"
                fill
                sizes="(max-width: 1152px) 100vw, 1152px"
                className="object-cover"
                priority
              />

              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-9">
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium tracking-wider text-white/70 md:text-sm">
                  <span>CREATIVE</span>
                  <span>DEVELOPMENT</span>
                  <span>MANAGEMENT</span>
                </div>
              </div>

              <NeonLine />
            </div>
          </Reveal>
        </section>

        {/* ================================================
            CORE POSITIONING
        ================================================ */}

        <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <SectionTitle
                kicker="YOUR CREATIVE PARTNER"
                title="Focus on your business. We'll handle the creative."
                description="Your business deserves a digital presence that reflects the quality of the work you do. SMC brings production, design, and technology together through a single creative partnership."
              />

              <div className="grid gap-3">
                {[
                  {
                    icon: BriefcaseBusiness,
                    title: "One dedicated partnership",
                    description:
                      "Creative and technical capabilities under one provider.",
                  },
                  {
                    icon: CalendarDays,
                    title: "Consistent execution",
                    description:
                      "Agreed deliverables, planned production, and structured support.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Quality & accountability",
                    description:
                      "Clear expectations, transparent communication, and professional work.",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-5"
                    >
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5">
                        <Icon className="h-5 w-5 text-[#78CFFF]" />
                      </div>

                      <div>
                        <h3 className="font-semibold">
                          {item.title}
                        </h3>

                        <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ================================================
            BUSINESS CONTENT MANAGEMENT
        ================================================ */}

        <section
          id="content-management"
          className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-20 md:pb-28"
        >
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-7 backdrop-blur md:p-12">
              <div className="pointer-events-none absolute -right-40 -top-48 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.12),transparent_65%)] blur-3xl" />

              <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#00B4FF]/20 bg-[#00B4FF]/5 px-3 py-1.5 text-xs font-medium text-[#78CFFF]">
                    <Dot />
                    ONGOING CREATIVE PARTNERSHIPS
                  </div>

                  <h2 className="mt-6 text-3xl font-semibold tracking-tight md:text-5xl">
                    Business Content
                    <span className="block text-white/75">
                      Management.
                    </span>
                  </h2>

                  <p className="mt-5 max-w-xl leading-relaxed text-white/65">
                    A dedicated monthly creative partnership for
                    businesses that need consistent content,
                    professional branding, and an actively managed
                    digital presence.
                  </p>

                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/55">
                    We work with you to establish a content plan
                    and agreed deliverables that fit your business.
                    Our focus is reliable execution, professional
                    creative work, and consistency across your
                    digital platforms.
                  </p>

                  <Link
                    href="/#contact"
                    className="mt-7 inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-white/90"
                  >
                    Discuss a monthly partnership
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-6">
                    <h3 className="font-semibold">
                      Your partnership can include
                    </h3>

                    <ul className="mt-6 grid gap-4">
                      {[
                        "Scheduled content production",
                        "Professional video & photography",
                        "Graphic design & promotional assets",
                        "Content calendars & publishing",
                        "Website content management",
                        "Monthly content performance reporting",
                        "Ongoing creative communication",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-white/75"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#78CFFF]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/50">
                      Each partnership is scoped around your
                      business's needs, production requirements,
                      and agreed monthly deliverables.
                    </div>
                  </div>
                </div>
              </div>

              <NeonLine />
            </div>
          </Reveal>
        </section>

        {/* ================================================
            CREATIVE SERVICES
        ================================================ */}

        <section
          id="capabilities"
          className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-20 md:pb-28"
        >
          <Reveal>
            <SectionTitle
              kicker="CREATIVE SERVICES"
              title="Content with purpose."
              description="Professional production and creative management that help maintain a consistent identity across your business's digital presence."
            />
          </Reveal>

          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={stagger}
            className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {creativeServices.map((service) => (
              <CapabilityCard
                key={service.title}
                service={service}
                color="purple"
              />
            ))}
          </motion.div>
        </section>

        {/* ================================================
            TECHNOLOGY SERVICES
        ================================================ */}

        <section
          id="technology"
          className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-20 md:pb-28"
        >
          <div className="mb-16 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          <Reveal>
            <SectionTitle
              kicker="TECHNOLOGY SERVICES"
              title="Built around your business."
              description="From customer-facing websites to internal applications and business systems, we develop tailored digital solutions that support the way your business operates."
            />
          </Reveal>

          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={stagger}
            className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {technologyServices.map((service) => (
              <CapabilityCard
                key={service.title}
                service={service}
                color="blue"
              />
            ))}
          </motion.div>
        </section>

        {/* ================================================
            PARTNERSHIP MODELS
        ================================================ */}

        <section
          id="partnerships"
          className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-20 md:pb-28"
        >
          <Reveal>
            <SectionTitle
              kicker="WORK WITH SMC"
              title="More than one way to partner."
              description="Whether you need a dedicated ongoing creative partner or a solution for a specific project, we establish a service structure that aligns with your needs."
            />
          </Reveal>

          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={stagger}
            className="mt-10 grid items-stretch gap-5 lg:grid-cols-3"
          >
            {partnershipModels.map((model) => {
              const Icon = model.icon;

              return (
                <motion.article
                  key={model.title}
                  variants={fadeUp}
                  className={`relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 backdrop-blur ${
                    model.featured
                      ? "border-[#00B4FF]/30 bg-[#00B4FF]/[0.045] shadow-[0_0_50px_rgba(0,180,255,0.06)]"
                      : "border-white/10 bg-white/[0.035]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/5">
                      <Icon className="h-6 w-6 text-[#78CFFF]" />
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/65">
                      {model.label}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                    {model.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {model.description}
                  </p>

                  <ul className="mt-7 grid gap-3 border-t border-white/10 pt-6">
                    {model.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-white/75"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white/45" />

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8">
                    <Link
                      href="/#contact"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
                        model.featured
                          ? "bg-white text-neutral-950 hover:bg-white/90"
                          : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                      }`}
                    >
                      Request a consultation
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  {model.featured && <NeonLine />}
                </motion.article>
              );
            })}
          </motion.div>
        </section>

        {/* ================================================
            OUR PROCESS
        ================================================ */}

        <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          <div className="mb-16 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          <Reveal>
            <SectionTitle
              kicker="OUR PROCESS"
              title="Clarity at every step."
              description="From the first conversation to ongoing delivery, we establish a structured process with clear expectations and communication."
            />
          </Reveal>

          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {process.map((step) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  variants={fadeUp}
                  className="relative border-t border-white/15 pt-6"
                >
                  <div className="absolute -top-[3px] left-0 h-1.5 w-1.5 rounded-full bg-[#00B4FF] shadow-[0_0_15px_rgba(0,180,255,0.6)]" />

                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-[#78CFFF]" />

                    <span className="text-sm font-medium text-white/30">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* ================================================
            OUR COMMITMENT
        ================================================ */}

        <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-8 text-center md:p-14">
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.08),transparent_65%)] blur-3xl" />

              <div className="relative mx-auto max-w-3xl">
                <ShieldCheck className="mx-auto h-9 w-9 text-[#78CFFF]" />

                <h2 className="mt-6 text-3xl font-semibold tracking-tight md:text-4xl">
                  Professional work. Defined expectations.
                </h2>

                <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/65">
                  Our commitment is to deliver quality creative work,
                  reliable service, and thoughtfully developed
                  digital solutions. Every partnership is built on
                  clear deliverables, open communication, and
                  accountability.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  {[
                    "Defined deliverables",
                    "Consistent quality",
                    "Transparent reporting",
                    "Direct communication",
                  ].map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs text-white/70"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#78CFFF]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ================================================
            FINAL CTA
        ================================================ */}

        <section className="mx-auto max-w-6xl px-6 pb-24">
          <div className="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          <Reveal className="py-16 text-center md:py-24">
            <div className="flex items-center justify-center gap-2">
              <Dot />

              <p className="text-xs font-semibold tracking-[0.22em] text-white/50">
                LET'S WORK TOGETHER
              </p>
            </div>

            <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
              Your next creative and technology partner.
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-relaxed text-white/65">
              Tell us about your business and what you need.
              We'll work together to establish a solution that
              fits your objectives, your operations, and your
              creative vision.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/#contact"
                className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-7 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-white/90"
              >
                Schedule a consultation

                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/#showroom"
                className="inline-flex items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold transition hover:bg-white/10"
              >
                View our work
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        </section>

        <footer className="px-6 pb-10 text-center text-sm text-white/40">
          © {new Date().getFullYear()} Slater Media Company — The
          Creatives Express
        </footer>
      </div>
    </main>
  );
}
