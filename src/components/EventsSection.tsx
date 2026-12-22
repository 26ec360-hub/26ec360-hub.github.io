import React from "react";
import { Building2, Calendar, Cpu, Sparkles } from "lucide-react";
import { HACKATHONS_AND_EVENTS } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function EventsSection() {
  return (
    <section
      id="events"
      className="border-b border-slate-800/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="HACKATHONS & EVENTS"
          title="Technical Events & Hardware Participation"
          description="Verified participation in hardware hackathons and inter-collegiate technical events."
        />

        <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:w-px before:bg-slate-800 sm:before:left-6">
          {HACKATHONS_AND_EVENTS.map((event) => (
            <article key={event.id} className="relative pl-14 sm:pl-16">
              <div className="absolute top-6 left-2 flex h-6 w-6 items-center justify-center rounded-full border border-blue-500/60 bg-blue-600/20 text-cyan-300 sm:left-3">
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              </div>

              <div className="engineering-panel rounded-2xl p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-500/35 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-300">
                      {event.eventType}
                    </span>
                    <h3 className="mt-2.5 text-lg font-semibold text-slate-50 sm:text-xl">
                      {event.title}
                    </h3>
                  </div>

                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-cyan-300">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{event.date}</span>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-slate-900/60 p-3.5">
                    <Building2
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Institution
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-slate-200">
                        {event.institution}
                      </p>
                    </div>
                  </div>

                  {event.theme ? (
                    <div className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-slate-900/60 p-3.5">
                      <Sparkles
                        className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          Theme
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-slate-200">
                          {event.theme}
                        </p>
                      </div>
                    </div>
                  ) : null}
                </div>

                <p className="mt-4 border-t border-slate-800/70 pt-4 text-sm leading-relaxed text-slate-300">
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Participation:{" "}
                  </span>
                  {event.participation}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
