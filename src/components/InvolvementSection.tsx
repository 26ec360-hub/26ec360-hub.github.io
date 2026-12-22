import React from "react";
import { CheckCircle2 } from "lucide-react";
import { INVOLVEMENT_HIGHLIGHTS } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function InvolvementSection() {
  return (
    <section
      id="involvement"
      className="border-b border-slate-800/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="ACHIEVEMENTS & INVOLVEMENT"
          title="Academic Engagement & Practical Exposure"
          description="Factual summary of technical participation, simulation coursework, and community readiness training."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INVOLVEMENT_HIGHLIGHTS.map((item) => (
            <article
              key={item.id}
              className="engineering-panel flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <CheckCircle2
                    className="h-5 w-5 text-cyan-400"
                    aria-hidden="true"
                  />
                  <span className="rounded border border-slate-800 bg-slate-900 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-slate-100">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {item.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
