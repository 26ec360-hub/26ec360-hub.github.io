import React from "react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050810] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-slate-100">
            {PORTFOLIO_PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {PORTFOLIO_PROFILE.course} ({PORTFOLIO_PROFILE.academicPeriod}) ·{" "}
            {PORTFOLIO_PROFILE.institution}
          </p>
          <p className="mt-1 font-mono text-[11px] text-slate-500">
            {PORTFOLIO_PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
          <a
            href={`mailto:${PORTFOLIO_PROFILE.collegeEmail}`}
            className="transition-colors hover:text-cyan-300"
          >
            {PORTFOLIO_PROFILE.collegeEmail}
          </a>
          <a
            href={`mailto:${PORTFOLIO_PROFILE.personalEmail}`}
            className="transition-colors hover:text-cyan-300"
          >
            {PORTFOLIO_PROFILE.personalEmail}
          </a>
          <a
            href={PORTFOLIO_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-cyan-300"
          >
            LinkedIn
          </a>
          {PORTFOLIO_PROFILE.githubUrl ? (
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-cyan-300"
            >
              GitHub
            </a>
          ) : null}
          <a
            href={PORTFOLIO_PROFILE.resumePdfPath}
            download={PORTFOLIO_PROFILE.resumeFileName}
            className="font-medium text-blue-400 transition-colors hover:text-cyan-300"
          >
            Download Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
