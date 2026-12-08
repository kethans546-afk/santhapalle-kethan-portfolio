"use client";

import { AlertCircle, ArrowUpRight, CheckCircle2, Github, Linkedin, Mail, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { BentoMotion } from "@/components/motion-tile";

interface ContactSectionProps {
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

export function ContactSection({ email, githubUrl, linkedinUrl }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "warning" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: senderEmail,
          message,
          website,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus("success");
        setFeedback(data.message || "Thanks! Your message has been sent and saved.");
        setName("");
        setSenderEmail("");
        setMessage("");
        setWebsite("");
        return;
      }

      if (response.status === 502 && data.saved) {
        setStatus("warning");
        setFeedback(
          data.error ||
            "Your message was saved to the database, but email delivery failed. Feel free to email directly."
        );
        setName("");
        setSenderEmail("");
        setMessage("");
        return;
      }

      if (response.status === 404 || response.status === 405) {
        setStatus("warning");
        setFeedback(
          `This static preview does not include the Node.js contact API. Email directly at ${email}.`
        );
        return;
      }

      const firstDetail =
        data.details && typeof data.details === "object"
          ? Object.values(data.details).flat()[0]
          : null;
      setStatus("error");
      setFeedback(
        (typeof firstDetail === "string" && firstDetail) ||
          data.error ||
          "Could not send message. Please check your inputs and try again."
      );
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your message. Please try again.");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24">
      <div className="mb-6">
        <p className="mono-label mb-2">Get In Touch</p>
        <h2
          id="contact-heading"
          className="text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F4F4F5]"
        >
          Contact
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4 md:gap-5">
        <BentoMotion index={0} className="lg:col-span-2">
          <div className="bento-tile h-full">
            <h3 className="text-lg font-semibold text-[#111111] dark:text-[#F4F4F5]">
              Send a message
            </h3>
            <p className="mt-1 text-sm text-[#6B6B6B] dark:text-[#A1A1AA]">
              Messages are stored in PostgreSQL and forwarded via Resend.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              {/* Hidden honeypot field for spam bots */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-4 py-2.5 text-sm text-[#111111] placeholder:text-[#6B6B6B]/70 focus:border-[#4F46E5] focus:bg-white focus:outline-none dark:border-[#26262A] dark:bg-[#0B0B0C] dark:text-[#F4F4F5] dark:focus:border-[#818CF8]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-4 py-2.5 text-sm text-[#111111] placeholder:text-[#6B6B6B]/70 focus:border-[#4F46E5] focus:bg-white focus:outline-none dark:border-[#26262A] dark:bg-[#0B0B0C] dark:text-[#F4F4F5] dark:focus:border-[#818CF8]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about an internship, collaboration, or project..."
                  className="w-full resize-y rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-4 py-2.5 text-sm text-[#111111] placeholder:text-[#6B6B6B]/70 focus:border-[#4F46E5] focus:bg-white focus:outline-none dark:border-[#26262A] dark:bg-[#0B0B0C] dark:text-[#F4F4F5] dark:focus:border-[#818CF8]"
                />
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === "warning" && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
              </button>
            </form>
          </div>
        </BentoMotion>

        <BentoMotion index={1} className="lg:col-span-2">
          <div className="bento-tile-tint flex h-full flex-col justify-between">
            <div>
              <p className="mono-label text-[#4F46E5] dark:text-[#A5B4FC]">Direct Channels</p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F5]">
                Let&apos;s build something useful.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#404040] dark:text-[#D4D4D8]">
                I&apos;m currently open to software engineering and AI/ML internships, hackathon
                collaborations, and full-stack product engineering work.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${email}`}
                className="flex items-center justify-between rounded-2xl border border-[#C7D2FE] bg-white px-4 py-3.5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#4F46E5] dark:border-[#312E81] dark:bg-[#151517] dark:text-[#F4F4F5] dark:hover:border-[#818CF8]"
              >
                <span className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#4F46E5] dark:text-[#A5B4FC]" aria-hidden="true" />
                  <span>{email}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#6B6B6B]" aria-hidden="true" />
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#C7D2FE] bg-white px-4 py-3.5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#4F46E5] dark:border-[#312E81] dark:bg-[#151517] dark:text-[#F4F4F5] dark:hover:border-[#818CF8]"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-[#4F46E5] dark:text-[#A5B4FC]" aria-hidden="true" />
                  <span>GitHub Profile</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#6B6B6B]" aria-hidden="true" />
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#C7D2FE] bg-white px-4 py-3.5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#4F46E5] dark:border-[#312E81] dark:bg-[#151517] dark:text-[#F4F4F5] dark:hover:border-[#818CF8]"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-[#4F46E5] dark:text-[#A5B4FC]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#6B6B6B]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </BentoMotion>
      </div>
    </section>
  );
}
