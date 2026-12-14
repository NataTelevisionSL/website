"use client";
import { useEffect, useRef, useState } from "react";
import VimeoBackground from "@/components/VimeoBackground";

type Props = {
  /** Self-hosted loops in /public: start almost instantly, no player to download. */
  desktopSrc: string;
  mobileSrc: string;
  desktopPoster: string;
  mobilePoster: string;
  /** Used only if the local file fails to load. */
  vimeoId: string;
};

// Portrait screens get the 9:16 crop.
const PORTRAIT = "(max-aspect-ratio: 1/1)";

export default function HeroVideo({ desktopSrc, mobileSrc, desktopPoster, mobilePoster, vimeoId }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    let signaled = false;
    const markReady = () => {
      setReady(true);
      if (signaled) return;
      signaled = true;
      window.dispatchEvent(new Event("nata:hero-ready"));
    };
    const fail = () => setFailed(true);

    // The video autoplays from the server HTML, so in some browsers (Firefox) it is
    // already playing - or has already failed - before React attaches handlers.
    // Listen natively and also check the state it is in right now.
    v.addEventListener("playing", markReady);
    v.addEventListener("timeupdate", markReady, { once: true });
    v.addEventListener("error", fail);
    const lastSource = v.querySelector("source:last-of-type");
    lastSource?.addEventListener("error", fail);

    if (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) fail();
    else if (!v.paused && v.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) markReady();

    // React does not render `muted` as an attribute; iOS needs it set before play().
    v.muted = true;
    v.play().catch(() => {
      // Autoplay refused (e.g. iOS Low Power Mode): poster stays, don't hold the splash.
      window.dispatchEvent(new Event("nata:hero-ready"));
    });

    return () => {
      v.removeEventListener("playing", markReady);
      v.removeEventListener("timeupdate", markReady);
      v.removeEventListener("error", fail);
      lastSource?.removeEventListener("error", fail);
    };
  }, []);

  if (failed) return <VimeoBackground id={vimeoId} poster={desktopPoster} />;

  return (
    <div className="vimeo-cover relative bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={desktopPoster}
        aria-hidden="true"
      >
        <source src={mobileSrc} type="video/mp4" media={PORTRAIT} />
        <source src={desktopSrc} type="video/mp4" />
      </video>

      <picture
        className={`absolute inset-0 transition-opacity duration-500 ${ready ? "opacity-0 pointer-events-none" : "opacity-100"}`}
        aria-hidden="true"
      >
        <source srcSet={mobilePoster} media={PORTRAIT} />
        <img src={desktopPoster} alt="" className="w-full h-full object-cover" fetchPriority="high" />
      </picture>

    </div>
  );
}
