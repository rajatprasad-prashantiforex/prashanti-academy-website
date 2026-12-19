import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { COURSE_BASE_AMOUNT_INR, verifyCourseQuote } from "@/lib/courseCoupons";

function normalizeIndianPhone(raw?: string): string | null {
  if (!raw) return null;
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+${digits}`;
  if (digits.length >= 10 && digits.length <= 15) return `+${digits}`;
  return null;
}

async function getZohoAccessToken(): Promise<string> {
  const clientId = (process.env.ZOHO_CLIENT_ID || "").trim();
  const clientSecret = (process.env.ZOHO_CLIENT_SECRET || "").trim();
  const refreshToken = (process.env.ZOHO_REFRESH_TOKEN || "").trim();
  const accountsUrl = (
    process.env.ZOHO_ACCOUNTS_URL || "https://accounts.zoho.in"
  ).trim();

  const params = new URLSearchParams({
    grant_type: "refresh_token",
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: refreshToken,
  });

  const res = await fetch(`${accountsUrl}/oauth/v2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params.toString(),
    signal: AbortSignal.timeout(10000),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.access_token) {
    throw new Error(data?.error || "Failed to refresh Zoho access token.");
  }

  return data.access_token as string;
}

async function verifyZohoPayment(paymentId: string): Promise<{
  verified: boolean;
  paidAmount: number | null;
}> {
  const accountId = (process.env.ZOHO_PAYMENTS_ACCOUNT_ID || "").trim();
  const paymentsBaseUrl = (
    process.env.ZOHO_PAYMENTS_API_URL || "https://payments.zoho.in/api/v1"
  ).trim();

  const accessToken = await getZohoAccessToken();

  const res = await fetch(
    `${paymentsBaseUrl}/payments/${encodeURIComponent(
      paymentId
    )}?account_id=${encodeURIComponent(accountId)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Zoho-oauthtoken ${accessToken}`,
      },
      signal: AbortSignal.timeout(10000),
    }
  );

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { verified: false, paidAmount: null };
  }

  const paymentObj = data?.payment || data;
  const status = String(paymentObj?.status || "").toLowerCase();
  const isPaid = ["succeeded", "paid", "captured", "completed"].includes(
    status
  );
  const rawAmount = Number(paymentObj?.amount);

  return {
    verified: isPaid,
    paidAmount: Number.isFinite(rawAmount) ? rawAmount : null,
  };
}

async function sendCourseConfirmationEmail(params: {
  toEmail: string;
  name: string;
  paymentId: string;
  amountPaid: number;
  couponCode: string | null;
}) {
  const host = (process.env.SMTP_HOST || "").trim();
  const port = Number(process.env.SMTP_PORT || 465);
  const user = (process.env.SMTP_USER || "").trim();
  const pass = (process.env.SMTP_PASS || "").trim();

  if (!host || !user || !pass) {
    throw new Error("SMTP configuration missing.");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"Prashanti Academy" <${user}>`,
    to: params.toEmail,
    bcc: user,
    subject:
      "Confirmed: Three Months Course in Investment — Prashanti Academy",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a; max-width: 600px;">
        <h2 style="color: #05085E; margin-bottom: 8px;">Enrollment Confirmed</h2>
        <p>Hi <strong>${params.name}</strong>,</p>
        <p>Thank you for enrolling in the <strong>Three Months Course in Investment</strong> with <strong>Rajat Prasad</strong> at <strong>Prashanti Academy</strong>. This email acknowledges your enrollment and payment.</p>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; margin: 16px 0;">
          <p style="margin: 4px 0;"><strong>Course Start:</strong> 9 January 2027 (Weekend Batches)</p>
          <p style="margin: 4px 0;"><strong>Amount Paid:</strong> ₹${params.amountPaid.toLocaleString(
            "en-IN"
          )}</p>
          ${
            params.couponCode
              ? `<p style="margin: 4px 0;"><strong>Coupon Applied:</strong> ${params.couponCode}</p>`
              : ""
          }
          <p style="margin: 4px 0;"><strong>Payment Reference:</strong> ${
            params.paymentId
          }</p>
        </div>
        <p style="font-size: 13px; color: #475569;">Session access details are not included here and will be shared separately closer to batch onboarding.</p>
        <p>For assistance, reply to this email or WhatsApp <strong>+91 84528 08533</strong>.</p>
        <p style="margin-top: 20px;">Regards,<br/><strong>Prashanti Academy</strong></p>
      </div>
    `,
  });
}

