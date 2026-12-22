"use client";

import React, { useState } from "react";
import { Award, Calendar, ExternalLink, FileText, ShieldCheck, X } from "lucide-react";
import { CERTIFICATIONS, type CertificationItem } from "@/data/portfolio";
import { withBasePath } from "@/lib/paths";
import { SectionHeading } from "@/components/SectionHeading";

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <section
      id="certifications"
      className="border-b border-slate-800/70 bg-[#080d18] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="CERTIFICATIONS"
          title="Verified Coursework & Training Credentials"
          description="Completed simulation coursework and certified community awareness training. Supports attaching PDF or image copies as credentials are archived."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="engineering-panel flex flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="mb-4 flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-cyan-300">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-md border border-slate-700/80 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                    {cert.credentialType}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-slate-50 sm:text-xl">
                  {cert.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-blue-300">
                  {cert.issuer}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {cert.focus}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                  <Calendar className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  <span>{cert.date}</span>
                </div>

                {cert.attachmentUrl ? (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-600/15 px-3 py-1.5 text-xs font-medium text-blue-200 transition-colors hover:bg-blue-600/25"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Certificate</span>
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 font-mono text-[11px] text-slate-400">
                    <ShieldCheck className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span>Attachment slot ready</span>
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCert && selectedCert.attachmentUrl ? (() => {
        const attachmentHref = selectedCert.attachmentUrl.startsWith("/")
          ? withBasePath(selectedCert.attachmentUrl)
          : selectedCert.attachmentUrl;
        return (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0b1120]">
            <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
              <div>
                <h3 id="cert-modal-title" className="text-lg font-semibold text-slate-50">
                  {selectedCert.title}
                </h3>
                <p className="text-xs text-slate-400">
                  {selectedCert.issuer} · {selectedCert.date}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={attachmentHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-800"
                >
                  <span>Open File</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  aria-label="Close certificate preview"
                  onClick={() => setSelectedCert(null)}
                  className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-slate-950 p-4">
              {selectedCert.attachmentType === "pdf" ? (
                <iframe
                  src={attachmentHref}
                  title={selectedCert.title}
                  className="h-[70vh] w-full rounded-lg border border-slate-800"
                />
              ) : (
                <img
                  src={attachmentHref}
                  alt={selectedCert.title}
                  className="mx-auto max-h-[70vh] rounded-lg object-contain"
                />
              )}
            </div>
          </div>
        </div>
        );
      })() : null}
    </section>
  );
}
