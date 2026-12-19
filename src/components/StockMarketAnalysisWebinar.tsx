"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";
import { usePathname, useRouter } from "next/navigation";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    ZPayments?: any;
  }
}

interface SeatFormState {
  name: string;
  email: string;
  phone: string;
}

const META_PIXEL_ID = "1133832640352831";

const AGENDA_MODULES = [
  {
    title: "Stock market foundations",
    description:
      "How markets work, market indices, risk and return, and the difference between analysis and speculation.",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
        />
      </svg>
    ),
  },
  {
    title: "Fundamental stock analysis by AI",
    description:
      "Leveraging AI tools for financial analysis, data interpretation, and actionable insights.",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    title: "Technical analysis",
    description:
      "Reading price charts, identifying trends and support/resistance, where to buy, where to sell and understanding the indicators.",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"
        />
      </svg>
    ),
  },
  {
    title: "Investment products explained",
    description:
      "What are mutual funds? What are the different types of mutual funds, and how can one identify and select the best mutual funds for investment?",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 9.563C9 9.252 9.252 9 9.563 9h4.874c.311 0 .563.252.563.563v4.874c0 .311-.252.563-.563.563H9.564A.562.562 0 019 14.437V9.564z"
        />
      </svg>
    ),
  },
  {
    title: "Portfolio and global market essentials",
    description:
      "Diversification, asset allocation, rebalancing, international market exposure and currency risk.",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
        />
      </svg>
    ),
  },
  {
    title: "Introduction to algorithmic trading",
    description:
      "What trading rules, backtesting and broker APIs mean; an overview rather than hands-on implementation.",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
        />
      </svg>
    ),
  },
];

export default function StockMarketAnalysisWebinar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [form, setForm] = useState<SeatFormState>({
    name: "",
    email: "",
    phone: "",
  });
  const [submittedData, setSubmittedData] = useState<SeatFormState | null>(
    null,
  );
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
  const sendVisitEvents = () => {
    if (typeof window.fbq !== "function") return false;

    window.fbq("track", "PageView");
    window.fbq("track", "ViewContent", {
      content_name: "Stock Market Analysis Webinar",
      content_category: "Webinar",
      content_ids: ["stock-market-analysis-webinar"],
      content_type: "product",
      value: 99.0,
      currency: "INR",
    });
    return true;
  };

  if (sendVisitEvents()) return;

  let attempts = 0;
  const timer = window.setInterval(() => {
    attempts += 1;
    if (sendVisitEvents() || attempts >= 25) {
      window.clearInterval(timer);
    }
  }, 200);

  return () => window.clearInterval(timer);
}, [pathname]);

