"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const paymentId =
    searchParams.get("payment_id") ||
    searchParams.get("reference_id") ||
    searchParams.get("ref") ||
    "";
  const attendeeName = searchParams.get("name") || "";

  const calendarUrl =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" +
    encodeURIComponent("Stock Market Analysis Live Webinar — Rajat Prasad") +
    "&dates=20261220T100000Z/20261220T123000Z" +
    "&details=" +
    encodeURIComponent(
      "Live Educational Webinar presented by Rajat Prasad (30+ years in investment banking & treasury).\n\nCheck your registered email inbox from Prashanti Academy for your Zoom joining link.\n\nEnquiries: WhatsApp 99300 93014 | rajatprasad.com"
    ) +
    "&location=" +
    encodeURIComponent("Live on Zoom (Link sent via Email)");

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-amber-300 selection:text-slate-950">

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
          <div className="bg-linear-to-br from-[#040744] via-[#070c63] to-slate-950 px-6 py-10 text-center text-white sm:px-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 ring-4 ring-emerald-400/30">
              <svg
                className="h-9 w-9 text-emerald-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </div>

            <span className="mt-5 inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
              Payment Successful • ₹49 Received
            </span>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              {attendeeName
                ? `You're In, ${attendeeName}!`
                : "Your Webinar Seat Is Reserved!"}
            </h1>

            <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Thank you for registering for the{" "}
              <strong className="font-semibold text-white">
                Stock Market Analysis Live Educational Webinar
              </strong>{" "}
              presented by{" "}
              <strong className="font-semibold text-amber-300">
                Rajat Prasad
              </strong>
              .
            </p>

            {paymentId && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs text-slate-200">
                <span className="text-slate-400">Reference ID:</span>
                <span className="font-mono font-bold text-amber-300">
                  {paymentId}
                </span>
              </div>
            )}
          </div>

          {/* Body Content */}
          <div className="space-y-6 p-6 sm:p-10">
            {/* Zoom Link Email Notice */}
            <div className="flex items-start gap-4 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 sm:p-5">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#05085E] text-amber-300">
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
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-base font-extrabold text-[#05085E]">
                  Zoom Link Sent to Your Email
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  We have dispatched your{" "}
                  <strong>Zoom meeting link and session details</strong> to the
                  email address you entered during checkout. Please check your{" "}
                  <strong>Inbox</strong> (and Spam/Promotions folder just in
                  case) within 2–5 minutes.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Webinar Summary
              </h3>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <span className="rounded-lg bg-white p-2 text-[#05085E] shadow-xs">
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
                    <p className="text-xs text-slate-500">Date</p>
                    <p className="text-sm font-bold text-slate-900">
                      Sunday, 20 December 2026
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="rounded-lg bg-white p-2 text-[#05085E] shadow-xs">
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
                    <p className="text-xs text-slate-500">Time &amp; Duration</p>
                    <p className="text-sm font-bold text-slate-900">
                      10:00 AM – 12:30 PM IST (150 mins)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="rounded-lg bg-white p-2 text-[#05085E] shadow-xs">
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
                        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs text-slate-500">Presenter</p>
                    <p className="text-sm font-bold text-slate-900">
                      Rajat Prasad (30+ yrs experience)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="rounded-lg bg-white p-2 text-[#05085E] shadow-xs">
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
                    <p className="text-xs text-slate-500">Platform</p>
                    <p className="text-sm font-bold text-slate-900">
                      Live on Zoom (Join 5 mins early)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={calendarUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-sm transition hover:bg-amber-300"
              >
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
                <span>Add to Google Calendar</span>
              </a>

              <a
                href="https://wa.me/919930093014?text=Hi%2C%20I%20just%20completed%20my%20%E2%82%B949%20payment%20for%20the%20Stock%20Market%20Analysis%20Webinar%20on%2020%20December%202026."
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-5 py-3.5 text-sm font-bold text-emerald-900 transition hover:bg-emerald-100"
              >
                Need Help? 
                <svg
                  className="h-7 w-7 text-emerald-700"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
                </svg>
                <span>99300 93014</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Disclaimer */}
        <p className="mt-6 text-center text-xs leading-relaxed text-slate-500">
          For educational purposes only. No returns or investment outcomes are
          promised. Enquiries:{" "}
          <a
            href="https://rajatprasad.com"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-slate-700 underline"
          >
            rajatprasad.com
          </a>
        </p>
      </section>
    </main>
  );
}

export default function WebinarThankYouPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm font-medium text-slate-600">
          Loading confirmation details...
        </div>
      }
    >
      <ThankYouContent />
    </Suspense>
  );
}