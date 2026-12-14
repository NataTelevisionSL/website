"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import HeroVideo from "@/components/HeroVideo";
import WorkCard from "@/components/WorkCard";
import ClientsTicker from "@/components/ClientsTicker";
import ContactForm from "@/components/ContactForm";
import SectionLink from "@/components/SectionLink";
import { WORKS, SERVICES, type Service } from "@/data/works";
import { TEAM } from "@/data/team";
import { useLang } from "@/contexts/LanguageContext";
import { useCookieConsent } from "@/contexts/CookieConsentContext";

export type HomeSection = "works" | "studio" | "contact";

export default function HomePage({ initialSection }: { initialSection?: HomeSection }) {
  const { t } = useLang();
  const { openSettings } = useCookieConsent();
  // Service filter above the works grid; null = all projects.
  const [filter, setFilter] = useState<Service | null>(null);
  const works = filter ? WORKS.filter((w) => w.services.includes(filter)) : WORKS;

  useEffect(() => {
    if (!initialSection) return;
    const scroll = () => {
      document.getElementById(initialSection)?.scrollIntoView({ behavior: "auto", block: "start" });
    };
    // Wait a frame so layout (and sticky nav) is ready
    requestAnimationFrame(scroll);
  }, [initialSection]);

  return (
    <main>
      {/* HERO */}
      <h1 className="fixed top-8 left-1/2 -translate-x-1/2 z-[50] hidden md:block text-xs md:text-sm lg:text-base text-white text-center whitespace-nowrap">
        {t.tagline}
      </h1>
      <section className="relative h-screen">
        <HeroVideo
          desktopSrc="/video/reel-desktop.mp4"
          mobileSrc="/video/reel-mobile.mp4"
          desktopPoster="/img/posters/reel-desktop.jpg"
          mobilePoster="/img/posters/reel-mobile.jpg"
          vimeoId="1201398283"
        />
        {/* SCROLL INDICATOR */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[30] flex flex-col items-center gap-1 text-rose-500 pointer-events-none select-none">
          <svg width="28" height="44" viewBox="0 0 28 44" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="1" width="26" height="38" rx="13" stroke="currentColor" strokeWidth="1.5"/>
            <rect x="12.5" y="8" width="3" height="7" rx="1.5" fill="currentColor">
              <animate attributeName="y" values="8;14;8" dur="1.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0;1" dur="1.5s" repeatCount="indefinite" />
            </rect>
          </svg>
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg" style={{opacity: 0.8}}>
            <path d="M1 1l7 7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg" style={{opacity: 0.4}}>
            <path d="M1 1l7 7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </section>

      {/* CLIENTS TICKER */}
      <ClientsTicker />

      {/* SERVICE FILTERS: the hashtags double as the list of services */}
      <nav
        aria-label="Filter projects"
        className="flex flex-wrap justify-center gap-x-6 gap-y-3 md:gap-x-10 px-6 py-6 md:py-8 bg-black border-b border-neutral-800"
      >
        {[null, ...SERVICES].map((s) => {
          const active = filter === s;
          const count = s ? WORKS.filter((w) => w.services.includes(s)).length : WORKS.length;
          return (
            <button
              key={s ?? "all"}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(active ? null : s)}
              className={`text-sm md:text-lg font-bold tracking-wide transition ${
                active ? "text-rose-500" : "text-neutral-400 hover:text-white"
              }`}
            >
              {s ? `#${s.replace(/\s+/g, "")}` : `#${t.studio.filterAll}`}
              <sup className="ml-1 text-[10px] md:text-xs font-medium opacity-60">{count}</sup>
            </button>
          );
        })}
      </nav>

      {/* WORKS */}
      <section id="works" className="grid grid-cols-1 md:grid-cols-2">
        {works.map((w, i) => {
          const isLarge = i % 3 === 0;
          const isAlone = !isLarge && i % 3 === 1 && i === works.length - 1;
          return (
            <div key={w.id} className={isLarge || isAlone ? "md:col-span-2" : ""}>
              <div className={isAlone ? "md:w-1/2 md:mx-auto" : ""}>
                <WorkCard work={w} large={isLarge} />
              </div>
            </div>
          );
        })}
      </section>

      {/* STUDIO */}
      <section id="studio" className="text-white">

        {/* Top: headline full width */}
        <div className="flex flex-col justify-center px-8 md:px-14 py-16 bg-[#ff1e40]">
          <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/80 mb-8">
            <span className="w-6 h-px bg-black inline-block" />
            {t.studio.label}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 items-stretch">
            {/* Headline at the top, description at the bottom: fills the column next to the photo on wide screens. */}
            {/* Headline size follows the column width so "POST-PRODUCCIÓN" never breaks at its hyphen. */}
            <div className="flex flex-col justify-between">
              <div>
              <h2 className="text-[clamp(2rem,calc((100vw-4rem)/7.4),3.75rem)] lg:text-[clamp(3rem,calc((50vw-5.5rem)/10.2),7rem)] font-black uppercase leading-none mb-2">
                {t.studio.h1}
              </h2>
              <h2 className="text-[clamp(2rem,calc((100vw-4rem)/7.4),3.75rem)] lg:text-[clamp(3rem,calc((50vw-5.5rem)/10.2),7rem)] font-black uppercase leading-none mb-2 text-black">
                {t.studio.h1accent}
              </h2>
              <h2 className="text-[clamp(2rem,calc((100vw-4rem)/7.4),3.75rem)] lg:text-[clamp(3rem,calc((50vw-5.5rem)/10.2),7rem)] font-black uppercase leading-none mb-8">
                {t.studio.h1end}
              </h2>
              </div>
              <p className="text-base md:text-lg xl:text-xl 2xl:text-2xl text-white/90 leading-relaxed max-w-[40ch] lg:max-w-[38ch]">
                {t.studio.description}
              </p>
            </div>
            <div className="mt-8 lg:mt-0">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/img/team.jpg"
                  alt="Nata Television team"
                  className="w-full h-full object-cover grayscale"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Team members grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-neutral-800">
          {TEAM.map((member, i) => (
            <div
              key={i}
              className="px-6 py-8 border-b md:border-b-0 border-neutral-800 border-r last:border-r-0 even:border-r-0 md:even:border-r"
            >
              <h3 className="text-xl font-bold mb-2 uppercase tracking-wide">{member.name}</h3>
              <div className="mb-3">
                {member.roles.map((r) => (
                  <p key={r} className="text-[11px] text-rose-400 uppercase tracking-widest font-semibold leading-tight">
                    {r}
                  </p>
                ))}
              </div>
              {member.refs && (
                <p className="text-[11px] text-neutral-500 mb-5 leading-snug">{member.refs}</p>
              )}
              <div className="flex flex-col gap-2">
                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center gap-2 text-xs border border-neutral-700 px-3 py-1.5 hover:border-rose-500 hover:text-rose-400 transition w-fit"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>
                    {member.email}
                  </a>
                )}
                {member.instagram && (
                  <a
                    href={`https://www.instagram.com/${member.instagram.replace("@", "")}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs border border-neutral-700 px-3 py-1.5 hover:border-rose-500 hover:text-rose-400 transition w-fit"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
                    {member.instagram}
                  </a>
                )}
                {member.linkedin && (
                  <a
                    href={member.linkedin.startsWith("http") ? member.linkedin : `https://${member.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs border border-neutral-700 px-3 py-1.5 hover:border-rose-500 hover:text-rose-400 transition w-fit"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                    LinkedIn
                  </a>
                )}
                {member.reel && (
                  <a
                    href={member.reel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs border border-neutral-700 px-3 py-1.5 hover:border-rose-500 hover:text-rose-400 transition w-fit"
                  >
                    ▶ Reel
                  </a>
                )}
                {member.imdb && (
                  <a
                    href={member.imdb}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs border border-neutral-700 px-3 py-1.5 hover:border-rose-500 hover:text-rose-400 transition w-fit"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="3" fill="currentColor" opacity="0.15"/><text x="2" y="17" fontSize="11" fontWeight="bold" fill="currentColor">IMDb</text></svg>
                    IMDb
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Contact form */}
        <ContactForm />

        {/* Footer */}
        <footer className="border-t border-b border-neutral-800 grid grid-cols-1 sm:grid-cols-3 gap-0 text-sm">
          <div className="px-8 py-10 border-b sm:border-b-0 sm:border-r border-neutral-800">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-3">{t.studio.location}</h2>
            <a
              href="https://maps.app.goo.gl/LFu9RKNHmMJRV9tU8"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-60 hover:opacity-100 hover:text-rose-400 transition underline underline-offset-4"
            >
              {t.studio.locationText}
            </a>
          </div>
          <div className="px-8 py-10 border-b sm:border-b-0 sm:border-r border-neutral-800">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-3">{t.studio.follow}</h2>
            <ul className="space-y-1">
              {[
                { name: "Instagram", href: "https://www.instagram.com/natatelevision/" },
                { name: "LinkedIn", href: "https://www.linkedin.com/company/nata-television/" },
              ].map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-rose-400 hover:underline underline-offset-4">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="px-8 py-10">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-3">{t.studio.sections}</h2>
            <ul className="space-y-1">
              <li>
                <SectionLink href="/works" section="works" className="text-rose-400 hover:underline underline-offset-4">
                  {t.nav.works}
                </SectionLink>
              </li>
              <li>
                <SectionLink href="/studio" section="studio" className="text-rose-400 hover:underline underline-offset-4">
                  {t.nav.studio}
                </SectionLink>
              </li>
              <li>
                <SectionLink href="/contact" section="contact" className="text-rose-400 hover:underline underline-offset-4">
                  {t.studio.contact}
                </SectionLink>
              </li>
            </ul>
          </div>
        </footer>

        <div className="bg-[#ff1e40] px-8 md:px-14 py-6 flex flex-wrap gap-x-6 gap-y-2 text-[10px] uppercase tracking-widest text-white/70 border-b border-white/30">
          <Link href="/legal/aviso-legal" className="hover:text-black transition">
            {t.legal.notice}
          </Link>
          <Link href="/legal/privacidad" className="hover:text-black transition">
            {t.legal.privacy}
          </Link>
          <Link href="/legal/cookies" className="hover:text-black transition">
            {t.legal.cookies}
          </Link>
          <button
            type="button"
            onClick={openSettings}
            className="hover:text-black transition uppercase tracking-widest"
          >
            {t.legal.cookieSettings}
          </button>
        </div>

      </section>
    </main>
  );
}
