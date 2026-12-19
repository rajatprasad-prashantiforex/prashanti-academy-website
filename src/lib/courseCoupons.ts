import crypto from "crypto";

export const COURSE_BASE_AMOUNT_INR = 24999;

export type CouponCode =
  | "CAMPAIGN40"
  | "WEBINAR30"
  | "SELECT25"
  | "INVEST20";

export interface CouponRule {
  code: CouponCode;
  discountPercent: number;
  audience: "CAMPAIGN" | "WEBINAR";
  startsAtIso: string;
  endsAtIso: string;
  startsAtMs: number;
  endsAtMs: number;
}

export const COUPON_RULES: Record<CouponCode, CouponRule> = {
  CAMPAIGN40: {
    code: "CAMPAIGN40",
    discountPercent: 40,
    audience: "CAMPAIGN",
    startsAtIso: "2026-12-19T00:00:00.000Z",
    endsAtIso: "2027-01-05T18:29:59.999Z",
    startsAtMs: Date.parse("2026-12-19T00:00:00.000Z"),
    endsAtMs: Date.parse("2027-01-05T18:29:59.999Z"),
  },
  WEBINAR30: {
    code: "WEBINAR30",
    discountPercent: 30,
    audience: "WEBINAR",
    startsAtIso: "2026-12-20T07:30:00.000Z",
    endsAtIso: "2026-12-21T07:30:00.000Z",
    startsAtMs: Date.parse("2026-12-20T07:30:00.000Z"),
    endsAtMs: Date.parse("2026-12-21T07:30:00.000Z"),
  },
  SELECT25: {
    code: "SELECT25",
    discountPercent: 25,
    audience: "CAMPAIGN",
    startsAtIso: "2026-12-19T00:00:00.000Z",
    endsAtIso: "2027-01-05T18:29:59.999Z",
    startsAtMs: Date.parse("2026-12-19T00:00:00.000Z"),
    endsAtMs: Date.parse("2027-01-05T18:29:59.999Z"),
  },
  INVEST20: {
    code: "INVEST20",
    discountPercent: 20,
    audience: "CAMPAIGN",
    startsAtIso: "2026-12-19T00:00:00.000Z",
    endsAtIso: "2027-01-05T18:29:59.999Z",
    startsAtMs: Date.parse("2026-12-19T00:00:00.000Z"),
    endsAtMs: Date.parse("2027-01-05T18:29:59.999Z"),
  },
};

export interface PricingEvaluation {
  valid: boolean;
  appliedCoupon: CouponCode | null;
  discountPercent: number;
  baseAmount: number;
  discountAmount: number;
  finalAmount: number;
  reason?: "EMPTY" | "INVALID_CODE" | "NOT_YET_ACTIVE" | "EXPIRED";
  message: string;
}

export function evaluateCoursePricing(
  rawCouponInput?: string | null,
  nowMs: number = Date.now(),
  baseAmount: number = COURSE_BASE_AMOUNT_INR
): PricingEvaluation {
  const normalized = (rawCouponInput || "").trim().toUpperCase();

  if (!normalized) {
    return {
      valid: true,
      appliedCoupon: null,
      discountPercent: 0,
      baseAmount,
      discountAmount: 0,
      finalAmount: baseAmount,
      message: "Standard course fee applied.",
    };
  }

  const rule = COUPON_RULES[normalized as CouponCode];
  if (!rule) {
    return {
      valid: false,
      appliedCoupon: null,
      discountPercent: 0,
      baseAmount,
      discountAmount: 0,
      finalAmount: baseAmount,
      reason: "INVALID_CODE",
      message: "Invalid coupon code.",
    };
  }

  if (nowMs < rule.startsAtMs) {
    return {
      valid: false,
      appliedCoupon: null,
      discountPercent: 0,
      baseAmount,
      discountAmount: 0,
      finalAmount: baseAmount,
      reason: "NOT_YET_ACTIVE",
      message: "This coupon code is not active yet.",
    };
  }

  if (nowMs > rule.endsAtMs) {
    return {
      valid: false,
      appliedCoupon: null,
      discountPercent: 0,
      baseAmount,
      discountAmount: 0,
      finalAmount: baseAmount,
      reason: "EXPIRED",
      message: "This coupon code has expired.",
    };
  }

  const discountAmount = Math.round((baseAmount * rule.discountPercent) / 100);
  const finalAmount = Math.max(1, baseAmount - discountAmount);

  return {
    valid: true,
    appliedCoupon: rule.code,
    discountPercent: rule.discountPercent,
    baseAmount,
    discountAmount,
    finalAmount,
    message: `${rule.code} applied (${rule.discountPercent}% off).`,
  };
}

export interface SignedQuotePayload {
  coupon: CouponCode | null;
  discountPercent: number;
  baseAmount: number;
  finalAmount: number;
  issuedAt: number;
  expiresAt: number;
  nonce: string;
}

function getSigningSecret(): string {
  const secret =
    process.env.COURSE_QUOTE_SECRET || process.env.ZOHO_CLIENT_SECRET;
  if (!secret) {
    throw new Error("Missing COURSE_QUOTE_SECRET for quote signing.");
  }
  return secret;
}

export function signCourseQuote(
  pricing: PricingEvaluation,
  nowMs: number = Date.now()
): string {
  const payload: SignedQuotePayload = {
    coupon: pricing.appliedCoupon,
    discountPercent: pricing.discountPercent,
    baseAmount: pricing.baseAmount,
    finalAmount: pricing.finalAmount,
    issuedAt: nowMs,
    expiresAt: nowMs + 15 * 60 * 1000,
    nonce: crypto.randomBytes(12).toString("hex"),
  };

  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");

  return `${encoded}.${sig}`;
}

export function verifyCourseQuote(
  token: string | undefined | null,
  nowMs: number = Date.now()
): SignedQuotePayload | null {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SignedQuotePayload;

    if (typeof parsed.finalAmount !== "number" || parsed.finalAmount <= 0) {
      return null;
    }
    if (typeof parsed.expiresAt !== "number" || nowMs > parsed.expiresAt) {
      return null;
    }

    const reCheck = evaluateCoursePricing(
      parsed.coupon,
      nowMs,
      parsed.baseAmount
    );
    if (!reCheck.valid || reCheck.finalAmount !== parsed.finalAmount) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