//   useEffect(() => {
//     window.fbq?.("track", "ViewContent", {
//       content_name: "Stock Market Analysis Webinar",
//       content_category: "Webinar",
//       content_ids: ["stock-market-analysis-webinar"],
//       content_type: "product",
//       value: 99.0,
//       currency: "INR",
//     });
//   }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsModalOpen(false);
    }
    if (isModalOpen) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  function openBookingModal() {
    setErrorMsg("");
    setIsModalOpen(true);
  }

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setErrorMsg(
        "Please fill in your name, email address, and WhatsApp number.",
      );
      return;
    }

    setErrorMsg("");
    setIsProcessing(true);

    try {
      const res = await fetch("/api/webinar/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const sessionData = await res.json();

      if (!res.ok || !sessionData.payments_session_id) {
        throw new Error(sessionData.error || "Failed to initialize payment.");
      }

      const ZPaymentsCtor = (window as any).ZPayments;
      if (!ZPaymentsCtor) {
        throw new Error(
          "Zoho payment widget failed to load. Please refresh and try again.",
        );
      }

      const instance = new ZPaymentsCtor({
        account_id: sessionData.account_id,
        domain: "IN",
        otherOptions: {
          api_key: sessionData.api_key,
        },
      });

      const icEventId = `ic_${sessionData.payments_session_id}`;
      window.fbq?.(
        "track",
        "InitiateCheckout",
        {
          content_ids: ["stock-market-analysis-webinar"],
          content_type: "product",
          num_items: 1,
          value: 99.0,
          currency: "INR",
        },
        { eventID: icEventId },
      );

      try {
        const paymentResult = await instance.requestPaymentMethod({
          amount: "99",
          currency_code: "INR",
          payments_session_id: sessionData.payments_session_id,
          currency_symbol: "₹",
          business: "Prashanti Academy",
          description: "Stock Market Analysis Webinar (20 Dec 2026)",
          address: {
            name: form.name,
            email: form.email,
            phone: form.phone,
          },
        });

        if (paymentResult?.payment_id) {
          const verifyRes = await fetch("/api/webinar/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              payment_id: paymentResult.payment_id,
              name: form.name,
              email: form.email,
              phone: form.phone,
              event_source_url: window.location.href,
            }),
          });

          if (!verifyRes.ok) {
            throw new Error(
              "Payment captured, but verification email failed. Contact support.",
            );
          }

          const purchaseEventId = `purchase_${paymentResult.payment_id}`;
          window.fbq?.(
            "track",
            "Purchase",
            {
              value: 99.0,
              currency: "INR",
              content_ids: ["stock-market-analysis-webinar"],
              content_type: "product",
              num_items: 1,
            },
            { eventID: purchaseEventId },
          );

          setSubmittedData({ ...form });
          setIsModalOpen(false);
          router.push(
            `/webinar/thank-you?payment_id=${encodeURIComponent(
              paymentResult.payment_id,
            )}&name=${encodeURIComponent(form.name.trim())}`,
          );
        }
      } finally {
        await instance.close();
      }
    } catch (err: any) {
      setErrorMsg(
        err?.message || "Payment was cancelled or failed. Please try again.",
      );
    } finally {
      setIsProcessing(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-amber-300 selection:text-slate-950">
      <Script
        src="https://static.zohocdn.com/zpay/zpay-js/v1/zpayments.js"
        strategy="afterInteractive"
      />

      <Script id="meta-pixel-webinar" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${META_PIXEL_ID}');
          fbq('track', 'PageView');
        `}
      </Script>
      <style jsx global>{`
        @keyframes ribbonShimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }
        .ribbon-shimmer::after {
          content: "";
          position: absolute;
          inset: 0;
          width: 45%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.55),
            transparent
          );
          animation: ribbonShimmer 2.8s infinite ease-in-out;
        }
      `}</style>

      <section className="relative overflow-hidden bg-linear-to-br from-[#040744] via-[#070c63] to-slate-950 text-white pt-10">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-amber-400/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-20">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-400/30 bg-white/10 px-4 py-1.5 text-xs font-semibold text-amber-300 backdrop-blur-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
              <span>Live Educational Webinar</span>
              <span className="text-white/30">|</span>
              <span>20 December 2026</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              STOCK MARKET{" "}
              <span className="bg-linear-to-r from-amber-300 via-yellow-200 to-amber-400 bg-clip-text text-transparent">
                ANALYSIS
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Presented by{" "}
              <strong className="font-bold text-white">Rajat Prasad</strong> —{" "}
              <span className="text-amber-300 font-medium">
                30+ years in investment banking &amp; treasury
              </span>
              . Learn market foundations, fundamental &amp; technical analysis,
              investment products, portfolio &amp; currency essentials, and an
              overview of algorithmic trading.
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm">
                <span className="mt-0.5 rounded-lg bg-amber-400/15 p-2 text-amber-300">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    Date
                  </p>
                  <p className="text-sm font-bold text-white">
                    20 December 2026
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm">
                <span className="mt-0.5 rounded-lg bg-amber-400/15 p-2 text-amber-300">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    Time
                  </p>
                  <p className="text-sm font-bold text-white">
                    10:00 AM – 12:30 PM IST
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm">
                <span className="mt-0.5 rounded-lg bg-amber-400/15 p-2 text-amber-300">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    Format
                  </p>
                  <p className="text-sm font-bold text-white">
                    150 Minutes • Live Zoom
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={openBookingModal}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-amber-400 px-6 py-4 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-400/20 transition hover:bg-amber-300 sm:text-base"
              >
                <span>Reserve my seat for ₹99</span>
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </button>

              <a
                href="#schedule"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-4 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
              >
                <span>View Full Agenda</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -right-2 top-5 z-20 rounded-l-full bg-linear-to-r from-amber-400 to-yellow-300 px-4 py-1.5 text-xs font-extrabold text-slate-950 shadow-lg">
                Live • ₹99 Entry
              </div>

              <div className="overflow-hidden rounded-3xl border border-white/15 bg-slate-900/85 p-4 shadow-2xl backdrop-blur-md">
                <div className="relative aspect-5/6 w-full overflow-hidden rounded-2xl bg-slate-800">
                  <img
                    src="https://rajatprasad.com/wp-content/uploads/2026/11/Section4_Image2-1181x1536.png"
                    alt="Rajat Prasad — Investment Banking & Treasury Mentor"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-slate-950 via-slate-950/75 to-transparent p-5">
                    <span className="inline-block rounded-md bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      Presenter &amp; Mentor
                    </span>
                    <h2 className="mt-1 text-2xl font-extrabold text-white">
                      Rajat Prasad
                    </h2>
                    <p className="text-xs font-medium text-slate-300">
                      30+ Years in Investment Banking &amp; Treasury
                    </p>
                  </div>
                </div>

                {/* <button
                  type="button"
                  onClick={openBookingModal}
                  className="mt-4 w-full cursor-pointer rounded-xl bg-amber-400 px-4 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-amber-300"
                >
                  Reserve my seat for ₹49
                </button> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="schedule" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#05085E]">
              <svg
                className="h-4 w-4 text-amber-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z"
                />
              </svg>
              Session Timeline
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              20 December 2026 • 150-Minute Schedule
            </h2>
          </div>

          <button
            type="button"
            onClick={openBookingModal}
            className="cursor-pointer rounded-xl bg-[#05085E] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0b1085] sm:text-sm"
          >
            Reserve my seat for ₹99
          </button>
        </div>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#05085E] text-xs font-bold uppercase tracking-wider text-white">
                <th className="px-6 py-4">Time</th>
                <th className="px-6 py-4">Session</th>
                <th className="px-6 py-4">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr className="odd:bg-white even:bg-slate-50/70">
                <td className="whitespace-nowrap px-6 py-4 font-bold text-slate-900">
                  10:00 – 11:30
                </td>
                <td className="px-6 py-4 font-medium text-slate-800">
                  Market analysis essentials + knowledge quiz
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#05085E]">
                    90 min
                  </span>
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-slate-50/70">
                <td className="whitespace-nowrap px-6 py-4 font-bold text-slate-900">
                  11:30 – 11:45
                </td>
                <td className="px-6 py-4 font-medium text-slate-800">
                  Course overview &amp; attendee-exclusive offer
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                    15 min
                  </span>
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-slate-50/70">
                <td className="whitespace-nowrap px-6 py-4 font-bold text-slate-900">
                  11:45 – 12:30
                </td>
                <td className="px-6 py-4 font-medium text-slate-800">
                  Live Q&amp;A with Rajat Prasad
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                    45 min
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="curriculum" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="mb-8 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#05085E]">
            <svg
              className="h-4 w-4 text-amber-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
              />
            </svg>
            10:00 – 11:30 AM (90 Minutes)
          </span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            What You Will Learn in the First 90 Minutes
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AGENDA_MODULES.map((mod) => (
            <div
              key={mod.title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#05085E]/30 hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#05085E]/10 text-[#05085E] transition group-hover:bg-[#05085E] group-hover:text-amber-300">
                {mod.icon}
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 leading-6">
                {mod.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {mod.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-6 px-4 pb-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-[#05085E]">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
                />
              </svg>
              <span>Included Within First 90 Minutes</span>
            </div>
            <h3 className="mt-4 text-xl font-extrabold text-slate-900">
              Interactive knowledge quiz
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              A short quiz is included within the first 90 minutes.{" "}
              <strong className="font-semibold text-slate-900">
                Three participants will be selected for a one-to-one meeting
                with the mentor.
              </strong>{" "}
              Selection criteria and meeting arrangements will be explained
              during the webinar.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
                />
              </svg>
              <span>11:45 AM – 12:30 PM (45 Minutes)</span>
            </div>
            <h3 className="mt-4 text-xl font-extrabold text-slate-900">
              45-minute live Q&amp;A
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Ask questions about the concepts covered, market-analysis tools,
              learning paths and course structure. This session is educational
              and does not provide personalised investment recommendations.
            </p>
          </div>
        </div>

        {/* <div className="relative overflow-hidden rounded-3xl border-2 border-amber-400 bg-linear-to-br from-amber-50 via-white to-yellow-50/70 p-6 pt-12 shadow-lg sm:p-8 sm:pt-14">
          <div className="ribbon-shimmer absolute left-0 right-0 top-0 flex items-center justify-between overflow-hidden bg-linear-to-r from-[#05085E] via-blue-900 to-[#05085E] px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
            <span className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
              </span>
              Attendee-Exclusive Offer • 11:30 - 11:45 AM (15 Min)
            </span>
            <span className="hidden rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-black text-slate-950 sm:inline">
              Revealed Live
            </span>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl space-y-2.5">
              <h3 className="text-xl font-extrabold text-[#05085E] sm:text-2xl">
                15-minute course introduction &amp; exclusive offer
              </h3>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                A brief introduction to the{" "}
                <strong className="font-bold text-slate-900">
                  three-month, 12-class investment education programme
                </strong>
                , its{" "}
                <strong className="font-bold text-slate-900">
                  eight learning modules
                </strong>{" "}
                and the attendee-exclusive offer. Standard course price:{" "}
                <span className="rounded bg-slate-200/80 px-2 py-0.5 font-bold text-slate-900">
                  Rs. 24,000
                </span>
                . The special offer details will be shared live.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={openBookingModal}
                className="w-full cursor-pointer rounded-xl bg-[#05085E] px-6 py-4 text-sm font-extrabold text-white shadow-md transition hover:bg-[#0b1085] sm:w-auto"
              >
                Reserve my seat for ₹99
              </button>
            </div>
          </div>
        </div> */}
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl space-y-4 px-4 py-8 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 text-sm">
            <div className="flex flex-wrap items-center gap-3 text-slate-700">
              <span className="font-semibold">Need help?</span>
              <a
                href="https://wa.me/8452808533?text=Hi"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-100"
              >
                <span>WhatsApp 84528 08533</span>
              </a>
              <span className="text-slate-300">|</span>
              <a
                href="https://rajatprasad.com"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#05085E] underline underline-offset-4 hover:text-blue-700"
              >
                rajatprasad.com
              </a>
            </div>

            <button
              type="button"
              onClick={openBookingModal}
              className="cursor-pointer rounded-lg bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300"
            >
              Reserve my seat for ₹99
            </button>
          </div>

          <p className="text-xs leading-relaxed text-slate-500">
            For educational purposes only. No returns or investment outcomes are
            promised. The webinar provides an introduction to these topics, not
            comprehensive training in every module.
          </p>
        </div>
      </footer>

      {!isModalOpen && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#040744]/95 px-4 py-3 backdrop-blur-md shadow-[0_-8px_24px_rgba(2,6,23,0.35)] sm:hidden">
          <div className="mx-auto flex max-w-md items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-amber-300">
                20 Dec 2026 • 10:00 AM IST
              </p>
              <p className="truncate text-xs tracking-wider font-medium text-slate-200">
                Live Zoom Webinar
              </p>
            </div>

            <button
              type="button"
              onClick={openBookingModal}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-400/20 transition active:scale-[0.98] hover:bg-amber-300"
            >
              <span>Reserve my seat for ₹99</span>
              <svg
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </button>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-webinar-title"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Ribbon */}
            <div className="ribbon-shimmer relative overflow-hidden bg-linear-to-r from-[#05085E] via-blue-900 to-[#05085E] px-6 py-3 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    20 December 2026 • 10:00 AM – 12:30 PM IST
                  </p>
                  <h2
                    id="modal-webinar-title"
                    className="mt-0.5 text-lg font-extrabold text-white"
                  >
                    Stock Market Analysis Webinar
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close modal"
                  className="cursor-pointer rounded-full bg-white/10 p-1.5 text-slate-200 transition hover:bg-white/20 hover:text-white"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* <div className="p-6">
              <div className="mb-4 flex items-center justify-between rounded-xl border border-amber-300/60 bg-amber-50 px-4 py-2.5 text-xs">
                <span className="font-semibold text-slate-800">
                  Live Webinar Seat Fee
                </span>
                <span className="text-base font-extrabold text-[#05085E]">
                  ₹99
                </span>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#05085E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-email"
                    className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-700"
                  >
                    Email Address (Zoom link will be sent here)
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#05085E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-phone"
                    className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-700"
                  >
                    WhatsApp Number
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    placeholder="e.g. 99300 93014"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#05085E] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full cursor-pointer rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-md transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isProcessing ? "Please wait..." : "Reserve my seat for ₹99"}
                </button>
              </form>

              {submittedData && (
                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-950">
                  <p className="font-bold">
                    Details saved for {submittedData.name} (₹99)
                  </p>
                  <p className="mt-1 text-emerald-800">
                    Zoom link will be sent to{" "}
                    <strong>{submittedData.email}</strong>
                  </p>
                </div>
              )}
            </div> */}
                        <div className="p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z"
                  />
                </svg>
              </div>

              <h3 className="mt-4 text-xl font-extrabold text-[#05085E]">
                Registrations Closed
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Thank you for your interest. Registrations for the Stock Market
                Analysis Webinar (20 December 2026) are now closed.
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                {/* <a
                  href="/courses/three-months-investment-course"
                  className="w-full rounded-xl bg-amber-400 px-4 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-amber-300"
                >
                  Explore 3-Month Investment Course
                </a> */}
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-full cursor-pointer rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Okay
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </main>
  );
}
