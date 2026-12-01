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

export function SiteShell() {
  useLenis();
  const containerRef = useRef<HTMLElement>(null);

  return (
    <main ref={containerRef} className="relative overflow-x-hidden bg-[#070b16] text-zinc-100">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_34%),radial-gradient(circle_at_80%_20%,_rgba(139,92,246,0.15),_transparent_30%),linear-gradient(120deg,_#070b16_0%,_#0b1120_100%)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-[0.1] [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px]" />

      {/* Full-bleed seamless hero with 3D orbital canvas as background */}
      <section className="relative flex min-h-[88vh] w-full items-center overflow-hidden">
        <HeroScene />

        <div className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl space-y-7"
          >
            <div className="inline-flex items-center rounded-full border border-accent-muted bg-accent-glass px-3 py-1 text-[0.72rem] uppercase tracking-[0.35em] text-accent-soft backdrop-blur-sm">
              Chapagaun, Lalitpur · Nepal
            </div>
            <div className="space-y-4">
              <h1 className="text-5xl font-black leading-[0.9] tracking-[-0.04em] sm:text-6xl lg:text-8xl">
                Sudarshan <span className="text-accent">Timalsina</span>
              </h1>
              <p className="max-w-xl text-lg text-zinc-300 sm:text-xl">
                I bring together accurate AI data work, quality assurance, and hands-on IT operations.
              </p>
            </div>
            <div className="pointer-events-auto flex flex-wrap gap-3 text-sm text-zinc-300">
              <a href="#experience" className="rounded-full border border-white/15 bg-[#070b16]/40 px-5 py-3 backdrop-blur-sm transition hover:border-accent hover:text-accent">
                View Experience
              </a>
              <a href="#skills" className="rounded-full bg-white/10 px-5 py-3 backdrop-blur-sm transition hover:bg-accent hover:text-[#07101f]">
                Explore Skills
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col px-4 pb-24 sm:px-6 lg:px-8">

        <section id="about" className="mt-24 grid gap-8 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur md:grid-cols-[1.1fr_0.9fr] md:p-10">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-accent">About</p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Reliable data, thoughtful QA, and dependable technical support.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-zinc-300">
              Detail-oriented IT and data operations professional with experience in technical support supervision, network administration, and data quality assurance. I have managed remote Zyxel VPN infrastructure and attendance software at Outsource Array, and structured AI data and audited quality at CloudFactory.
            </p>
          </div>
          <div className="grid self-center gap-4 sm:grid-cols-3">
            {[
              { value: "AI", label: "data annotation & QA" },
              { value: "Zyxel", label: "VPN administration" },
              { value: "BSc", label: "Computer Science & IT" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-black/30 p-5">
                <div className="text-3xl font-semibold text-accent">{stat.value}</div>
                <div className="mt-2 text-sm text-zinc-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="mt-24 space-y-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-accent">Skills</p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Data quality and technical operations.</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {skills.map((skill) => (
              <motion.article
                whileHover={{ y: -6, scale: 1.01 }}
                key={skill.name}
                className="group rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{skill.name}</h3>
                  <span className="text-sm text-accent">{skill.level}</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{skill.note}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="experience" className="mt-24 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur md:p-10">
          <p className="text-sm uppercase tracking-[0.35em] text-accent">Experience</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">AI data quality and IT operations.</h2>
          <div className="mt-10 space-y-6 border-l border-white/10 pl-6">
            {experience.map((item) => (
              <div key={item.role} className="relative">
                <div className="absolute -left-[1.63rem] top-1 h-3 w-3 rounded-full border border-accent bg-[#070b16]" />
                <div className="space-y-2 rounded-2xl border border-white/10 bg-black/30 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold">{item.role}</h3>
                    <span className="text-sm text-zinc-400">{item.period}</span>
                  </div>
                  <p className="text-sm uppercase tracking-[0.25em] text-accent">{item.company}</p>
                  <p className="text-sm leading-7 text-zinc-400">{item.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="mt-24 space-y-8">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-accent">Project</p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Bhansa Click</h2>
          </div>
          <div className="grid gap-6 xl:grid-cols-2">
            {projects.map((project) => (
              <motion.article
                whileHover={{ y: -8, scale: 1.01 }}
                key={project.slug}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c0c0c]"
              >
                <div className="h-44 border-b border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(85,214,255,0.2),_transparent_36%),radial-gradient(circle_at_80%_80%,_rgba(155,140,255,0.16),_transparent_42%),linear-gradient(135deg,_rgba(255,255,255,0.07),_rgba(255,255,255,0.02))]" />
                <div className="space-y-5 p-7">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-2xl font-semibold">{project.title}</h3>
                    <span className="text-sm text-accent">{project.outcome}</span>
                  </div>
                  <p className="text-sm leading-7 text-zinc-400">{project.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-zinc-300">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 text-sm">
                    <a href={project.links.source} target="_blank" rel="noreferrer" className="text-accent transition hover:opacity-80">View source on GitHub</a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="education" className="mt-24 space-y-8">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-accent">Education</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Academic background.</h2>
          </div>
          <div className="grid gap-4">
            {education.map((item) => (
              <article key={item.qualification} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold">{item.qualification}</h3>
                    <p className="mt-2 text-sm text-accent">{item.institution}</p>
                  </div>
                  <span className="text-sm text-zinc-400">{item.period}</span>
                </div>
                <p className="mt-3 text-sm text-zinc-400">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-24 rounded-[2rem] border border-violet-muted bg-violet-glass p-8 backdrop-blur md:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-accent-soft">Contact</p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Let’s talk about AI data work or technical operations.</h2>
              <p className="max-w-xl text-base leading-8 text-zinc-300">Reach out by email or phone, or find me on GitHub and LinkedIn.</p>
              <div className="flex flex-wrap gap-4 text-sm text-zinc-300">
                <a href="mailto:su.darshantimalsinaa@gmail.com" className="transition hover:text-accent">su.darshantimalsinaa@gmail.com</a>
                <a href="tel:+9779861970054" className="transition hover:text-accent">+977 9861970054</a>
                <a href="https://github.com/Darshann0" className="transition hover:text-accent">GitHub</a>
                <a href="https://www.linkedin.com/in/sudarshan-timalsina-29320b224" className="transition hover:text-accent">LinkedIn</a>
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-black/30 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-accent-soft">Based in</p>
              <p className="mt-3 text-lg text-zinc-200">Chapagaun, Lalitpur, Nepal</p>
              <a href="mailto:su.darshantimalsinaa@gmail.com" className="mt-6 inline-flex rounded-full bg-accent px-5 py-3 font-medium text-[#07101f] transition hover:opacity-90">
                Email Sudarshan
              </a>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
