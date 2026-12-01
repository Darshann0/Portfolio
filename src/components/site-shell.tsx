"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import lenis from "lenis";
import { HeroScene } from "@/components/hero-scene";
import { education, experience, projects, skills } from "@/lib/content";

function useLenis() {
  useEffect(() => {
    const lenisInstance = new lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
      wheelMultiplier: 0.8,
      anchors: true,
    });

    let rafId = 0;

    function raf(time: number) {
      lenisInstance.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenisInstance.destroy();
    };
  }, []);
}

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

const dataSkills = [
  { ...skills[0], Icon: IconLayers },
  { ...skills[1], Icon: IconShieldCheck },
  { ...skills[5], Icon: IconGrid },
];

const opsSkills = [
  { ...skills[2], Icon: IconCpu },
  { ...skills[3], Icon: IconGlobe },
  { ...skills[4], Icon: IconCode },
];

export function SiteShell() {
  useLenis();
  const containerRef = useRef<HTMLElement>(null);

  return (
    <main ref={containerRef} className="relative overflow-x-hidden bg-[#050507] text-[#f5f2eb]">
      {/* Subtle obsidian warm atmospheric backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_18%_12%,_rgba(232,162,70,0.065),_transparent_36%),radial-gradient(circle_at_82%_24%,_rgba(180,83,9,0.06),_transparent_34%),linear-gradient(180deg,_#050507_0%,_#08070a_100%)]" />

      {/* Minimal top header */}
      <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-5 pt-7 sm:px-8">
        <a href="#" aria-label="Sudarshan Timalsina" className="inline-flex items-center gap-2 font-serif text-xl tracking-[0.12em] text-[#f5f2eb]">
          <span className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_#e8a246]" />
          ST
        </a>
        <nav className="font-ui hidden items-center gap-7 text-[13px] font-normal tracking-[0.02em] text-[#a19b90] md:flex">
          <a href="#about" className="transition hover:text-[#f5f2eb]">About</a>
          <a href="#experience" className="transition hover:text-[#f5f2eb]">Experience</a>
          <a href="#projects" className="transition hover:text-[#f5f2eb]">Work</a>
          <a href="#skills" className="transition hover:text-[#f5f2eb]">Capabilities</a>
          <a href="#education" className="transition hover:text-[#f5f2eb]">Education</a>
          <a
            href="#contact"
            className="rounded-full border border-[#fff5e6]/14 bg-white/[0.03] px-4 py-1.5 font-medium text-[#f5f2eb] transition hover:border-accent/50 hover:text-accent-soft"
          >
            Contact
          </a>
        </nav>
      </header>

      {/* Full-bleed seamless Black Hole hero */}
      <section className="relative -mt-14 flex min-h-[86vh] w-full items-center overflow-hidden pt-10">
        <HeroScene />

        <div className="pointer-events-none relative z-10 mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="max-w-xl space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#fff5e6]/10 bg-[#0a090c]/60 px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#a19b90] backdrop-blur-md">
              <IconMapPin className="size-3.5 text-accent" />
              Chapagaun, Lalitpur · Nepal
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
                <div className="mt-1.5 font-mono text-[11px] text-[#8b857a]">years experience</div>
              </div>
              <div>
                <div className="font-serif text-3xl font-medium leading-none text-[#f5f2eb] sm:text-[2.1rem]">{projects.length}</div>
                <div className="mt-1.5 font-mono text-[11px] text-[#8b857a]">featured project</div>
              </div>
              <div>
                <div className="font-serif text-3xl font-medium leading-none text-[#f5f2eb] sm:text-[2.1rem]">{skills.length}+</div>
                <div className="mt-1.5 font-mono text-[11px] text-[#8b857a]">core capabilities</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main editorial narrative flow */}
      <div className="mx-auto flex max-w-6xl flex-col gap-32 px-5 pb-28 sm:px-8">
        {/* 01 / Overview (About + At-a-glance pillars) */}
        <section id="about" className="grid gap-12 border-t border-[#fff5e6]/[0.08] pt-20 lg:grid-cols-[0.3fr_0.7fr]">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-accent">01 / Overview</p>
            <p className="text-sm italic text-[#716b62]">Profile &amp; Focus</p>
          </div>

          <div className="space-y-10">
            <h2 className="font-serif text-4xl font-normal leading-[1.12] tracking-[-0.01em] text-[#f5f2eb] sm:text-5xl">
              Reliable data, thoughtful QA, and <span className="italic text-accent-soft">steady</span> technical operations.
            </h2>

            <p className="max-w-2xl text-[1.12rem] leading-[1.85] text-[#b3ada2]">
              Detail-oriented IT and data operations professional with hands-on experience across technical support supervision, network administration, and AI data quality assurance. Previously managed remote Zyxel VPN infrastructure and attendance systems at Outsource Array; currently structuring ML datasets and auditing data quality at CloudFactory.
            </p>

            <div className="grid gap-4 border-t border-[#fff5e6]/[0.08] pt-8 sm:grid-cols-3">
              {[
                { label: "Current Focus", value: "AI Data & QA", sub: "CloudFactory" },
                { label: "Infrastructure", value: "Zyxel VPN & IT", sub: "Outsource Array" },
                { label: "Academic", value: "BSc CSIT", sub: "Tribhuvan University" },
              ].map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#716b62]">{item.label}</div>
                  <div className="font-serif text-2xl text-accent-soft">{item.value}</div>
                  <div className="text-xs text-[#8b857a]">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 / Experience */}
        <section id="experience" className="grid gap-12 border-t border-[#fff5e6]/[0.08] pt-20 lg:grid-cols-[0.3fr_0.7fr]">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-accent">02 / Experience</p>
            <p className="text-sm italic text-[#716b62]">Career Timeline</p>
          </div>

          <div className="space-y-10">
            <h2 className="font-serif text-4xl font-normal leading-[1.12] sm:text-5xl">
              Where I’ve <span className="italic text-accent-soft">worked</span>.
            </h2>

            <div className="divide-y divide-[#fff5e6]/[0.08] border-y border-[#fff5e6]/[0.08]">
              {experience.map((item) => (
                <article key={item.role} className="grid gap-5 py-8 sm:grid-cols-[0.38fr_0.62fr]">
                  <div className="space-y-2.5">
                    <div className="inline-flex items-center gap-2.5 text-accent-soft">
                      <span className="flex size-8 items-center justify-center rounded-xl border border-[#fff5e6]/10 bg-white/[0.025]">
                        <IconBriefcase className="size-4" />
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.16em]">{item.company}</span>
                    </div>
                    <p className="font-mono text-[11px] text-[#716b62]">{item.period}</p>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-serif text-2xl font-normal text-[#f5f2eb] sm:text-[1.75rem]">{item.role}</h3>
                    <p className="text-[1.02rem] leading-[1.8] text-[#a19b90]">{item.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 / Selected Work */}
        <section id="projects" className="grid gap-12 border-t border-[#fff5e6]/[0.08] pt-20 lg:grid-cols-[0.3fr_0.7fr]">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-accent">03 / Selected Work</p>
            <p className="text-sm italic text-[#716b62]">Applied Engineering</p>
          </div>

          <div className="space-y-10">
            <h2 className="font-serif text-4xl font-normal leading-[1.12] sm:text-5xl">
              Featured <span className="italic text-accent-soft">project</span>.
            </h2>

            {projects.map((project) => (
              <motion.article
                whileHover={{ y: -2 }}
                transition={{ duration: 0.22 }}
                key={project.slug}
                className="overflow-hidden rounded-2xl border border-[#fff5e6]/[0.08] bg-white/[0.02] transition-colors hover:border-accent/30"
              >
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#fff5e6]/[0.08] bg-[radial-gradient(circle_at_22%_30%,_rgba(232,162,70,0.14),_transparent_56%),#08070a] px-7 py-8 sm:px-8">
                  <div className="space-y-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-accent-soft">
                      Computer Vision · Full Stack
                    </span>
                    <h3 className="font-serif text-4xl font-normal text-[#f5f2eb]">{project.title}</h3>
                  </div>
                  <a
                    href={project.links.source}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#fff5e6]/14 bg-[#050507]/70 px-4 py-2 font-mono text-[11px] text-accent-soft transition hover:border-accent hover:text-[#f5f2eb]"
                  >
                    Source on GitHub
                    <IconArrowUpRight className="size-3.5" />
                  </a>
                </div>

                <div className="space-y-6 p-7 sm:p-8">
                  <p className="text-[1.1rem] leading-[1.8] text-[#d6d0c4]">{project.summary}</p>

                  <div className="grid gap-6 border-t border-[#fff5e6]/[0.08] pt-6 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#716b62]">Approach</div>
                      <p className="text-[0.98rem] leading-7 text-[#a19b90]">{project.caseStudy.approach}</p>
                    </div>
                    <div className="space-y-1.5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#716b62]">Outcome</div>
                      <p className="text-[0.98rem] leading-7 text-[#a19b90]">{project.caseStudy.result}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-[#fff5e6]/10 bg-white/[0.025] px-2.5 py-1 font-mono text-[11px] text-[#c9c3b8]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 04 / Capabilities (Grouped logically into 2 clean pillars) */}
        <section id="skills" className="grid gap-12 border-t border-[#fff5e6]/[0.08] pt-20 lg:grid-cols-[0.3fr_0.7fr]">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-accent">04 / Capabilities</p>
            <p className="text-sm italic text-[#716b62]">Tools &amp; Craft</p>
          </div>

          <div className="space-y-10">
            <h2 className="font-serif text-4xl font-normal leading-[1.12] sm:text-5xl">
              Data precision &amp; <span className="italic text-accent-soft">systems</span> reliability.
            </h2>

            <div className="grid gap-8 sm:grid-cols-2">
              {[
                { heading: "AI Data & Quality", items: dataSkills },
                { heading: "IT Operations & Code", items: opsSkills },
              ].map((group) => (
                <div key={group.heading} className="space-y-4">
                  <h3 className="border-b border-[#fff5e6]/[0.08] pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#a19b90]">
                    {group.heading}
                  </h3>
                  <div className="space-y-3">
                    {group.items.map(({ name, level, note, Icon }) => (
                      <div
                        key={name}
                        className="group rounded-2xl border border-[#fff5e6]/[0.08] bg-white/[0.02] p-5 transition-colors hover:border-accent/30 hover:bg-white/[0.035]"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className="flex size-9 items-center justify-center rounded-xl border border-[#fff5e6]/10 bg-white/[0.03] text-accent-soft transition group-hover:border-accent/40 group-hover:bg-accent-glass">
                              <Icon className="size-4" />
                            </span>
                            <span className="font-serif text-xl text-[#f5f2eb]">{name}</span>
                          </div>
                          <span className="font-mono text-[10px] text-[#716b62]">{level}</span>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-[#a19b90]">{note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 / Education */}
        <section id="education" className="grid gap-12 border-t border-[#fff5e6]/[0.08] pt-20 lg:grid-cols-[0.3fr_0.7fr]">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-accent">05 / Education</p>
            <p className="text-sm italic text-[#716b62]">Academic Record</p>
          </div>

          <div className="space-y-8">
            <h2 className="font-serif text-4xl font-normal leading-[1.12] sm:text-5xl">
              Academic <span className="italic text-accent-soft">foundation</span>.
            </h2>

            <div className="divide-y divide-[#fff5e6]/[0.08] border-y border-[#fff5e6]/[0.08]">
              {education.map((item) => (
                <article
                  key={item.qualification}
                  className="flex flex-col justify-between gap-3 py-6 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-xl border border-[#fff5e6]/10 bg-white/[0.025] text-accent-soft">
                      <IconBook className="size-4" />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl text-[#f5f2eb] sm:text-[1.35rem]">{item.qualification}</h3>
                      <p className="mt-0.5 text-sm text-[#a19b90]">{item.institution}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pl-12 font-mono text-[11px] sm:flex-col sm:items-end sm:gap-1 sm:pl-0">
                    <span className="text-[#716b62]">{item.period}</span>
                    <span className="text-accent-soft">{item.detail}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 06 / Contact */}
        <section id="contact" className="border-t border-[#fff5e6]/[0.08] pt-20">
          <div className="grid gap-10 rounded-3xl border border-[#fff5e6]/10 bg-[radial-gradient(circle_at_top_right,_rgba(232,162,70,0.095),_transparent_48%),rgba(255,250,242,0.02)] p-8 sm:p-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div className="space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-accent">06 / Contact</p>
              <h2 className="font-serif text-4xl font-normal leading-[1.08] sm:text-5xl">
                Let’s talk about AI data work or <span className="italic text-accent-soft">technical operations</span>.
              </h2>
              <p className="max-w-lg text-[1.02rem] leading-7 text-[#a19b90]">
                Available for AI data operations, quality assurance, and IT support roles. Reach out directly by email or phone.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2 font-mono text-[11.5px]">
                <a
                  href="mailto:su.darshantimalsinaa@gmail.com"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#fff5e6]/10 bg-white/[0.03] px-3.5 py-2.5 text-[#e7e2d8] transition hover:border-accent/40 hover:text-accent-soft"
                >
                  <IconMail className="size-3.5 text-accent" />
                  su.darshantimalsinaa@gmail.com
                </a>
                <a
                  href="tel:+9779861970054"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#fff5e6]/10 bg-white/[0.03] px-3.5 py-2.5 text-[#e7e2d8] transition hover:border-accent/40 hover:text-accent-soft"
                >
                  <IconPhone className="size-3.5 text-accent" />
                  +977 9861970054
                </a>
                <a
                  href="https://github.com/Darshann0"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#fff5e6]/10 bg-white/[0.03] px-3.5 py-2.5 text-[#e7e2d8] transition hover:border-accent/40 hover:text-accent-soft"
                >
                  GitHub
                  <IconArrowUpRight className="size-3.5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/sudarshan-timalsina-29320b224"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#fff5e6]/10 bg-white/[0.03] px-3.5 py-2.5 text-[#e7e2d8] transition hover:border-accent/40 hover:text-accent-soft"
                >
                  LinkedIn
                  <IconArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#fff5e6]/10 bg-[#050507]/70 p-6 backdrop-blur-sm">
              <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#716b62]">
                <IconMapPin className="size-3.5 text-accent" />
                Based in
              </div>
              <p className="mt-2 font-serif text-2xl text-[#f5f2eb]">Chapagaun, Lalitpur, Nepal</p>
              <a
                href="mailto:su.darshantimalsinaa@gmail.com"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#f5f2eb] px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#050507] transition hover:bg-accent-soft"
              >
                Email Sudarshan
                <IconArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
