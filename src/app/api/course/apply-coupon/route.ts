import { NextRequest, NextResponse } from "next/server";
import {
  COUPON_RULES,
  evaluateCoursePricing,
  signCourseQuote,
} from "@/lib/courseCoupons";

function getActiveOfferSummary(nowMs: number) {
  const activeRule = Object.values(COUPON_RULES).find(
    (rule) => nowMs >= rule.startsAtMs && nowMs <= rule.endsAtMs
  );
  if (!activeRule) return null;

  const formattedTill = new Date(activeRule.endsAtMs).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return {
    code: activeRule.code,
    discountPercent: activeRule.discountPercent,
    validTillLabel: `${formattedTill} IST`,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const code = typeof body?.code === "string" ? body.code : "";
    const nowMs = Date.now();

    const pricing = evaluateCoursePricing(code, nowMs);
    const activeOffer = getActiveOfferSummary(nowMs);

    if (!pricing.valid && code.trim() !== "") {
      return NextResponse.json(
        {
          ok: false,
          ...pricing,
          activeOffer,
        },
        { status: 400 }
      );
    }

    const quoteToken = signCourseQuote(pricing, nowMs);

    return NextResponse.json({
      ok: true,
      ...pricing,
      activeOffer,
      quoteToken,
    });
  } catch (err: any) {
    console.error("Apply Coupon Error:", err);
    return NextResponse.json(
      { ok: false, message: "Unable to validate coupon right now." },
      { status: 500 }
    );
  }
}
