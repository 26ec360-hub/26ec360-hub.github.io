import React from "react";
import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION_HISTORY } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-slate-800/70 bg-[#080d18] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="EDUCATION"
          title="Academic Background"
          description="Formal engineering degree progression and prior senior secondary education."
        />

        <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:w-px before:bg-slate-800 sm:before:left-6">
          {EDUCATION_HISTORY.map((item, idx) => (
            <article
              key={item.id}
              className="relative pl-14 sm:pl-16"
            >
              <div
                className={`absolute top-5 left-2 flex h-6 w-6 items-center justify-center rounded-full border sm:left-3 ${
                  idx === 0
                    ? "border-cyan-400/70 bg-blue-600/20 text-cyan-300"
                    : "border-slate-700 bg-slate-900 text-slate-400"
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              </div>

              <div className="engineering-panel rounded-2xl p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span
                      className={`inline-block rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        idx === 0
                          ? "border-blue-500/40 bg-blue-500/10 text-blue-300"
                          : "border-slate-700 bg-slate-800/70 text-slate-300"
                      }`}
                    >
                      {item.status}
                    </span>
                    <h3 className="mt-2.5 text-lg font-semibold text-slate-50 sm:text-xl">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-base font-medium text-cyan-300">
                      {item.institution}
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 font-mono text-xs font-medium text-slate-200">
                    {item.period}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {item.details}
                </p>

                <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>{item.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
