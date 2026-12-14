"use client";
import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/contexts/LanguageContext";

export default function ContactForm() {
  const { t } = useLang();
  const f = t.studio.form;
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [privacyError, setPrivacyError] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!privacyAccepted) {
      setPrivacyError(true);
      return;
    }
    setPrivacyError(false);
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/xlgzovyz", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
        setPrivacyAccepted(false);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div id="contact" className="px-8 md:px-14 py-14 bg-[#f3eee6] text-black">
      <p className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-black mb-10">
        <span className="w-6 h-px bg-[#ff1e40] inline-block" />
        {f.title}
      </p>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Name + Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <label className="block">
            <span className="text-[10px] uppercase tracking-widest text-neutral-600 block mb-2">{f.name}</span>
            <input
              name="name"
              type="text"
              required
              placeholder={f.namePlaceholder}
              className="w-full bg-transparent border-b border-black/40 pb-2 text-black placeholder:text-neutral-400 focus:outline-none focus:border-rose-500 transition"
            />
          </label>
          <label className="block">
            <span className="text-[10px] uppercase tracking-widest text-neutral-600 block mb-2">{f.email}</span>
            <input
              name="email"
              type="email"
              required
              placeholder={f.emailPlaceholder}
              className="w-full bg-transparent border-b border-black/40 pb-2 text-black placeholder:text-neutral-400 focus:outline-none focus:border-rose-500 transition"
            />
          </label>
        </div>

        {/* Project type */}
        <label className="block">
          <span className="text-[10px] uppercase tracking-widest text-neutral-600 block mb-2">{f.type}</span>
          <div className="relative">
            <select
              name="service"
              defaultValue={f.typeClient}
              className="w-full bg-transparent border-b border-black/40 pb-2 text-black appearance-none focus:outline-none focus:border-rose-500 transition cursor-pointer"
            >
              <option value="" disabled className="bg-[#f3eee6] text-black">{f.typeDefault}</option>
              <option value={f.typeClient} className="bg-[#f3eee6] text-black">{f.typeClient}</option>
              <option value={f.typeCareer} className="bg-[#f3eee6] text-black">{f.typeCareer}</option>
              <option value={f.typeCollaboration} className="bg-[#f3eee6] text-black">{f.typeCollaboration}</option>
              <option value={f.typeOther} className="bg-[#f3eee6] text-black">{f.typeOther}</option>
            </select>
            <span className="pointer-events-none absolute right-0 bottom-2.5 text-neutral-600">▾</span>
          </div>
        </label>

        {/* Message */}
        <label className="block">
          <span className="text-[10px] uppercase tracking-widest text-neutral-600 block mb-2">{f.message}</span>
          <textarea
            name="message"
            required
            rows={3}
            placeholder={f.messagePlaceholder}
            className="w-full bg-transparent border-b border-black/40 pb-2 text-black placeholder:text-neutral-400 focus:outline-none focus:border-rose-500 transition resize-none"
          />
        </label>

        {/* Privacy consent */}
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={privacyAccepted}
            onChange={(e) => {
              setPrivacyAccepted(e.target.checked);
              if (e.target.checked) setPrivacyError(false);
            }}
            className="mt-0.5 accent-rose-500"
          />
          <span className="text-xs text-neutral-700 leading-relaxed">
            {f.privacyConsent}{" "}
            <Link
              href="/legal/privacidad"
              className="text-black font-semibold underline underline-offset-4 hover:text-rose-500"
            >
              {f.privacyLink}
            </Link>
            .
          </span>
        </label>
        {privacyError && (
          <p className="text-xs text-rose-500 font-semibold -mt-6">{f.privacyRequired}</p>
        )}

        {/* Submit */}
        <div>
          <button
            type="submit"
            disabled={status === "sending" || status === "sent"}
            className="bg-[#ff1e40] border border-[#ff1e40] text-white text-xs uppercase tracking-widest font-semibold px-6 py-3 hover:bg-black hover:border-black transition disabled:opacity-50"
          >
            {status === "sending" ? f.sending : status === "sent" ? f.sent : f.send}
          </button>
          {status === "error" && (
            <p className="mt-3 text-xs text-rose-500 font-semibold">{f.error}</p>
          )}
        </div>
      </form>
      <p className="mt-10 text-xs text-neutral-600 leading-relaxed">
        {f.fallback.split(/(hi@natatelevision\.com|\+34 619 92 63 11)/).map((part, i) => {
          if (part === "hi@natatelevision.com") {
            return (
              <a key={i} href="mailto:hi@natatelevision.com"
                className="text-black font-semibold text-sm tracking-wide hover:text-rose-500 transition"
              >
                hi@natatelevision.com
              </a>
            );
          }
          if (part === "+34 619 92 63 11") {
            return (
              <a key={i} href="tel:+34619926311"
                className="text-black font-semibold text-sm tracking-wide hover:text-rose-500 transition"
              >
                +34 619 92 63 11
              </a>
            );
          }
          return part;
        })}
      </p>
    </div>
  );
}
