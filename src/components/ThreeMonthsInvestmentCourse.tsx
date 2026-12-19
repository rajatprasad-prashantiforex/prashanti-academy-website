"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Script from "next/script";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Layers,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Tag,
  Users,
  X,
} from "lucide-react";

declare global {
  interface Window {
    // fbq?: (...args: any[]) => void;
    ZPayments?: any;
  }
}

interface ModuleItem {
  id: string;
  number: number;
  title: string;
  duration: string;
  topics: string[];
}

interface ActiveOfferInfo {
  code: string;
  discountPercent: number;
  validTillLabel: string;
}

const COURSE_MODULES: ModuleItem[] = [
  {
    id: "mod-1",
    number: 1,
    title: "Fundamental Stock Analysis",
    duration: "3 Hrs",
    topics: [
      "Economy, industry and company analysis",
      "Balance sheet, P&L, cash flow reading",
      "Ratios: PE, ROE, debt to equity, margins",
      "Valuation: intrinsic value vs market price",
    ],
  },
  {
    id: "mod-2",
    number: 2,
    title: "Technical Analysis",
    duration: "3 Hrs",
    topics: [
      "Charts: candlestick, line, bar",
      "Trend, support, resistance",
      "Patterns and indicators: RSI, MACD, moving average",
      "Entry, exit, stop loss discipline",
    ],
  },
  {
    id: "mod-3",
    number: 3,
    title: "Mutual Fund",
    duration: "3 Hrs",
    topics: [
      "Base: and ICMAI material",
      "Types: equity, debt, hybrid, index",
      "NAV, SIP, lump sum, expense ratio, exit load",
      "Selection: return, risk, fund manager, taxation",
    ],
  },
  {
    id: "mod-4",
    number: 4,
    title: "Fund of Funds",
    duration: "3 Hrs",
    topics: [
      "One fund investing in other funds",
      "Types: domestic, international, multi asset",
      "Benefit: diversification, professional selection",
      "Cost: double expense, taxation",
    ],
  },
  {
    id: "mod-5",
    number: 5,
    title: "ETF",
    duration: "3 Hrs",
    topics: [
      "Exchange traded fund, trades like a stock",
      "Types: index, gold, sector, international",
      "Low cost, high liquidity, live price",
      "ETF vs mutual fund",
    ],
  },
  {
    id: "mod-6",
    number: 6,
    title: "International Investment",
    duration: "3 Hrs",
    topics: [
      "Why global: US, Europe, Asia markets",
      "Routes: international MF, ETF, direct stocks",
      "Forex impact, currency risk, LRS limit",
      "Tax and SEBI/RBI rules",
    ],
  },
  {
    id: "mod-7",
    number: 7,
    title: "Portfolio Management",
    duration: "3 Hrs",
    topics: [
      "Goal, risk profile, asset allocation",
      "Diversification across asset classes",
      "Rebalancing, review, performance check",
      "Common behavioural mistakes",
    ],
  },
  {
    id: "mod-8",
    number: 8,
    title: "Algorithmic Trading",
    duration: "3 Hrs",
    topics: [
      "What is algo: rules based trading",
      "Strategies: momentum, mean reversion, arbitrage",
      "Backtesting and paper trading",
      "Risk, broker API, SEBI rules",
    ],
  },
];

const LEARNING_OUTCOMES = [
  "Analyze economy, industry, and companies using balance sheets, P&L, cash flows, and valuation multiples",
  "Read candlestick, line, and bar charts with trendlines, support/resistance, RSI, MACD, moving averages, and stop-loss rules",
  "Evaluate mutual funds, Fund of Funds, and ETFs across expense ratios, liquidity, risk, and taxation",
  "Explore global investing routes (US, Europe, Asia), LRS & forex dynamics, portfolio allocation, and algo trading basics",
];

const BASE_PRICE = 24999;

function createEventId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

async function sendServerCapiEvent(params: {
  eventName: "ViewContent" | "InitiateCheckout" | "Purchase";
  eventId: string;
  value: number;
  email?: string;
  phone?: string;
  couponCode?: string | null;
}) {
  try {
    await fetch("/api/meta-capi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event_name: params.eventName,
        event_id: params.eventId,
        event_source_url:
          typeof window !== "undefined" ? window.location.href : undefined,
        value: params.value,
        currency: "INR",
        content_name: "Three Months Course in Investment",
        coupon: params.couponCode || undefined,
        user_data: {
          email: params.email || undefined,
          phone: params.phone || undefined,
        },
      }),
    });
  } catch (err) {
    console.error("Meta CAPI error:", err);
  }
}

