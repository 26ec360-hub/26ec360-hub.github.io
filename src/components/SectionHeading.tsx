import React from "react";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs font-medium tracking-widest text-cyan-400">
          {index} // {eyebrow}
        </span>
        <span className="h-px flex-1 max-w-28 bg-gradient-to-r from-blue-500/50 to-transparent" />
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
