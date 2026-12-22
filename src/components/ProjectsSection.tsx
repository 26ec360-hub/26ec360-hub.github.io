"use client";

import React, { useState } from "react";
import {
  Code2,
  Cpu,
  ExternalLink,
  FolderGit2,
  FileCode2,
  Layers,
  Wrench,
  X,
} from "lucide-react";
import {
  PROJECTS,
  PROJECT_SCHEMA_FIELDS,
  type ProjectItem,
} from "@/data/portfolio";
import { withBasePath } from "@/lib/paths";
import { SectionHeading } from "@/components/SectionHeading";

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [showSchemaDetails, setShowSchemaDetails] = useState<boolean>(false);

  const categories = [
    "All",
    ...Array.from(
      new Set(PROJECTS.map((p) => p.category).filter((c): c is string => Boolean(c)))
    ),
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="border-b border-slate-800/70 bg-[#080d18] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="PROJECTS"
          title="Engineering Projects & Builds"
          description="Structured engineering archive designed to document problem statements, individual contributions, hardware/software stacks, and verified demonstrations."
        />

        {PROJECTS.length > 0 ? (
          <>
            {categories.length > 1 ? (
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="mb-8 flex flex-wrap gap-2"
              >
                {categories.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-blue-500/60 bg-blue-600/20 text-cyan-200"
                          : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            ) : null}

            <div className="grid gap-6 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="engineering-panel flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    {project.images && project.images.length > 0 ? (
                      <div className="mb-5 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
                        <img
                          src={
                            project.images[0].src.startsWith("/")
                              ? withBasePath(project.images[0].src)
                              : project.images[0].src
                          }
                          alt={project.images[0].alt}
                          className="h-48 w-full object-cover"
                        />
                      </div>
                    ) : null}

                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      {project.category ? (
                        <span className="rounded border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                          {project.category}
                        </span>
                      ) : null}
                      {project.year ? (
                        <span className="font-mono text-xs text-slate-400">
                          {project.year}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="text-xl font-semibold text-slate-50">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>

                    <div className="mt-4 space-y-2 rounded-xl border border-slate-800/80 bg-slate-900/60 p-3.5 text-xs">
                      <p className="text-slate-300">
                        <span className="font-mono uppercase tracking-wider text-slate-400">
                          Problem:{" "}
                        </span>
                        {project.problemStatement}
                      </p>
                      <p className="text-slate-300">
                        <span className="font-mono uppercase tracking-wider text-slate-400">
                          Contribution:{" "}
                        </span>
                        {project.contribution}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {[...project.technologies, ...(project.hardwareUsed ?? [])].map(
                        (tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="rounded-lg border border-blue-500/40 bg-blue-600/15 px-3.5 py-2 text-xs font-medium text-blue-200 transition-colors hover:bg-blue-600/25"
                    >
                      Inspect Full Brief
                    </button>
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 hover:text-white"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Repository</span>
                      </a>
                    ) : null}
                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-cyan-300 hover:border-cyan-500/60"
                      >
                        <span>Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="engineering-panel rounded-2xl p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
                  <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>ARCHIVE STATUS // UPDATING WITH VERIFIED WORK</span>
                </div>

                <h3 className="text-xl font-semibold text-slate-50 sm:text-2xl">
                  Project Documentation Currently Being Compiled
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  As a first-year B.E. Electronics and Communication Engineering student,
                  verified academic and hardware prototyping projects are currently in early
                  development and documentation. Rather than displaying fabricated examples,
                  this section is maintained strictly for verified builds once completed and
                  documented.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setShowSchemaDetails((prev) => !prev)}
                    aria-expanded={showSchemaDetails}
                    className="inline-flex items-center gap-2 rounded-lg border border-blue-500/40 bg-blue-600/15 px-4 py-2.5 text-sm font-medium text-blue-200 transition-colors hover:border-blue-400 hover:bg-blue-600/25"
                  >
                    <FileCode2 className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {showSchemaDetails
                        ? "Hide Documentation Template"
                        : "Inspect Project Documentation Template"}
                    </span>
                  </button>

                  <a
                    href="#events"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                  >
                    <Cpu className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                    <span>View Hackathon &amp; Event Participation</span>
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-5 lg:col-span-5">
                <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Prepared Entry Structure
                  </span>
                  <Layers className="h-4 w-4 text-blue-400" aria-hidden="true" />
                </div>
                <p className="mb-3 text-xs leading-relaxed text-slate-400">
                  Every future entry added to <code className="text-cyan-300">src/data/portfolio.ts</code>{" "}
                  follows a faculty-reviewable engineering format covering:
                </p>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                  {PROJECT_SCHEMA_FIELDS.slice(0, 4).map((item) => (
                    <li
                      key={item.field}
                      className="flex items-start gap-2 rounded-lg border border-slate-800/80 bg-slate-900/70 px-3 py-2 text-xs"
                    >
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <div>
                        <span className="font-medium text-slate-200">{item.label}</span>
                        <span className="block text-[11px] text-slate-400">
                          {item.detail}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {showSchemaDetails ? (
              <div className="mt-8 border-t border-slate-800 pt-6">
                <div className="mb-4 flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
                    Complete Future Project Specification Fields
                  </h4>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {PROJECT_SCHEMA_FIELDS.map((item) => (
                    <div
                      key={item.field}
                      className="rounded-xl border border-slate-800 bg-slate-900/70 p-4"
                    >
                      <p className="font-mono text-[11px] text-cyan-400">
                        {item.field}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-100">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>

      {activeProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#0b1120] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                {activeProject.category ? (
                  <span className="font-mono text-xs text-cyan-400">
                    {activeProject.category}
                  </span>
                ) : null}
                <h3
                  id="project-modal-title"
                  className="mt-1 text-2xl font-bold text-slate-50"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setActiveProject(null)}
                className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300">
              <p>{activeProject.description}</p>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Problem Statement
                </h4>
                <p className="mt-1">{activeProject.problemStatement}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  My Contribution
                </h4>
                <p className="mt-1">{activeProject.contribution}</p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