async function sendCourseWhatsAppMessage(params: {
  phone?: string;
  name: string;
}) {
  const apiKey = (process.env.LITELINK_API_KEY || "").trim();
  const templateName = (process.env.LITELINK_COURSE_TEMPLATE || "").trim();
  const language = (process.env.LITELINK_TEMPLATE_LANG || "en").trim();

  const to = normalizeIndianPhone(params.phone);
  if (!apiKey || !templateName || !to) return;

  const payload = JSON.stringify({
    to,
    type: "template",
    template: {
      name: templateName,
      language,
      variables: [params.name],
    },
  });

  for (let attempt = 1; attempt <= 2; attempt++) {
    const waRes = await fetch("https://wa.litelink.co.in/api/v1/messages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: payload,
      signal: AbortSignal.timeout(10000),
    });

    if (waRes.ok) return;

    const errText = await waRes.text();
    if (attempt === 2) {
      throw new Error(`Litelink WhatsApp error (${waRes.status}): ${errText}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 2500));
  }
}

async function logCourseEnrollmentToSheet(params: {
  name: string;
  email: string;
  phone: string;
  couponCode: string | null;
  amountPaid: number;
  paymentId: string;
}) {
  const webhookUrl = (
    process.env.COURSE_SHEET_WEBHOOK_URL ||
    ""
  ).trim();
  if (!webhookUrl) return;

  const istTimestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "medium",
  });

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      program: "Three Months Course in Investment",
      timestamp: istTimestamp,
      name: params.name,
      email: params.email,
      phone: params.phone,
      coupon: params.couponCode || "NONE",
      amount: params.amountPaid,
      payment_id: params.paymentId,
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Sheet webhook error (${res.status}): ${errText}`);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const paymentId =
      typeof body?.payment_id === "string" ? body.payment_id.trim() : "";
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const quoteToken =
      typeof body?.quote_token === "string" ? body.quote_token.trim() : "";

    if (!paymentId || !name || !email) {
      return NextResponse.json(
        { error: "Missing payment or student details." },
        { status: 400 }
      );
    }

    const verifiedQuote = quoteToken
      ? verifyCourseQuote(quoteToken, Date.now())
      : null;
    const expectedAmount = verifiedQuote
      ? verifiedQuote.finalAmount
      : COURSE_BASE_AMOUNT_INR;
    const appliedCoupon = verifiedQuote ? verifiedQuote.coupon : null;

    const zohoResult = await verifyZohoPayment(paymentId);
    if (!zohoResult.verified) {
      return NextResponse.json(
        { error: "Payment could not be verified with Zoho Payments." },
        { status: 400 }
      );
    }

    if (
      zohoResult.paidAmount !== null &&
      Math.abs(zohoResult.paidAmount - expectedAmount) > 1
    ) {
      return NextResponse.json(
        { error: "Paid amount does not match expected course fee." },
        { status: 400 }
      );
    }

    const finalAmountPaid = zohoResult.paidAmount ?? expectedAmount;

    try {
      await sendCourseConfirmationEmail({
        toEmail: email,
        name,
        paymentId,
        amountPaid: finalAmountPaid,
        couponCode: appliedCoupon,
      });
    } catch (emailErr) {
      console.error("Course Confirmation Email Error:", emailErr);
    }

    try {
      await sendCourseWhatsAppMessage({ phone, name });
    } catch (waErr) {
      console.error("Course WhatsApp Error:", waErr);
    }

    try {
      await logCourseEnrollmentToSheet({
        name,
        email,
        phone,
        couponCode: appliedCoupon,
        amountPaid: finalAmountPaid,
        paymentId,
      });
    } catch (sheetErr) {
      console.error("Course Sheet Log Error:", sheetErr);
    }

    return NextResponse.json({
      verified: true,
      payment_id: paymentId,
      amount: finalAmountPaid,
      coupon: appliedCoupon,
    });
  } catch (err: any) {
    console.error("Course Verify Route Error:", err);
    return NextResponse.json(
      { error: err?.message || "Payment verification failed." },
      { status: 500 }
    );
  }
}