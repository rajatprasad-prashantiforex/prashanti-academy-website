"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

const DISMISS_KEY = "pa_webinar_promo_dismissed_at";
const REOPEN_AFTER_MS = 60 * 1000;

function isWebinarRoute(pathname: string | null | undefined) {
  if (!pathname) return false;
  return pathname === "/webinar" || pathname.startsWith("/webinar/");
}

export default function WebinarPromoPopup() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const reopenTimerRef = useRef<number | null>(null);
  const onWebinar = isWebinarRoute(pathname);

  useEffect(() => {
    if (onWebinar) {
      setOpen(false);
      if (reopenTimerRef.current !== null) {
        window.clearTimeout(reopenTimerRef.current);
        reopenTimerRef.current = null;
      }
      return;
    }

    if (typeof window === "undefined") return;

    let initialTimer: number | null = null;
    let triggered = false;

    const showPopup = () => {
      if (triggered || isWebinarRoute(window.location.pathname)) return;
      triggered = true;
      setOpen(true);
    };

    const onScroll = () => {
      if (window.scrollY > 250) {
        showPopup();
      }
    };

    const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || "0");
    const elapsed = Date.now() - dismissedAt;

    if (dismissedAt > 0 && elapsed < REOPEN_AFTER_MS) {
      initialTimer = window.setTimeout(showPopup, REOPEN_AFTER_MS - elapsed);
    } else {
      initialTimer = window.setTimeout(showPopup, 5000);
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      if (initialTimer !== null) window.clearTimeout(initialTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [onWebinar]);

  useEffect(() => {
    return () => {
      if (reopenTimerRef.current !== null) {
        window.clearTimeout(reopenTimerRef.current);
      }
    };
  }, []);

  const handleClose = () => {
    setOpen(false);
    localStorage.setItem(DISMISS_KEY, String(Date.now()));

    if (reopenTimerRef.current !== null) {
      window.clearTimeout(reopenTimerRef.current);
      reopenTimerRef.current = null;
    }

    if (isWebinarRoute(window.location.pathname)) return;

    reopenTimerRef.current = window.setTimeout(() => {
      if (!isWebinarRoute(window.location.pathname)) {
        setOpen(true);
      }
    }, REOPEN_AFTER_MS);
  };

  useEffect(() => {
    if (!open || onWebinar) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onWebinar]);

  if (onWebinar || !open) return null;

  const handleRedirect = () => {
    setOpen(false);
    if (reopenTimerRef.current !== null) {
      window.clearTimeout(reopenTimerRef.current);
      reopenTimerRef.current = null;
    }
    router.push("/webinar/stock-market-analysis");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080128]/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="webinar-promo-title"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-[460px] overflow-hidden rounded-[1.75rem] border border-[#e3dec8] bg-[#FDFCF5] text-[#080128] shadow-[0_24px_65px_rgba(8,1,40,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-[#DBBE2C]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-52 w-52 rounded-full bg-[#080128]/10 blur-3xl" />

        <button
          type="button"
          onClick={handleClose}
          aria-label="Close popup"
          className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-[#dfd9c1] bg-white/80 text-[#080128]/70 transition hover:bg-white hover:text-[#080128] cursor-pointer"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative px-6 pt-6 pb-6">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <img
                src="https://rajatprasad.com/wp-content/uploads/2026/11/Section4_Image2-788x1024.png"
                alt="Rajat Prasad"
                className="h-24 w-20 rounded-2xl border-2 border-[#DBBE2C] bg-[#f3efe0] object-cover object-top shadow-md"
              />
            </div>

            <div className="min-w-0 pr-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#927F1D]/30 bg-[#DBBE2C]/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#7d6c17]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-600" />
                </span>
                Upcoming Live Webinar
              </span>

              <h3
                id="webinar-promo-title"
                className="mt-2 text-xl font-extrabold leading-tight text-[#080128]"
              >
                Stock Market Analysis{" "}
                <span className="text-[#927F1D]">Live</span>
              </h3>

              <p className="mt-1 text-xs text-slate-600">
                By <strong className="text-[#080128]">Rajat Prasad</strong> • 25+ Yrs Exp.
              </p>
            </div>
          </div>

          <p className="mt-4 text-[13px] leading-relaxed text-slate-700">
            Stop guessing on tips. Learn candlesticks, trends, AI screeners, and live chart reading in one practical session with open Q&amp;A.
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl border border-[#e3dec8] bg-white py-2.5 px-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500">
                Date
              </span>
              <span className="mt-0.5 block text-xs font-bold text-[#080128]">
                3 Jan 2027
              </span>
            </div>
            <div className="rounded-xl border border-[#e3dec8] bg-white py-2.5 px-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500">
                Time
              </span>
              <span className="mt-0.5 block text-xs font-bold text-[#080128]">
                11:00 AM IST
              </span>
            </div>
            <div className="rounded-xl border border-[#DBBE2C]/60 bg-[#DBBE2C]/15 py-2.5 px-2">
              <span className="block text-[10px] uppercase tracking-wider text-[#7d6c17]">
                Fee
              </span>
              <span className="mt-0.5 block text-xs font-extrabold text-[#927F1D]">
                ₹99 Only
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-3 text-[11px] text-slate-600">
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#927F1D]" />
              Live on Zoom
            </span>
            
          </div>

          <button
            type="button"
            onClick={handleRedirect}
            className="group mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#080128] px-5 py-3.5 text-sm font-extrabold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-[#140752] cursor-pointer"
          >
            Register Now
            <ArrowRight width={16} height={16}/>
          </button>

          <button
            type="button"
            onClick={handleClose}
            className="mt-2.5 w-full py-1.5 text-xs font-medium text-slate-500 transition hover:text-[#080128] cursor-pointer"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
