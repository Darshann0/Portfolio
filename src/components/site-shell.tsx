"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { HeroScene } from "@/components/hero-scene";
import { education, experience, projects, skills } from "@/lib/content";

/* Soft rounded minimal SVG icons */
function IconArrowUpRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

function IconDownload({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 4v11" />
      <path d="m7.5 10.5 4.5 4.5 4.5-4.5" />
      <path d="M5 19h14" />
    </svg>
  );
}

function IconMapPin({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 21s6-5.4 6-11a6 6 0 1 0-12 0c0 5.6 6 11 6 11Z" />
      <circle cx="12" cy="10" r="2.25" />
    </svg>
  );
}

function IconLayers({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </svg>
  );
}

function IconShieldCheck({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 3 5 6v5c0 5 3.2 8.7 7 10 3.8-1.3 7-5 7-10V6l-7-3Z" />
      <path d="m9.5 12 1.8 1.8 3.7-3.8" />
    </svg>
  );
}

function IconCpu({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="6" y="6" width="12" height="12" rx="3" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
    </svg>
  );
}

function IconGlobe({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8" />
      <path d="M12 3a13 13 0 0 0 0 18 13 13 0 0 0 0-18Z" />
    </svg>
  );
}

function IconCode({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m8 8-4 4 4 4" />
      <path d="m16 8 4 4-4 4" />
      <path d="m13.5 5-3 14" />
    </svg>
  );
}

function IconGrid({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.75" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.75" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.75" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.75" />
    </svg>
  );
}

function IconBriefcase({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="7" width="18" height="13" rx="3" />
      <path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7" />
      <path d="M3 12.5h18" />
    </svg>
  );
}

function IconBook({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
      <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
    </svg>
  );
}

function IconMail({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4.5 7.5 7.5 5.5 7.5-5.5" />
    </svg>
  );
}

function IconPhone({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z" />
    </svg>
  );
}

function IconCopy({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5" />
    </svg>
  );
}

