import React from "react";
import {
  ArrowRight,
  Cpu,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  School,
} from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { EngineeringBackdrop } from "@/components/EngineeringBackdrop";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b border-slate-800/70 pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      <EngineeringBackdrop />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary Identity & Actions */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-slate-800 bg-slate-900/80 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="status-dot h-2 w-2 rounded-full bg-cyan-400" />
              <span className="font-mono text-xs tracking-wide text-slate-300">
                {PORTFOLIO_PROFILE.course} · {PORTFOLIO_PROFILE.academicPeriod}
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
              {PORTFOLIO_PROFILE.displayName}
            </h1>

            <p className="mt-3 text-lg font-medium text-blue-400 sm:text-xl">
              {PORTFOLIO_PROFILE.heroSubtitle}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <School className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                {PORTFOLIO_PROFILE.institution}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                {PORTFOLIO_PROFILE.location}
              </span>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PORTFOLIO_PROFILE.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PORTFOLIO_PROFILE.resumePdfPath}
                download={PORTFOLIO_PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/90 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-blue-500/60 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {PORTFOLIO_PROFILE.githubUrl ? (
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-blue-500/50 hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          {/* Engineering Dossier Summary Panel */}
          <div className="lg:col-span-5">
            <aside
              aria-label="Engineering Academic Summary"
              className="engineering-panel relative overflow-hidden rounded-2xl p-6 shadow-2xl shadow-black/40"
            >
              {/* Top schematic bar */}
              <div className="mb-5 flex items-center justify-between border-b border-slate-800/90 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-400">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                      Student Engineering Dossier
                    </p>
                    <p className="text-xs text-slate-400">Academic Profile Overview</p>
                  </div>
                </div>
                <span className="rounded border border-slate-700/80 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                  YEAR 01
                </span>
              </div>

              <dl className="space-y-3.5 text-sm">
                <div className="flex flex-col gap-0.5 border-b border-slate-800/60 pb-3">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Degree &amp; Discipline
                  </dt>
                  <dd className="font-medium text-slate-100">
                    {PORTFOLIO_PROFILE.course}
                  </dd>
                </div>

                <div className="flex flex-col gap-0.5 border-b border-slate-800/60 pb-3">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Institution
                  </dt>
                  <dd className="font-medium text-slate-100">
                    {PORTFOLIO_PROFILE.institution}
                  </dd>
                </div>

                <div className="grid grid-cols-2 gap-4 border-b border-slate-800/60 pb-3">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      Academic Period
                    </dt>
                    <dd className="mt-0.5 font-mono text-sm font-medium text-cyan-300">
                      {PORTFOLIO_PROFILE.academicPeriod}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      Standing
                    </dt>
                    <dd className="mt-0.5 font-medium text-slate-200">
                      First-Year ECE
                    </dd>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 pt-1">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Primary Focus Domains
                  </dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {[
                      "Electronics & Communication",
                      "Hardware Prototyping",
                      "Smart Mobility",
                      "Thermal Simulation",
                      "C Programming",
                    ].map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {topic}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              {/* Micro schematic footer line */}
              <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-500">
                <span>ID // {PORTFOLIO_PROFILE.collegeEmail}</span>
                <a
                  href="#events"
                  className="text-blue-400 transition-colors hover:text-cyan-300"
                >
                  Events &amp; Certs →
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
