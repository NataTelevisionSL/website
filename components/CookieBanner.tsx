"use client";
import Link from "next/link";
import { useCookieConsent } from "@/contexts/CookieConsentContext";
import { useLang } from "@/contexts/LanguageContext";

export default function CookieBanner() {
  const { t } = useLang();
  const { settingsOpen, accept, reject } = useCookieConsent();
  const c = t.cookies;

  if (!settingsOpen) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[10000] p-4 md:p-6 pointer-events-none"
      role="dialog"
      aria-label={c.title}
    >
      <div className="mx-auto max-w-3xl pointer-events-auto border border-black/20 bg-[#ff1e40] shadow-[0_10px_40px_rgba(0,0,0,0.5)] px-5 py-5 md:px-7 md:py-6">
        <p className="text-xs uppercase tracking-widest text-black font-bold mb-3">{c.title}</p>
        <p className="text-sm text-black leading-relaxed mb-5">
          {c.body}{" "}
          <Link href="/legal/cookies" className="text-black underline underline-offset-4">
            {c.policyLink}
          </Link>
          .
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={accept}
            className="border border-black bg-black text-white text-xs uppercase tracking-widest px-5 py-2.5 hover:bg-white hover:text-black hover:border-white transition"
          >
            {c.accept}
          </button>
          <button
            type="button"
            onClick={reject}
            className="border border-black text-black text-xs uppercase tracking-widest px-5 py-2.5 hover:bg-black hover:text-white transition"
          >
            {c.reject}
          </button>
        </div>
      </div>
    </div>
  );
}
