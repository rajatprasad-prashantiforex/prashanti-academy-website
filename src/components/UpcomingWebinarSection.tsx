"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function UpcomingWebinarSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#060020] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="pointer-events-none absolute -top-28 -left-28 h-96 w-96 rounded-full bg-[#DBBE2C]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-[420px] w-[420px] rounded-full bg-[#3b28cc]/30 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#927F1D]/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 text-white">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DBBE2C]/50 bg-[#DBBE2C]/15 px-4 py-1.5 shadow-[0_0_24px_rgba(219,190,44,0.22)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-80" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
              </span>
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] text-[#DBBE2C]">
                Upcoming Live Webinar
              </span>
            </div>

            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.15] tracking-tight">
              Learn How to Read{" "}
              <span className="bg-gradient-to-r from-[#f3de6d] via-[#DBBE2C] to-[#b59c21] bg-clip-text text-transparent">
                Stock Market Charts
              </span>{" "}
              On Your Own
            </h2>

            <p className="mt-4 text-sm sm:text-base lg:text-[17px] text-slate-300 max-w-2xl leading-relaxed">
              Learn directly from <strong className="text-white">Rajat Prasad</strong> (former bank treasury head, 25+ years) how to read charts, spot trends, use AI screeners, and plan a balanced portfolio—followed by live Q&amp;A.
            </p>

            <div className="mt-7 grid grid-cols-3 gap-3 max-w-lg">
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md px-3.5 py-3">
                <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-400">
                  Date
                </span>
                <span className="mt-0.5 block text-xs sm:text-sm font-bold text-white">
                  Sun, 3 Jan 2027
                </span>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md px-3.5 py-3">
                <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-400">
                  Time
                </span>
                <span className="mt-0.5 block text-xs sm:text-sm font-bold text-white">
                  11:00 AM IST
                </span>
              </div>
              <div className="rounded-2xl border border-[#DBBE2C]/50 bg-[#DBBE2C]/15 backdrop-blur-md px-3.5 py-3 shadow-[0_0_20px_rgba(219,190,44,0.12)]">
                <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider text-amber-200">
                  Seat Fee
                </span>
                <span className="mt-0.5 block text-xs sm:text-sm font-extrabold text-[#DBBE2C]">
                  ₹99 Only
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/webinar/stock-market-analysis"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#DBBE2C] to-[#9e881a] hover:from-[#e5ca3e] hover:to-[#b39a1e] px-8 py-4 text-sm sm:text-base font-extrabold text-[#080128] shadow-[0_10px_30px_rgba(219,190,44,0.28)] transition duration-200 hover:-translate-y-0.5"
              >
                Book My Seat for ₹99
                <span className="transition-transform group-hover:translate-x-1"> <ArrowRight width={16} height={16}/></span>
              </Link>
              <div className="flex flex-col text-xs text-slate-300">
                <span className="font-semibold text-white">Live on Zoom</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
              <div className="pointer-events-none absolute -inset-3 rounded-[2rem]  blur-xl" />

              <div className="relative overflow-hidden rounded-3xl border border-[#DBBE2C]/40 bg-gradient-to-b from-[#1e1466] via-[#0f083b] to-[#060020] shadow-2xl">
                <img
                  src="https://rajatprasad.com/wp-content/uploads/2026/11/Section4_Image2-788x1024.png"
                  alt="Rajat Prasad"
                  className="w-full h-[380px] sm:h-[430px] object-cover object-top"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#060020] via-[#060020]/90 to-transparent px-5 pt-12 pb-5">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-lg font-extrabold text-white">Rajat Prasad</p>
                      <p className="text-xs font-medium text-[#DBBE2C]">
                        Certified Treasury Manager
                      </p>
                    </div>
                    <span className="rounded-lg border border-white/15 bg-white/10 backdrop-blur-sm px-2.5 py-1 text-[11px] font-bold text-white">
                      25+ Yrs Exp.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
