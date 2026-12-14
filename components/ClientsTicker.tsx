"use client";
import { useLang } from "@/contexts/LanguageContext";

// Logos live in /public/img/clients. They are shown in white, whatever their colour.
// `tall`: compact emblems (Moritz) need more height to look as big as wordmarks.
const CLIENTS: { name: string; logo: string; tall?: boolean }[] = [
  { name: "Oakley", logo: "/img/clients/oakley.svg" },
  { name: "Wilson", logo: "/img/clients/wilson.svg" },
  { name: "Trex", logo: "/img/clients/trex.svg" },
  { name: "Moritz", logo: "/img/clients/moritz.png", tall: true },
];

export default function ClientsTicker() {
  const { t } = useLang();
  // Even number of copies: the animation shifts by half, so the loop is seamless.
  const repeated = [...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS];

  return (
    <div className="overflow-hidden bg-black border-y border-neutral-800 select-none">
      <p className="px-8 pt-8 pb-4 text-xs uppercase tracking-widest text-neutral-500 flex items-center gap-2">
        <span className="w-6 h-px bg-rose-500 inline-block" />
        {t.studio.clientsLabel}
      </p>
      <div className="flex items-center whitespace-nowrap animate-ticker pt-6 pb-12 md:pt-8 md:pb-16">
        {repeated.map((c, i) => (
          <span key={i} className="inline-flex items-center shrink-0 px-10 md:px-16">
            <img
              src={c.logo}
              alt={i < CLIENTS.length ? c.name : ""}
              aria-hidden={i >= CLIENTS.length}
              className={`${c.tall ? "h-14 md:h-20" : "h-8 md:h-12"} w-auto max-w-[180px] md:max-w-[240px] object-contain opacity-80 brightness-0 invert`}
              draggable={false}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
