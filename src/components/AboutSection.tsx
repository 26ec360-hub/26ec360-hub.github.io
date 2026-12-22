import React from "react";
import { Compass } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-800/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="ABOUT ME"
          title="Engineering Profile & Academic Direction"
          description={ABOUT_CONTENT.headline}
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="engineering-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-500/20 bg-blue-950/20 p-4">
              <Compass
                className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-slate-300">
                Committed to building strong engineering fundamentals step by step—combining
                structured C programming, analytical reasoning, hardware prototyping, and
                Ansys thermal simulation exposure during undergraduate study.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {ABOUT_CONTENT.highlights.map((item) => (
              <div
                key={item.label}
                className="engineering-panel flex flex-col justify-between rounded-xl px-5 py-4"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {item.label}
                </span>
                <span className="mt-1 font-display text-base font-semibold text-slate-100">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
