"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  Info,
  Mail,
  Send,
} from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

interface FormState {
  name: string;
  email: string;
  recipient: "college" | "personal";
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    recipient: "college",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [draftPrepared, setDraftPrepared] = useState<{
    mailtoHref: string;
    formattedText: string;
    targetEmail: string;
  } | null>(null);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      setCopiedKey(null);
    }
  };

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    const nameTrimmed = values.name.trim();
    const emailTrimmed = values.email.trim();
    const subjectTrimmed = values.subject.trim();
    const messageTrimmed = values.message.trim();

    if (nameTrimmed.length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(emailTrimmed)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (subjectTrimmed.length < 3) {
      nextErrors.subject = "Please enter a subject (at least 3 characters).";
    }
    if (messageTrimmed.length < 15) {
      nextErrors.message = "Please enter a message of at least 15 characters.";
    } else if (messageTrimmed.length > 1500) {
      nextErrors.message = "Message must be 1500 characters or fewer.";
    }
    return nextErrors;
  };

  const handleFieldChange = (
    field: keyof FormState,
    value: string
  ) => {
    const updated = { ...form, [field]: value };
    setForm(updated);
    if (touched[field]) {
      setErrors(validate(updated));
    }
  };

  const handleBlur = (field: keyof FormErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(form));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });

    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setDraftPrepared(null);
      return;
    }

    const targetEmail =
      form.recipient === "college"
        ? PORTFOLIO_PROFILE.collegeEmail
        : PORTFOLIO_PROFILE.personalEmail;

    const cleanBody = [
      `Hello Vignesh,`,
      ``,
      form.message.trim(),
      ``,
      `---`,
      `From: ${form.name.trim()}`,
      `Reply-To: ${form.email.trim()}`,
    ].join("\n");

    const mailtoHref = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(cleanBody)}`;

    setDraftPrepared({
      mailtoHref,
      formattedText: `To: ${targetEmail}\nSubject: ${form.subject.trim()}\n\n${cleanBody}`,
      targetEmail,
    });

    window.location.href = mailtoHref;
  };

  const emailChannels = [
    {
      key: "college",
      label: "College Email",
      address: PORTFOLIO_PROFILE.collegeEmail,
      note: "KPR Institute of Engineering and Technology",
    },
    {
      key: "personal",
      label: "Personal Email",
      address: PORTFOLIO_PROFILE.personalEmail,
      note: "Direct personal correspondence",
    },
  ];

  return (
    <section
      id="contact"
      className="bg-[#080d18] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          eyebrow="CONTACT"
          title="Connect & Academic Inquiries"
          description="Reach out via institutional email, personal email, or LinkedIn, or validate and compose a direct inquiry draft below."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Direct Channels Column */}
          <div className="space-y-4 lg:col-span-5">
            {emailChannels.map((channel) => {
              const isCopied = copiedKey === channel.key;
              return (
                <div
                  key={channel.key}
                  className="engineering-panel rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                        {channel.label}
                      </span>
                      <p className="mt-1 text-xs text-slate-400">{channel.note}</p>
                    </div>
                    <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  </div>

                  <a
                    href={`mailto:${channel.address}`}
                    className="mt-3 block break-all font-mono text-sm font-medium text-slate-100 transition-colors hover:text-cyan-300"
                  >
                    {channel.address}
                  </a>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={`mailto:${channel.address}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600/20 px-3 py-1.5 text-xs font-medium text-blue-200 border border-blue-500/40 transition-colors hover:bg-blue-600/30"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(channel.key, channel.address)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                          <span className="text-cyan-300">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="engineering-panel rounded-2xl p-5 sm:p-6">
              <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                Professional Network &amp; Resume
              </span>
              <p className="mt-2 text-sm text-slate-300">
                Connect on LinkedIn, explore GitHub, or download the verified single-page PDF resume.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={PORTFOLIO_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                {PORTFOLIO_PROFILE.githubUrl ? (
                  <a
                    href={PORTFOLIO_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-blue-500/50 hover:text-blue-300"
                  >
                    <span>GitHub Profile</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}

                <a
                  href={PORTFOLIO_PROFILE.resumePdfPath}
                  download={PORTFOLIO_PROFILE.resumeFileName}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-cyan-500/50 hover:text-cyan-200"
                >
                  <Download className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  <span>Download Resume PDF</span>
                </a>
              </div>
            </div>
          </div>

          {/* Validated Inquiry Composer */}
          <div className="engineering-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-blue-500/25 bg-blue-950/25 p-3.5 text-xs leading-relaxed text-slate-300">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                aria-hidden="true"
              />
              <p>
                This static portfolio validates your fields and prepares an email draft
                via your device&apos;s mail client (or copies it to your clipboard). No
                external form backend or third-party mail relay is configured.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400">
                  Target Email Address
                </span>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleFieldChange("recipient", "college")}
                    className={`rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${
                      form.recipient === "college"
                        ? "border-blue-500 bg-blue-600/15 text-slate-100"
                        : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    <span className="block font-semibold">College Email</span>
                    <span className="font-mono text-[11px] text-cyan-300">
                      {PORTFOLIO_PROFILE.collegeEmail}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleFieldChange("recipient", "personal")}
                    className={`rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${
                      form.recipient === "personal"
                        ? "border-blue-500 bg-blue-600/15 text-slate-100"
                        : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    <span className="block font-semibold">Personal Email</span>
                    <span className="font-mono text-[11px] text-cyan-300">
                      {PORTFOLIO_PROFILE.personalEmail}
                    </span>
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Your Name <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleFieldChange("name", e.target.value)}
                    onBlur={() => handleBlur("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "error-name" : undefined}
                    placeholder="Dr. / Prof. / Recruiter Name"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
                  />
                  {errors.name ? (
                    <p
                      id="error-name"
                      className="mt-1.5 flex items-center gap-1 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Your Email <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    onBlur={() => handleBlur("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "error-email" : undefined}
                    placeholder="faculty@institution.edu"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
                  />
                  {errors.email ? (
                    <p
                      id="error-email"
                      className="mt-1.5 flex items-center gap-1 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Subject <span className="text-cyan-400">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => handleFieldChange("subject", e.target.value)}
                  onBlur={() => handleBlur("subject")}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "error-subject" : undefined}
                  placeholder="Academic review / Hardware project inquiry"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
                />
                {errors.subject ? (
                  <p
                    id="error-subject"
                    className="mt-1.5 flex items-center gap-1 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                ) : null}
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Message <span className="text-cyan-400">*</span>
                  </label>
                  <span className="font-mono text-[11px] text-slate-500">
                    {form.message.trim().length}/1500
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => handleFieldChange("message", e.target.value)}
                  onBlur={() => handleBlur("message")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "error-message" : undefined}
                  placeholder="Write your message here (minimum 15 characters)..."
                  className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
                />
                {errors.message ? (
                  <p
                    id="error-message"
                    className="mt-1.5 flex items-center gap-1 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>
              </div>
            </form>

            {draftPrepared ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-xl border border-cyan-500/35 bg-cyan-950/20 p-4"
              >
                <p className="text-sm font-medium text-cyan-200">
                  Email draft validated and prepared for {draftPrepared.targetEmail}.
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  If your browser did not launch a default mail application automatically,
                  use the actions below to open or copy your formatted message.
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={draftPrepared.mailtoHref}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-600/20 px-3 py-1.5 text-xs font-medium text-blue-200 hover:bg-blue-600/30"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Launch Mail Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy("formatted-message", draftPrepared.formattedText)
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500"
                  >
                    {copiedKey === "formatted-message" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                        <span className="text-cyan-300">Message Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Formatted Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
