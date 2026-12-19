import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getZohoAccessToken } from "@/lib/zoho-auth";
import {
  COURSE_BASE_AMOUNT_INR,
  CouponCode,
  evaluateCoursePricing,
  signCourseQuote,
  verifyCourseQuote,
} from "@/lib/courseCoupons";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const couponCode =
      typeof body?.couponCode === "string" ? body.couponCode.trim() : "";
    const quoteToken =
      typeof body?.quoteToken === "string" ? body.quoteToken.trim() : "";

    const phoneDigits = phone.replace(/\D/g, "");
    if (!name || !email.includes("@") || phoneDigits.length < 10) {
      return NextResponse.json(
        { error: "Name, email, and WhatsApp number are required." },
        { status: 400 }
      );
    }

    const nowMs = Date.now();
    let baseAmount = COURSE_BASE_AMOUNT_INR;
    let finalAmount = COURSE_BASE_AMOUNT_INR;
    let discountPercent = 0;
    let appliedCoupon: CouponCode | null = null;

    if (quoteToken) {
      const verifiedQuote = verifyCourseQuote(quoteToken, nowMs);
      if (!verifiedQuote) {
        return NextResponse.json(
          {
            error:
              "Coupon quote expired or invalid. Please re-apply your coupon code.",
          },
          { status: 400 }
        );
      }

      if (
        couponCode &&
        couponCode.toUpperCase() !== (verifiedQuote.coupon || "")
      ) {
        const freshEval = evaluateCoursePricing(couponCode, nowMs);
        if (!freshEval.valid) {
          return NextResponse.json(
            { error: freshEval.message },
            { status: 400 }
          );
        }
        baseAmount = freshEval.baseAmount;
        finalAmount = freshEval.finalAmount;
        discountPercent = freshEval.discountPercent;
        appliedCoupon = freshEval.appliedCoupon;
      } else {
        baseAmount = verifiedQuote.baseAmount;
        finalAmount = verifiedQuote.finalAmount;
        discountPercent = verifiedQuote.discountPercent;
        appliedCoupon = verifiedQuote.coupon;
      }
    } else if (couponCode) {
      const evaluated = evaluateCoursePricing(couponCode, nowMs);
      if (!evaluated.valid) {
        return NextResponse.json(
          { error: evaluated.message },
          { status: 400 }
        );
      }
      baseAmount = evaluated.baseAmount;
      finalAmount = evaluated.finalAmount;
      discountPercent = evaluated.discountPercent;
      appliedCoupon = evaluated.appliedCoupon;
    }

    const accountId = (process.env.ZOHO_PAYMENTS_ACCOUNT_ID || "").trim();
    const apiKey = (
      process.env.NEXT_PUBLIC_ZOHO_PAYMENTS_API_KEY ||
      process.env.ZOHO_PAYMENTS_API_KEY ||
      ""
    ).trim();

    if (!accountId || !apiKey) {
      console.error("Course Checkout Config Missing:", {
        hasAccountId: Boolean(accountId),
        hasApiKey: Boolean(apiKey),
      });
      return NextResponse.json(
        { error: "Unable to create Zoho payment session." },
        { status: 500 }
      );
    }

    const orderRef = `PA-CRS-${crypto
      .randomBytes(3)
      .toString("hex")
      .toUpperCase()}`;
    const accessToken = await getZohoAccessToken();

    const zohoRes = await fetch(
      `https://payments.zoho.in/api/v1/paymentsessions?account_id=${encodeURIComponent(
        accountId
      )}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Zoho-oauthtoken ${accessToken}`,
        },
        body: JSON.stringify({
          amount: finalAmount.toFixed(2),
          currency: "INR",
          description: appliedCoupon
            ? `Three Months Course in Investment (${appliedCoupon})`
            : "Three Months Course in Investment",
          reference_number: orderRef,
          meta_data: [
            { key: "student_name", value: name },
            { key: "student_email", value: email },
            { key: "student_phone", value: phone },
            { key: "coupon_code", value: appliedCoupon || "NONE" },
          ],
        }),
        signal: AbortSignal.timeout(10000),
      }
    );

    const data = await zohoRes.json().catch(() => ({}));
    const sessionId =
      data?.payments_session?.payments_session_id || data?.payments_session_id;

    if (!zohoRes.ok || !sessionId) {
      console.error("Zoho Course Session Failed:", data);
      return NextResponse.json(
        { error: "Unable to create Zoho payment session." },
        { status: 502 }
      );
    }

    const activeQuoteToken = signCourseQuote(
      {
        valid: true,
        appliedCoupon,
        discountPercent,
        baseAmount,
        discountAmount: Math.max(0, baseAmount - finalAmount),
        finalAmount,
        message: "Verified checkout amount",
      },
      nowMs
    );

    return NextResponse.json({
      orderRef,
      payments_session_id: sessionId,
      account_id: accountId,
      api_key: apiKey,
      amount: finalAmount,
      base_amount: baseAmount,
      discount_percent: discountPercent,
      applied_coupon: appliedCoupon,
      quote_token: activeQuoteToken,
    });
  } catch (err) {
    console.error("Course Checkout API Error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