export default function ThreeMonthsInvestmentCourse() {
  const router = useRouter();

  const [openModules, setOpenModules] = useState<Record<string, boolean>>({
    "mod-1": true,
  });

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [finalPrice, setFinalPrice] = useState(BASE_PRICE);
  const [quoteToken, setQuoteToken] = useState<string | null>(null);
  const [activeOffer, setActiveOffer] = useState<ActiveOfferInfo | null>(null);
  const [savingsPopKey, setSavingsPopKey] = useState(0);
  const [couponStatus, setCouponStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });
  const [applyingCoupon, setApplyingCoupon] = useState(false);

  const [couponModalOpen, setCouponModalOpen] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [formError, setFormError] = useState("");
  const [processingPayment, setProcessingPayment] = useState(false);

  useEffect(() => {
    const viewEventId = createEventId("vc_course");
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq(
        "track",
        "ViewContent",
        {
          content_name: "Three Months Course in Investment",
          value: finalPrice,
          currency: "INR",
        },
        { eventID: viewEventId }
      );
    }
    sendServerCapiEvent({
      eventName: "ViewContent",
      eventId: viewEventId,
      value: finalPrice,
      couponCode: appliedCoupon,
    });

    fetch("/api/course/apply-coupon", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: "" }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data?.activeOffer) {
          setActiveOffer(data.activeOffer);
        }
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function toggleModule(id: string) {
    setOpenModules((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function setAllModules(expand: boolean) {
    const next: Record<string, boolean> = {};
    for (const mod of COURSE_MODULES) {
      next[mod.id] = expand;
    }
    setOpenModules(next);
  }

  async function applyCouponValue(
    rawCode: string,
    closeModalOnSuccess = false
  ): Promise<boolean> {
    const trimmed = rawCode.trim().toUpperCase();

    if (!trimmed) {
      setAppliedCoupon(null);
      setDiscountPercent(0);
      setFinalPrice(BASE_PRICE);
      setQuoteToken(null);
      setCouponStatus({ type: "idle", message: "" });
      return true;
    }

    setApplyingCoupon(true);
    setCouponStatus({ type: "idle", message: "" });

    try {
      const res = await fetch("/api/course/apply-coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: trimmed }),
      });

      const data = await res.json();
      if (data?.activeOffer) {
        setActiveOffer(data.activeOffer);
      }

      if (!res.ok || !data?.ok) {
        setAppliedCoupon(null);
        setDiscountPercent(0);
        setFinalPrice(BASE_PRICE);
        setQuoteToken(null);
        setCouponStatus({
          type: "error",
          message: data?.message || "Invalid or inactive coupon code.",
        });
        return false;
      }

      const nextDiscount = Number(data.discountPercent || 0);
      setAppliedCoupon(data.appliedCoupon || trimmed);
      setDiscountPercent(nextDiscount);
      setFinalPrice(Number(data.finalAmount || BASE_PRICE));
      setQuoteToken(data.quoteToken || null);
      setSavingsPopKey((k) => k + 1);
      setCouponStatus({
        type: "success",
        message: `${data.appliedCoupon || trimmed} applied`,
      });

      if (closeModalOnSuccess) {
        setCouponModalOpen(false);
      }
      return true;
    } catch {
      setCouponStatus({
        type: "error",
        message: "Could not verify coupon right now. Please try again.",
      });
      return false;
    } finally {
      setApplyingCoupon(false);
    }
  }

  async function handleApplyCoupon(e?: React.FormEvent) {
    if (e) e.preventDefault();
    await applyCouponValue(couponInput, false);
  }

  async function handleModalCouponSubmit(e: React.FormEvent) {
    e.preventDefault();
    await applyCouponValue(couponInput, true);
  }

  async function handleQuickApplyActiveOffer() {
    if (!activeOffer) return;
    setCouponInput(activeOffer.code);
    await applyCouponValue(activeOffer.code, true);
  }

  function handleRemoveCoupon() {
    setCouponInput("");
    setAppliedCoupon(null);
    setDiscountPercent(0);
    setFinalPrice(BASE_PRICE);
    setQuoteToken(null);
    setCouponStatus({ type: "idle", message: "" });
  }

  function openCheckoutModal() {
    setFormError("");
    setModalOpen(true);

    const checkoutEventId = createEventId("ic_course");
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq(
        "track",
        "InitiateCheckout",
        {
          content_name: "Three Months Course in Investment",
          value: finalPrice,
          currency: "INR",
        },
        { eventID: checkoutEventId }
      );
    }
    sendServerCapiEvent({
      eventName: "InitiateCheckout",
      eventId: checkoutEventId,
      value: finalPrice,
      couponCode: appliedCoupon,
    });
  }

  async function handleProceedToPayment(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");

    const cleanName = studentName.trim();
    const cleanEmail = studentEmail.trim();
    const cleanPhone = studentPhone.trim();
    const phoneDigits = cleanPhone.replace(/\D/g, "");

    if (!cleanName) {
      setFormError("Please enter your full name.");
      return;
    }
    if (!cleanEmail || !cleanEmail.includes("@")) {
      setFormError("Please enter a valid email address.");
      return;
    }
    if (phoneDigits.length < 10) {
      setFormError("Please enter a valid 10-digit phone number.");
      return;
    }

    setProcessingPayment(true);

    try {
      const checkoutRes = await fetch("/api/course/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          couponCode: appliedCoupon || "",
          quoteToken: quoteToken || "",
        }),
      });

      const checkoutData = await checkoutRes.json();
      if (!checkoutRes.ok || !checkoutData?.payments_session_id) {
        setFormError(
          checkoutData?.error || "Unable to initiate payment. Please try again."
        );
        return;
      }

      const payableAmount = Number(checkoutData.amount || finalPrice);

      if (typeof window === "undefined" || !window.ZPayments) {
        setFormError(
          "Payment gateway SDK did not load. Please refresh and try again."
        );
        return;
      }

      const zohoInstance = new window.ZPayments({
        account_id: checkoutData.account_id,
        domain: "IN",
        otherOptions: {
          api_key: checkoutData.api_key,
        },
      });

      try {
        const paymentResult = await zohoInstance.requestPaymentMethod({
          amount: String(payableAmount),
          currency_code: "INR",
          payments_session_id: checkoutData.payments_session_id,
          currency_symbol: "₹",
          business: "Prashanti Academy",
          description: "Three Months Course in Investment",
          address: {
            name: cleanName,
            email: cleanEmail,
            phone: cleanPhone,
          },
        });

        const paymentId =
          paymentResult?.payment_id ||
          paymentResult?.data?.payment_id ||
          paymentResult?.payment?.payment_id;

        if (!paymentId) {
          setFormError("Payment was not completed.");
          return;
        }

        const verifyRes = await fetch("/api/course/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            payment_id: paymentId,
            name: cleanName,
            email: cleanEmail,
            phone: cleanPhone,
            quote_token: checkoutData.quote_token || quoteToken || "",
          }),
        });

        const verifyData = await verifyRes.json();
        if (!verifyRes.ok || !verifyData?.verified) {
          setFormError(
            verifyData?.error ||
              "Payment received, but verification is pending. Please contact support."
          );
          return;
        }

        const confirmedCoupon =
        verifyData?.coupon || checkoutData?.applied_coupon || appliedCoupon || "";

        const purchaseEventId = `purchase_${paymentId}`;
        if (typeof window.fbq === "function") {
          window.fbq(
            "track",
            "Purchase",
            {
              value: payableAmount,
              currency: "INR",
              content_name: "Three Months Course in Investment",
            },
            { eventID: purchaseEventId }
          );
        }

        await sendServerCapiEvent({
          eventName: "Purchase",
          eventId: purchaseEventId,
          value: payableAmount,
          email: cleanEmail,
          phone: cleanPhone,
          couponCode: checkoutData.applied_coupon || appliedCoupon,
        });

        const params = new URLSearchParams({
          name: cleanName,
          payment_id: String(paymentId),
          amount: String(payableAmount),
        });
        if (confirmedCoupon) {
            params.set("coupon", String(confirmedCoupon));
        }

        setModalOpen(false);
        router.push(`/courses/thank-you?${params.toString()}`);
      } finally {
        await zohoInstance.close();
      }
    } catch (err: any) {
      if (err?.code === "USER_CANCELLED" || err?.message?.includes("cancel")) {
        setFormError("Payment was cancelled.");
      } else {
        setFormError(
          err?.message || "Something went wrong during payment. Please retry."
        );
      }
    } finally {
      setProcessingPayment(false);
    }
  }

  const allExpanded = COURSE_MODULES.every((m) => !!openModules[m.id]);
  const savedAmount = Math.max(0, BASE_PRICE - finalPrice);

  return (
    <div className="min-h-screen bg-[#f7f9fc] pb-24 text-slate-900 md:pb-0">
      <Script
        src="https://static.zohocdn.com/zpay/zpay-js/v1/zpayments.js"
        strategy="afterInteractive"
      />
      <style jsx>{`
        @keyframes savingsPop {
          0% {
            opacity: 0;
            transform: translateY(6px) scale(0.95);
          }
          65% {
            opacity: 1;
            transform: translateY(-2px) scale(1.02);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes ribbonSweep {
          0% {
            transform: translateX(-140%) skewX(-24deg);
          }
          65% {
            transform: translateX(260%) skewX(-24deg);
          }
          100% {
            transform: translateX(260%) skewX(-24deg);
          }
        }
        .animate-savings-pop {
          animation: savingsPop 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-ribbon-sweep {
          animation: ribbonSweep 2.6s ease-in-out infinite;
        }
      `}</style>

      <section className="bg-linear-to-br from-[#030533] via-[#05085E] to-[#0a1278] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>PRASHANTI ACADEMY · NEW BATCH</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              Three Months Course in{" "}
              <span className="text-amber-400">Investment</span>
            </h1>

            <p className="mt-3 text-base leading-relaxed text-slate-200 sm:text-lg">
              Learn to invest like a professional in 3 months! 24 hours of
              practical finance training covering fundamental analysis, technical
              charts, mutual funds, FoFs, ETFs, international investing,
              portfolio management, and algorithmic trading.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-100 sm:text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5">
                <Calendar className="h-4 w-4 text-amber-400" />
                Starts 9th Jan 2027 (Sat)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5">
                <Clock className="h-4 w-4 text-amber-400" />
                12 Classes · 2 Hrs · 3 Months
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5">
                <Layers className="h-4 w-4 text-amber-400" />8 Modules
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-400/15 px-3 py-1.5 font-semibold text-amber-300">
                <Users className="h-4 w-4" />
                Limited Seats – Small Batch Only
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-slate-900">
                  Batch Schedule &amp; Timings
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-[#05085E]">
                  Limited Seats
                </span>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <Calendar className="h-4 w-4 text-[#05085E]" />
                    <span>Course Start Date</span>
                  </p>
                  <p className="mt-1.5 text-lg font-extrabold text-[#05085E]">
                    9th January 2027
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Weekend Batches
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <Clock className="h-4 w-4 text-[#05085E]" />
                    <span>Duration</span>
                  </p>
                  <p className="mt-1.5 text-lg font-extrabold text-[#05085E]">
                    12 Classes · 2 Hours
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    3 Months · 24 Hours Total
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-[#05085E]/15 bg-[#05085E]/4 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#05085E]">
                  2 Weekend Batches
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
                    <span className="text-xs font-bold text-slate-500">
                      Batch 1
                    </span>
                    <span className="text-sm font-extrabold text-[#05085E]">
                      9:00 AM – 11:00 AM
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
                    <span className="text-xs font-bold text-slate-500">
                      Batch 2
                    </span>
                    <span className="text-sm font-extrabold text-[#05085E]">
                      11:30 AM – 1:30 PM
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-4 rounded-xl bg-linear-to-r from-[#05085E] to-[#0a1278] p-4 text-white">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-amber-400/70 bg-amber-400/20 text-amber-300">
                  <img
                    src="https://prashantiforex.co.in/images/resource/team-1.jpg"
                    alt="Rajat Prasad"
                    className="h-full w-full object-cover object-top"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      const fallback = e.currentTarget
                        .nextElementSibling as HTMLElement | null;
                      if (fallback) fallback.style.display = "flex";
                    }}
                  />
                  <span className="hidden h-full w-full items-center justify-center">
                    <Award className="h-6 w-6" />
                  </span>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                    Trainer
                  </p>
                  <p className="text-base font-bold leading-snug">
                    Rajat Prasad{" "}
                    <span className="font-medium text-slate-200">
                      (Certified Treasury Manager)
                    </span>
                  </p>
                  <p className="text-xs text-slate-200">
                    30+ Years of Market Expertise
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2.5 text-xs font-semibold text-emerald-900">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Practical, Simple Language, No Jargon</span>
                </div>
                <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2.5 text-xs font-semibold text-emerald-900">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    For Beginners, Investors, Traders, Business Owners &amp;
                    Students
                  </span>
                </div>
                <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2.5 text-xs font-semibold text-emerald-900">
                  <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Live Doubt Clearing + Real Market Examples</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
              <h2 className="text-xl font-bold text-slate-900">
                What you&apos;ll learn
              </h2>
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                {LEARNING_OUTCOMES.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#05085E]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                    Course content
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    8 modules · 24 hours total length
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setAllModules(!allExpanded)}
                  className="text-xs font-bold text-[#05085E] hover:underline sm:text-sm"
                >
                  {allExpanded ? "Collapse all modules" : "Expand all modules"}
                </button>
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
                {COURSE_MODULES.map((mod, index) => {
                  const isOpen = !!openModules[mod.id];
                  return (
                    <div
                      key={mod.id}
                      className={
                        index !== COURSE_MODULES.length - 1
                          ? "border-b border-slate-200"
                          : ""
                      }
                    >
                      <button
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        className="flex w-full items-center justify-between gap-4 bg-slate-50/80 px-5 py-4 text-left transition hover:bg-slate-100/70"
                      >
                        <div className="flex items-center gap-3">
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-slate-600 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                          <span className="text-sm font-bold text-slate-900 sm:text-base">
                            {mod.number}. {mod.title}
                          </span>
                        </div>

                        <span className="shrink-0 text-xs font-semibold text-slate-500">
                          {mod.topics.length} topics
                        </span>
                      </button>

                      {isOpen && (
                        <ul className="divide-y divide-slate-100 bg-white px-5 py-2">
                          {mod.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-center gap-3 py-2.5 pl-6 text-sm text-slate-700"
                            >
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#05085E]" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Course Fee
                  </p>
                  <div className="mt-1 flex items-baseline gap-2.5">
                    <span className="text-3xl font-extrabold text-[#05085E]">
                      ₹{finalPrice.toLocaleString("en-IN")}
                    </span>
                    {discountPercent > 0 && (
                      <span className="text-sm font-medium text-slate-400 line-through">
                        ₹{BASE_PRICE.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {discountPercent > 0 && (
                <div
                  key={savingsPopKey}
                  className="animate-savings-pop mt-4 flex items-center justify-between rounded-xl border border-emerald-200 bg-linear-to-r from-emerald-50 to-teal-50 px-3.5 py-2.5 text-emerald-900"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span className="text-sm font-extrabold tracking-tight">
                      You saved {discountPercent}%
                    </span>
                  </div>
                  <span className="rounded-md bg-emerald-600/10 px-2 py-0.5 text-xs font-bold text-emerald-800">
                    -₹{savedAmount.toLocaleString("en-IN")}
                  </span>
                </div>
              )}

              <form onSubmit={handleApplyCoupon} className="mt-5">
                <label
                  htmlFor="coupon-code-input"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600"
                >
                  <Tag className="h-3.5 w-3.5 text-[#05085E]" />
                  <span>Coupon Code</span>
                </label>

                <div className="flex items-center gap-2">
                  <input
                    id="coupon-code-input"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter coupon code"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium uppercase tracking-wider text-slate-900 placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#05085E] focus:bg-white focus:outline-none"
                  />
                  {appliedCoupon ? (
                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      className="shrink-0 rounded-xl border border-slate-300 px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={applyingCoupon}
                      className="shrink-0 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
                    >
                      {applyingCoupon ? "..." : "Apply"}
                    </button>
                  )}
                </div>

                {couponStatus.type !== "idle" && (
                  <p
                    className={`mt-2 text-xs font-medium ${
                      couponStatus.type === "success"
                        ? "text-emerald-700"
                        : "text-rose-600"
                    }`}
                  >
                    {couponStatus.message}
                  </p>
                )}
              </form>

              <button
                type="button"
                onClick={openCheckoutModal}
                className="group relative mt-6 flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-bold text-[#05085E] shadow-md transition-all duration-200 hover:scale-[1.02] hover:bg-amber-300 hover:shadow-lg active:scale-[0.99]"
              >
                <span className="pointer-events-none animate-ribbon-sweep absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-white/55 to-transparent" />
                <span className="relative z-10">
                  Enroll Now · ₹{finalPrice.toLocaleString("en-IN")}
                </span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
              </button>

              <div className="mt-3.5 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Secured</span>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Fixed Mobile Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-6px_24px_rgba(5,8,94,0.12)] backdrop-blur-md md:hidden">
        {discountPercent > 0 && (
          <div className="mb-2 flex items-center justify-between rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
            <span>You saved {discountPercent}%</span>
            <span>₹{finalPrice.toLocaleString("en-IN")} final</span>
          </div>
        )}

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setCouponModalOpen(true)}
            className="flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-3 text-xs font-bold text-[#05085E] transition active:scale-[0.98]"
          >
            <Tag className="h-3.5 w-3.5 text-amber-600" />
            <span>{appliedCoupon ? appliedCoupon : "Apply Coupon"}</span>
          </button>

          <button
            type="button"
            onClick={openCheckoutModal}
            className="group relative flex flex-1 items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-amber-400 px-4 py-3 text-xs font-extrabold text-[#05085E] shadow-sm transition active:scale-[0.99]"
          >
            <span className="pointer-events-none animate-ribbon-sweep absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-white/60 to-transparent" />
            <span className="relative z-10">
              Enroll Now · ₹{finalPrice.toLocaleString("en-IN")}
            </span>
            <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Coupon Modal */}
      {couponModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-xs sm:items-center sm:p-4">
          <div className="relative w-full max-w-md rounded-t-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:rounded-2xl">
            <button
              type="button"
              onClick={() => setCouponModalOpen(false)}
              aria-label="Close coupon modal"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 text-[#05085E]">
              <Tag className="h-4 w-4 text-amber-500" />
              <h3 className="text-base font-bold">Apply Coupon Code</h3>
            </div>

            <form onSubmit={handleModalCouponSubmit} className="mt-4">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  autoFocus
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Enter coupon code"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium uppercase tracking-wider text-slate-900 placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#05085E] focus:bg-white focus:outline-none"
                />
                {appliedCoupon ? (
                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    className="shrink-0 rounded-xl border border-slate-300 px-3 py-2.5 text-xs font-semibold text-slate-700"
                  >
                    Remove
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={applyingCoupon}
                    className="shrink-0 rounded-xl bg-[#05085E] px-4 py-2.5 text-xs font-bold text-white disabled:opacity-60"
                  >
                    {applyingCoupon ? "..." : "Apply"}
                  </button>
                )}
              </div>

              {couponStatus.type !== "idle" && (
                <p
                  className={`mt-2 text-xs font-medium ${
                    couponStatus.type === "success"
                      ? "text-emerald-700"
                      : "text-rose-600"
                  }`}
                >
                  {couponStatus.message}
                </p>
              )}
            </form>

            {/* {activeOffer && (
              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Available Offer
                </p>
                <button
                  type="button"
                  onClick={handleQuickApplyActiveOffer}
                  disabled={applyingCoupon}
                  className="flex w-full items-center justify-between rounded-xl border border-dashed border-amber-400 bg-amber-50/80 px-3.5 py-3 text-left transition hover:bg-amber-100/80"
                >
                  <div>
                    <p className="text-xs font-extrabold text-[#05085E]">
                      {activeOffer.discountPercent}% Off Special Offer
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-600">
                      offer active till {activeOffer.validTillLabel}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-[#05085E] px-3 py-1.5 text-xs font-bold text-white">
                    {appliedCoupon === activeOffer.code
                      ? "Applied"
                      : "Apply Offer"}
                  </span>
                </button>
              </div>
            )} */}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => !processingPayment && setModalOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="text-lg font-bold text-[#05085E]">
              Complete Your Enrollment
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Three Months Course in Investment · Payable:{" "}
              <strong className="text-slate-900">
                ₹{finalPrice.toLocaleString("en-IN")}
              </strong>
              {appliedCoupon ? ` (${appliedCoupon})` : ""}
            </p>

            <form onSubmit={handleProceedToPayment} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#05085E] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={studentEmail}
                  onChange={(e) => setStudentEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#05085E] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Phone Number (WhatsApp)
                </label>
                <input
                  type="tel"
                  required
                  value={studentPhone}
                  onChange={(e) => setStudentPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#05085E] focus:outline-none"
                />
              </div>

              {formError && (
                <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={processingPayment}
                className="w-full rounded-xl bg-[#05085E] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#030533] disabled:opacity-60"
              >
                {processingPayment
                  ? "Processing..."
                  : `Pay ₹${finalPrice.toLocaleString("en-IN")}`}
              </button>
            </form>

            <p className="mt-3 text-center text-[11px] text-slate-400">
              
              Secured via Zoho Payments
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
