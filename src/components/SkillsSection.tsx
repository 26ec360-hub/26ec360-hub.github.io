import React from "react";
import { Cpu, Layers, Lightbulb, Terminal } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  programming: Terminal,
  simulation: Layers,
  "core-strengths": Lightbulb,
  "areas-of-interest": Cpu,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-800/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="TECHNICAL SKILLS"
          title="Foundational Skills & Engineering Interests"
          description="Core programming, simulation tools, problem-solving strengths, and active areas of exploration."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((group) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Cpu;
            return (
              <article
                key={group.id}
                className="engineering-panel flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-lg font-semibold text-slate-50">
                        {group.category}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-wider text-cyan-400/80">
                      {group.tag}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-400">
                    {group.description}
                  </p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/90 px-3.5 py-2 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