function IconCheck({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

function IconChevronDown({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/* Zero-rerender cursor-tracking amber spotlight card */
function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        el.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }}
      className={`group/spot relative overflow-hidden rounded-2xl border border-[#fff5e6]/[0.08] bg-white/[0.02] transition-colors duration-300 hover:border-accent/35 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgba(232,162,70,0.11), transparent 72%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Capabilities" },
  { id: "education", label: "Education" },
];

const capabilityItems = [
  { ...skills[0], category: "data" as const, Icon: IconLayers },
  { ...skills[1], category: "data" as const, Icon: IconShieldCheck },
  { ...skills[5], category: "data" as const, Icon: IconGrid },
  { ...skills[2], category: "ops" as const, Icon: IconCpu },
  { ...skills[3], category: "ops" as const, Icon: IconGlobe },
  { ...skills[4], category: "ops" as const, Icon: IconCode },
];

const experienceHighlights: Record<string, string[]> = {
  "CloudFactory Worker": [
    "Structure and annotate multi-format datasets for production ML pipelines",
    "Audit data batches for edge cases, schema anomalies, and formatting drift",
    "Maintain strict QA accuracy benchmarks under tight delivery timelines",
  ],
  "Tech Supervisor": [
    "Administered remote Zyxel VPN access and daily office network stability",
    "Managed attendance software, hardware troubleshooting, and IT tickets",
    "Provisioned and supported company smartphones and staff workstations",
  ],
};

function useNepalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat("en-US", {
            timeZone: "Asia/Kathmandu",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }).format(new Date()),
        );
      } catch {
        setTime("");
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const revealProps = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
};

export function SiteShell() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const [activeSection, setActiveSection] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  const [expandedRole, setExpandedRole] = useState<string>(experience[0]?.role ?? "");
  const [projectTab, setProjectTab] = useState<"overview" | "architecture" | "outcome">("overview");
  const [skillFilter, setSkillFilter] = useState<"all" | "data" | "ops">("all");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const nepalTime = useNepalTime();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["about", "experience", "projects", "skills", "education", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.4, 0.7] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const copyText = (key: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
  };

  const filteredSkills =
    skillFilter === "all"
      ? capabilityItems
      : capabilityItems.filter((item) => item.category === skillFilter);

  return (
    <main ref={containerRef} className="relative overflow-x-hidden bg-[#050507] text-[#f5f2eb]">
      {/* Scroll progress horizon hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[1.5px] origin-left bg-gradient-to-r from-[#b45309] via-[#e8a246] to-[#f5d399]"
      />

      {/* Subtle obsidian warm atmospheric backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_18%_12%,_rgba(232,162,70,0.065),_transparent_36%),radial-gradient(circle_at_82%_24%,_rgba(180,83,9,0.06),_transparent_34%),linear-gradient(180deg,_#050507_0%,_#08070a_100%)]" />

      {/* Sticky minimal header with active-section indicator */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-[#fff5e6]/[0.07] bg-[#050507]/75 py-3.5 backdrop-blur-xl"
            : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#"
            aria-label="Sudarshan Timalsina"
            className="inline-flex items-center gap-2 font-serif text-xl tracking-[0.12em] text-[#f5f2eb]"
          >
            <span className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_#e8a246]" />
            ST
          </a>

          <nav className="font-ui hidden items-center gap-7 text-[13px] font-normal tracking-[0.02em] text-[#a19b90] md:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative py-1 transition ${
                    isActive ? "text-[#f5f2eb]" : "hover:text-[#f5f2eb]"
                  }`}
                >
                  {link.label}
                  {isActive && scrolled && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute inset-x-0 -bottom-0.5 mx-auto h-[1.5px] w-4 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
            <a
              href="#contact"
              className={`rounded-full border px-4 py-1.5 font-medium transition ${
                activeSection === "contact"
                  ? "border-accent/60 bg-accent-glass text-accent-soft"
                  : "border-[#fff5e6]/14 bg-white/[0.03] text-[#f5f2eb] hover:border-accent/50 hover:text-accent-soft"
              }`}
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Full-bleed seamless Black Hole hero */}
      <section className="relative -mt-16 flex min-h-[88vh] w-full items-center overflow-hidden pt-12">
        <HeroScene />

        <div className="pointer-events-none relative z-10 mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="max-w-xl space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#fff5e6]/10 bg-[#0a090c]/60 px-3.5 py-1.5 font-ui text-[11px] uppercase tracking-[0.16em] text-[#a19b90] backdrop-blur-md">
              <IconMapPin className="size-3.5 text-accent" />
              <span>Chapagaun, Lalitpur · Nepal</span>
              {nepalTime && (
                <span className="border-l border-[#fff5e6]/15 pl-2 text-accent-soft">{nepalTime}</span>
              )}
            </div>

            <div className="space-y-4">
              <h1 className="font-serif text-6xl font-normal leading-[0.94] tracking-[-0.015em] text-[#f5f2eb] sm:text-7xl lg:text-[5.5rem]">
                Sudarshan{" "}
                <span className="italic text-accent-soft">Timalsina</span>
              </h1>
              <p className="max-w-md text-lg leading-relaxed text-[#b3ada2] sm:text-[1.2rem]">
                Accurate AI data operations, methodical quality assurance, and dependable IT infrastructure.
              </p>
            </div>

            <div className="font-ui pointer-events-auto flex flex-wrap items-center gap-3 text-[13px] tracking-[0.01em]">
              <a
                href="/resume.pdf"
                download="Sudarshan_Timalsina_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[#f5f2eb] px-5 py-2.5 font-medium text-[#050507] transition hover:bg-accent-soft"
              >
                Download Resume
                <IconDownload className="size-3.5" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-[#fff5e6]/14 bg-white/[0.03] px-5 py-2.5 font-normal text-[#e7e2d8] backdrop-blur-sm transition hover:border-accent/45 hover:text-accent-soft"
              >
                Selected Work
              </a>
            </div>

            <div className="flex flex-wrap items-start gap-9 pt-1 sm:gap-12">
              <div>
                <div className="font-serif text-3xl font-medium leading-none text-[#f5f2eb] sm:text-[2.1rem]">3+</div>
                <div className="mt-1.5 font-ui text-[11.5px] text-[#8b857a]">years experience</div>
              </div>
              <div>
                <div className="font-serif text-3xl font-medium leading-none text-[#f5f2eb] sm:text-[2.1rem]">{projects.length}</div>
                <div className="mt-1.5 font-ui text-[11.5px] text-[#8b857a]">featured project</div>
              </div>
              <div>
                <div className="font-serif text-3xl font-medium leading-none text-[#f5f2eb] sm:text-[2.1rem]">{skills.length}+</div>
                <div className="mt-1.5 font-ui text-[11.5px] text-[#8b857a]">core capabilities</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main editorial narrative flow */}
      <div className="mx-auto flex max-w-6xl flex-col gap-28 px-5 pb-28 sm:px-8">
        {/* 01 / Overview */}
        <motion.section
          id="about"
          {...revealProps}
          className="grid gap-10 border-t border-[#fff5e6]/[0.08] pt-20 lg:grid-cols-[0.3fr_0.7fr]"
        >
          <div className="space-y-2 lg:sticky lg:top-24 lg:self-start">
            <p className="font-ui text-[11px] font-medium uppercase tracking-[0.22em] text-accent">01 / Overview</p>
            <p className="text-sm italic text-[#716b62]">Profile &amp; Focus</p>
          </div>

          <div className="space-y-10">
            <h2 className="font-serif text-4xl font-normal leading-[1.12] tracking-[-0.01em] text-[#f5f2eb] sm:text-5xl">
              Reliable data, thoughtful QA, and <span className="italic text-accent-soft">steady</span> technical operations.
            </h2>

            <p className="max-w-2xl text-[1.12rem] leading-[1.85] text-[#b3ada2]">
              Detail-oriented IT and data operations professional with hands-on experience across technical support supervision, network administration, and AI data quality assurance. Previously managed remote Zyxel VPN infrastructure and attendance systems at Outsource Array; currently structuring ML datasets and auditing data quality at CloudFactory.
            </p>

            <div className="grid gap-3.5 sm:grid-cols-3">
              {[
                { label: "Current Focus", value: "AI Data & QA", sub: "CloudFactory" },
                { label: "Infrastructure", value: "Zyxel VPN & IT", sub: "Outsource Array" },
                { label: "Academic", value: "BSc CSIT", sub: "Tribhuvan University" },
              ].map((item) => (
                <SpotlightCard key={item.label} className="p-5">
                  <div className="font-ui text-[10.5px] uppercase tracking-[0.16em] text-[#716b62]">{item.label}</div>
                  <div className="mt-2 font-serif text-2xl text-accent-soft">{item.value}</div>
                  <div className="mt-1 text-xs text-[#8b857a]">{item.sub}</div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 02 / Experience (Interactive expandable timeline) */}
        <motion.section
          id="experience"
          {...revealProps}
          className="grid gap-10 border-t border-[#fff5e6]/[0.08] pt-20 lg:grid-cols-[0.3fr_0.7fr]"
        >
          <div className="space-y-2 lg:sticky lg:top-24 lg:self-start">
            <p className="font-ui text-[11px] font-medium uppercase tracking-[0.22em] text-accent">02 / Experience</p>
            <p className="text-sm italic text-[#716b62]">Career Timeline</p>
          </div>

          <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-serif text-4xl font-normal leading-[1.12] sm:text-5xl">
                Where I’ve <span className="italic text-accent-soft">worked</span>.
              </h2>
              <span className="font-ui text-xs text-[#716b62]">Click a role for highlights</span>
            </div>

            <div className="space-y-4">
              {experience.map((item) => {
                const isOpen = expandedRole === item.role;
                const bullets = experienceHighlights[item.role] ?? [];
                return (
                  <SpotlightCard key={item.role} className={isOpen ? "border-accent/35" : ""}>
                    <button
                      type="button"
                      onClick={() => setExpandedRole(isOpen ? "" : item.role)}
                      className="flex w-full cursor-pointer flex-col gap-4 p-6 text-left sm:p-7"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-2">
                          <div className="inline-flex items-center gap-2.5 text-accent-soft">
                            <span className="flex size-8 items-center justify-center rounded-xl border border-[#fff5e6]/10 bg-white/[0.03]">
                              <IconBriefcase className="size-4" />
                            </span>
                            <span className="font-ui text-xs font-medium uppercase tracking-[0.14em]">
                              {item.company}
                            </span>
                            <span className="font-ui text-xs text-[#716b62]">· {item.period}</span>
                          </div>
                          <h3 className="font-serif text-2xl font-normal text-[#f5f2eb] sm:text-[1.8rem]">
                            {item.role}
                          </h3>
                        </div>

                        <span
                          className={`mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-[#fff5e6]/10 text-[#a19b90] transition-transform duration-300 ${
                            isOpen ? "rotate-180 border-accent/40 text-accent-soft" : ""
                          }`}
                        >
                          <IconChevronDown className="size-4" />
                        </span>
                      </div>

                      <p className="text-[1.02rem] leading-[1.8] text-[#a19b90]">{item.summary}</p>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && bullets.length > 0 && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <ul className="space-y-2.5 border-t border-[#fff5e6]/[0.08] px-6 py-5 sm:px-7">
                            {bullets.map((point) => (
                              <li key={point} className="flex items-start gap-3 text-sm leading-6 text-[#d6d0c4]">
                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* 03 / Selected Work (Interactive tabbed case study) */}
        <motion.section
          id="projects"
          {...revealProps}
          className="grid gap-10 border-t border-[#fff5e6]/[0.08] pt-20 lg:grid-cols-[0.3fr_0.7fr]"
        >
          <div className="space-y-2 lg:sticky lg:top-24 lg:self-start">
            <p className="font-ui text-[11px] font-medium uppercase tracking-[0.22em] text-accent">03 / Selected Work</p>
            <p className="text-sm italic text-[#716b62]">Applied Engineering</p>
          </div>

          <div className="space-y-8">
            <h2 className="font-serif text-4xl font-normal leading-[1.12] sm:text-5xl">
              Featured <span className="italic text-accent-soft">project</span>.
            </h2>

            {projects.map((project) => (
              <SpotlightCard key={project.slug}>
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#fff5e6]/[0.08] bg-[radial-gradient(circle_at_22%_30%,_rgba(232,162,70,0.14),_transparent_56%),#08070a] px-7 py-8 sm:px-8">
                  <div className="space-y-2">
                    <span className="font-ui text-[11px] uppercase tracking-[0.18em] text-accent-soft">
                      Computer Vision · Full Stack
                    </span>
                    <h3 className="font-serif text-4xl font-normal text-[#f5f2eb]">{project.title}</h3>
                  </div>
                  <a
                    href={project.links.source}
                    target="_blank"
                    rel="noreferrer"
                    className="font-ui inline-flex items-center gap-1.5 rounded-full border border-[#fff5e6]/14 bg-[#050507]/70 px-4 py-2 text-xs text-accent-soft transition hover:border-accent hover:text-[#f5f2eb]"
                  >
                    Source on GitHub
                    <IconArrowUpRight className="size-3.5" />
                  </a>
                </div>

                <div className="space-y-6 p-7 sm:p-8">
                  {/* Interactive case study tabs */}
                  <div className="font-ui inline-flex rounded-full border border-[#fff5e6]/10 bg-[#050507]/70 p-1 text-xs">
                    {(
                      [
                        { id: "overview", label: "Overview" },
                        { id: "architecture", label: "Approach" },
                        { id: "outcome", label: "Outcome" },
                      ] as const
                    ).map((tab) => {
                      const active = projectTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setProjectTab(tab.id)}
                          className={`relative cursor-pointer rounded-full px-3.5 py-1.5 transition ${
                            active ? "text-[#050507]" : "text-[#a19b90] hover:text-[#f5f2eb]"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="project-tab-pill"
                              className="absolute inset-0 rounded-full bg-accent-soft"
                              transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            />
                          )}
                          <span className="relative z-10 font-medium">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="min-h-[104px]">
                    <AnimatePresence mode="wait">
                      {projectTab === "overview" && (
                        <motion.div
                          key="overview"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-3"
                        >
                          <p className="text-[1.1rem] leading-[1.8] text-[#d6d0c4]">{project.summary}</p>
                          <p className="text-sm leading-7 text-[#8b857a]">{project.caseStudy.problem}</p>
                        </motion.div>
                      )}
                      {projectTab === "architecture" && (
                        <motion.div
                          key="architecture"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-3"
                        >
                          <p className="text-[1.08rem] leading-[1.8] text-[#d6d0c4]">{project.caseStudy.approach}</p>
                          <div className="font-ui flex flex-wrap items-center gap-2 text-xs text-accent-soft">
                            <span>Photo Upload</span>
                            <span className="text-[#716b62]">→</span>
                            <span>YOLO Detection</span>
                            <span className="text-[#716b62]">→</span>
                            <span>Django Matching API</span>
                            <span className="text-[#716b62]">→</span>
                            <span>React Pantry &amp; Recipes</span>
                          </div>
                        </motion.div>
                      )}
                      {projectTab === "outcome" && (
                        <motion.div
                          key="outcome"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-2"
                        >
                          <p className="text-[1.08rem] leading-[1.8] text-[#d6d0c4]">{project.caseStudy.result}</p>
                          <p className="font-ui text-xs text-accent-soft">{project.outcome}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="flex flex-wrap gap-2 border-t border-[#fff5e6]/[0.08] pt-5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="font-ui rounded-lg border border-[#fff5e6]/10 bg-white/[0.025] px-2.5 py-1 text-xs text-[#c9c3b8]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </motion.section>

        {/* 04 / Capabilities (Interactive filter + spotlight cards) */}
        <motion.section
          id="skills"
          {...revealProps}
          className="grid gap-10 border-t border-[#fff5e6]/[0.08] pt-20 lg:grid-cols-[0.3fr_0.7fr]"
        >
          <div className="space-y-2 lg:sticky lg:top-24 lg:self-start">
            <p className="font-ui text-[11px] font-medium uppercase tracking-[0.22em] text-accent">04 / Capabilities</p>
            <p className="text-sm italic text-[#716b62]">Tools &amp; Craft</p>
          </div>

          <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-serif text-4xl font-normal leading-[1.12] sm:text-5xl">
                Data precision &amp; <span className="italic text-accent-soft">systems</span> reliability.
              </h2>

              <div className="font-ui inline-flex rounded-full border border-[#fff5e6]/10 bg-white/[0.02] p-1 text-xs">
                {(
                  [
                    { id: "all", label: "All" },
                    { id: "data", label: "AI Data & QA" },
                    { id: "ops", label: "IT & Code" },
                  ] as const
                ).map((tab) => {
                  const active = skillFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSkillFilter(tab.id)}
                      className={`relative cursor-pointer rounded-full px-3.5 py-1.5 transition ${
                        active ? "text-[#050507]" : "text-[#a19b90] hover:text-[#f5f2eb]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="skill-filter-pill"
                          className="absolute inset-0 rounded-full bg-accent-soft"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10 font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div layout className="grid gap-3.5 sm:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filteredSkills.map(({ name, level, note, Icon }) => (
                  <motion.div
                    layout
                    key={name}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                  >
                    <SpotlightCard className="h-full p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="flex size-9 items-center justify-center rounded-xl border border-[#fff5e6]/10 bg-white/[0.03] text-accent-soft transition group-hover/spot:border-accent/40 group-hover/spot:bg-accent-glass">
                            <Icon className="size-4" />
                          </span>
                          <span className="font-serif text-xl text-[#f5f2eb]">{name}</span>
                        </div>
                        <span className="font-ui text-[11px] text-[#716b62]">{level}</span>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-[#a19b90]">{note}</p>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.section>

        {/* 05 / Education */}
        <motion.section
          id="education"
          {...revealProps}
          className="grid gap-10 border-t border-[#fff5e6]/[0.08] pt-20 lg:grid-cols-[0.3fr_0.7fr]"
        >
          <div className="space-y-2 lg:sticky lg:top-24 lg:self-start">
            <p className="font-ui text-[11px] font-medium uppercase tracking-[0.22em] text-accent">05 / Education</p>
            <p className="text-sm italic text-[#716b62]">Academic Record</p>
          </div>

          <div className="space-y-8">
            <h2 className="font-serif text-4xl font-normal leading-[1.12] sm:text-5xl">
              Academic <span className="italic text-accent-soft">foundation</span>.
            </h2>

            <div className="space-y-3">
              {education.map((item) => (
                <SpotlightCard key={item.qualification} className="p-5 sm:p-6">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl border border-[#fff5e6]/10 bg-white/[0.03] text-accent-soft">
                        <IconBook className="size-4" />
                      </span>
                      <div>
                        <h3 className="font-serif text-xl text-[#f5f2eb] sm:text-[1.35rem]">{item.qualification}</h3>
                        <p className="mt-0.5 text-sm text-[#a19b90]">{item.institution}</p>
                      </div>
                    </div>
                    <div className="font-ui flex items-center gap-3 pl-12 text-xs sm:flex-col sm:items-end sm:gap-1 sm:pl-0">
                      <span className="text-[#716b62]">{item.period}</span>
                      <span className="text-accent-soft">{item.detail}</span>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 06 / Contact (1-click copy + live status) */}
        <motion.section
          id="contact"
          {...revealProps}
          className="border-t border-[#fff5e6]/[0.08] pt-20"
        >
          <SpotlightCard className="rounded-3xl bg-[radial-gradient(circle_at_top_right,_rgba(232,162,70,0.095),_transparent_48%),rgba(255,250,242,0.02)] p-8 sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div className="space-y-5">
                <p className="font-ui text-[11px] font-medium uppercase tracking-[0.22em] text-accent">06 / Contact</p>
                <h2 className="font-serif text-4xl font-normal leading-[1.08] sm:text-5xl">
                  Let’s talk about AI data work or <span className="italic text-accent-soft">technical operations</span>.
                </h2>
                <p className="max-w-lg text-[1.02rem] leading-7 text-[#a19b90]">
                  Available for AI data operations, quality assurance, and IT support roles. Click to copy email or phone, or reach out directly.
                </p>

                <div className="font-ui flex flex-wrap gap-2.5 pt-2 text-xs">
                  <button
                    type="button"
                    onClick={() => copyText("email", "su.darshantimalsinaa@gmail.com")}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#fff5e6]/10 bg-white/[0.03] px-3.5 py-2.5 text-[#e7e2d8] transition hover:border-accent/45 hover:text-accent-soft"
                  >
                    <IconMail className="size-3.5 text-accent" />
                    <span>su.darshantimalsinaa@gmail.com</span>
                    {copiedKey === "email" ? (
                      <IconCheck className="size-3.5 text-accent-soft" />
                    ) : (
                      <IconCopy className="size-3.5 text-[#716b62]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => copyText("phone", "+977 9861970054")}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#fff5e6]/10 bg-white/[0.03] px-3.5 py-2.5 text-[#e7e2d8] transition hover:border-accent/45 hover:text-accent-soft"
                  >
                    <IconPhone className="size-3.5 text-accent" />
                    <span>+977 9861970054</span>
                    {copiedKey === "phone" ? (
                      <IconCheck className="size-3.5 text-accent-soft" />
                    ) : (
                      <IconCopy className="size-3.5 text-[#716b62]" />
                    )}
                  </button>

                  <a
                    href="https://github.com/Darshann0"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#fff5e6]/10 bg-white/[0.03] px-3.5 py-2.5 text-[#e7e2d8] transition hover:border-accent/45 hover:text-accent-soft"
                  >
                    GitHub
                    <IconArrowUpRight className="size-3.5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/sudarshan-timalsina-29320b224"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#fff5e6]/10 bg-white/[0.03] px-3.5 py-2.5 text-[#e7e2d8] transition hover:border-accent/45 hover:text-accent-soft"
                  >
                    LinkedIn
                    <IconArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[#fff5e6]/10 bg-[#050507]/70 p-6 backdrop-blur-sm">
                <div className="font-ui flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#716b62]">
                  <span className="inline-flex items-center gap-2">
                    <IconMapPin className="size-3.5 text-accent" />
                    Based in
                  </span>
                  {nepalTime && <span className="text-accent-soft">{nepalTime} NPT</span>}
                </div>
                <p className="mt-2 font-serif text-2xl text-[#f5f2eb]">Chapagaun, Lalitpur, Nepal</p>
                <a
                  href="mailto:su.darshantimalsinaa@gmail.com"
                  className="font-ui mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#f5f2eb] px-5 py-3 text-[13px] font-medium text-[#050507] transition hover:bg-accent-soft"
                >
                  Email Sudarshan
                  <IconArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
          </SpotlightCard>
        </motion.section>
      </div>
    </main>
  );
}
