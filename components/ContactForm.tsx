"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { site } from "@/lib/site";

const field =
  "w-full rounded-md border border-sandal-200 bg-sandal-50 px-4 py-3.5 text-ink outline-none transition placeholder:text-muted/60 focus:border-saffron-500 focus:bg-white focus:ring-4 focus:ring-saffron-500/10";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `${f.get("topic")} enquiry from ${f.get("name")}`;
    const body = [
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      `Email: ${f.get("email")}`,
      `Topic: ${f.get("topic")}`,
      "",
      `${f.get("message")}`,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="sm:col-span-1">
        <span className="mb-1.5 block text-sm font-semibold text-maroon-900">Parent / Your name</span>
        <input name="name" required className={field} placeholder="Full name" />
      </label>
      <label>
        <span className="mb-1.5 block text-sm font-semibold text-maroon-900">Phone</span>
        <input name="phone" type="tel" required className={field} placeholder="+91" />
      </label>
      <label>
        <span className="mb-1.5 block text-sm font-semibold text-maroon-900">Email</span>
        <input name="email" type="email" className={field} placeholder="you@example.com" />
      </label>
      <label>
        <span className="mb-1.5 block text-sm font-semibold text-maroon-900">Topic</span>
        <select name="topic" className={field} defaultValue="Admission">
          <option>Admission</option>
          <option>Fees</option>
          <option>Transport</option>
          <option>Campus Visit</option>
          <option>Feedback</option>
          <option>Other</option>
        </select>
      </label>
      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-sm font-semibold text-maroon-900">Message</span>
        <textarea name="message" required rows={5} className={field} placeholder="How can we help you?" />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron-500 to-saffron-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-saffron-500/30 transition hover:-translate-y-0.5"
        >
          Send Enquiry <Send className="h-4 w-4" />
        </button>
        {sent && <span className="text-sm text-ganga-600">Your email app should open with your message ready to send.</span>}
      </div>
    </form>
  );
}
