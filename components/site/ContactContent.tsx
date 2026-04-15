"use client";

import { FormEvent, useState } from "react";
import AnimatedReveal from "@/components/site/AnimatedReveal";
import SectionTitle from "@/components/site/SectionTitle";
import { contactInfo } from "@/components/site/siteData";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactContent() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string>("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message || "Unable to send message right now.");
      }

      setFeedback("Your request has been submitted. Our team will contact you shortly.");
      setFormState(initialState);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to submit request.";
      setFeedback(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-7xl space-y-8 px-4 py-8 md:px-8 md:py-10">
      <SectionTitle
        eyebrow="Contact"
        title="Let us design the right IT roadmap for your business"
        description="Share your requirement and our team will reach out with a customized proposal."
      />

      <div className="grid gap-6 md:grid-cols-2">
        <AnimatedReveal className="glass-card p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block space-y-2">
              <span className="text-sm text-slate-200">Name</span>
              <input
                required
                value={formState.name}
                onChange={(event) => setFormState((prev) => ({ ...prev, name: event.target.value }))}
                className="w-full rounded-xl border border-white/20 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm text-slate-200">Email</span>
              <input
                required
                type="email"
                value={formState.email}
                onChange={(event) => setFormState((prev) => ({ ...prev, email: event.target.value }))}
                className="w-full rounded-xl border border-white/20 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm text-slate-200">Phone</span>
              <input
                required
                value={formState.phone}
                onChange={(event) => setFormState((prev) => ({ ...prev, phone: event.target.value }))}
                className="w-full rounded-xl border border-white/20 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm text-slate-200">Message</span>
              <textarea
                required
                value={formState.message}
                onChange={(event) => setFormState((prev) => ({ ...prev, message: event.target.value }))}
                rows={5}
                className="w-full rounded-xl border border-white/20 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
              />
            </label>

            <button type="submit" disabled={submitting} className="button-primary disabled:opacity-70">
              {submitting ? "Sending..." : "Send Message"}
            </button>
            {feedback ? <p className="text-sm text-cyan-100">{feedback}</p> : null}
          </form>
        </AnimatedReveal>

        <AnimatedReveal delay={0.06} className="space-y-5">
          <div className="glass-card space-y-3 p-6 md:p-8">
            <h3 className="text-xl font-semibold text-white">Contact Details</h3>
            <p className="text-sm text-slate-300">{contactInfo.address}</p>
            <p className="text-sm text-slate-300">{contactInfo.phone}</p>
            <p className="text-sm text-slate-300">{contactInfo.email}</p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/15">
            <iframe
              title="Noida Office Map"
              src={contactInfo.mapUrl}
              className="h-[320px] w-full"
              loading="lazy"
            />
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
