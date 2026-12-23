import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getZohoAccessToken } from "@/lib/zoho-auth";

export async function POST(req: NextRequest) {
//     return NextResponse.json(
//     { error: "Webinar registrations are now closed." },
//     { status: 403 }
//   );
  try {
    const { name, email, phone } = await req.json();

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Name, email, and WhatsApp number are required." },
        { status: 400 }
      );
    }

    const orderRef = `PA-WEB-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const accessToken = await getZohoAccessToken();

    const zohoRes = await fetch(
      `https://payments.zoho.in/api/v1/paymentsessions?account_id=${process.env.ZOHO_PAYMENTS_ACCOUNT_ID}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Zoho-oauthtoken ${accessToken}`,
        },
        body: JSON.stringify({
          amount: "99.00",
          currency: "INR",
          description: "Stock Market Analysis Webinar - 03 Jan 2027",
          reference_number: orderRef,
          meta_data: [
            { key: "attendee_name", value: name },
            { key: "attendee_email", value: email },
            { key: "attendee_phone", value: phone },
          ],
        }),
      }
    );

    const data = await zohoRes.json();
    const sessionId =
      data?.payments_session?.payments_session_id || data?.payments_session_id;

    if (!zohoRes.ok || !sessionId) {
      console.error("Zoho Session Failed:", data);
      return NextResponse.json(
        { error: "Unable to create Zoho payment session." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      orderRef,
      payments_session_id: sessionId,
      account_id: process.env.ZOHO_PAYMENTS_ACCOUNT_ID,
      api_key: process.env.NEXT_PUBLIC_ZOHO_PAYMENTS_API_KEY,
    });
  } catch (err) {
    console.error("Checkout API Error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}