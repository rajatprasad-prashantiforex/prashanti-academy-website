import Link from "next/link";
import { CheckCircle2, Calendar, Clock, Tag } from "lucide-react";

interface ThankYouPageProps {
  searchParams: Promise<{
    name?: string;
    payment_id?: string;
    amount?: string;
    coupon?: string;
  }>;
}

export default async function CourseThankYouPage({
  searchParams,
}: ThankYouPageProps) {
  const params = await searchParams;
  const studentName = params?.name || "Student";
  const paymentId = params?.payment_id || "";
  const amount = params?.amount || "";
  const appliedCoupon = (params?.coupon || "").trim().toUpperCase();
  const hasCoupon = Boolean(appliedCoupon && appliedCoupon !== "NONE");

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4 py-16">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />

        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-amber-600">
          Prashanti Academy · Enrollment Confirmed
        </p>
        <h1 className="mt-1 text-2xl font-extrabold text-[#05085E] sm:text-3xl">
          Thank You, {studentName}!
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Your payment is verified and your enrollment for the{" "}
          <strong>Three Months Course in Investment</strong> with{" "}
          <strong>Rajat Prasad</strong> is confirmed. An acknowledgement email
          and WhatsApp message have been sent.
        </p>

        <div className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left text-xs text-slate-700 sm:grid-cols-2">
          <div className="flex items-start gap-2">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#05085E]" />
            <div>
              <p className="font-bold text-slate-900">Starts 9th Jan 2027</p>
              <p className="text-slate-500">Weekend Batches</p>
            </div>
          </div>
          {amount && (
            <div className="sm:col-span-2 border-t border-slate-200 pt-2.5">
              <strong>Amount Paid:</strong> ₹
              {Number(amount).toLocaleString("en-IN")}
            </div>
          )}
          {hasCoupon && (
            <div className="flex items-center gap-2 sm:col-span-2">
              <Tag className="h-3.5 w-3.5 text-emerald-700" />
              <strong>Coupon Applied:</strong>
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 font-bold text-emerald-800">
                {appliedCoupon}
              </span>
            </div>
          )}
          {paymentId && (
            <div className="sm:col-span-2">
              <strong>Payment Reference:</strong> {paymentId}
            </div>
          )}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}