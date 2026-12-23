// import { NextRequest, NextResponse } from "next/server";
// import nodemailer from "nodemailer";
// import { getZohoAccessToken } from "@/lib/zoho-auth";

// function escapeHtml(str: string) {
//   return str
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#39;");
// }

// function normalizeIndianPhone(rawPhone?: string): string {
//   if (!rawPhone) return "";
//   const cleaned = rawPhone.replace(/[^\d+]/g, "");
//   if (cleaned.startsWith("+")) return cleaned;
//   if (cleaned.startsWith("91") && cleaned.length === 12) return `+${cleaned}`;
//   if (cleaned.length === 10) return `+91${cleaned}`;
//   return cleaned;
// }

// async function sendWebinarWhatsAppMessage(params: {
//   phone?: string;
//   name: string;
// }) {
//   const apiKey = (process.env.LITELINK_API_KEY || "").trim();
//   const templateName = (process.env.LITELINK_WEBINAR_TEMPLATE || "").trim();
//   const language = (process.env.LITELINK_TEMPLATE_LANG || "en").trim();
//   const zoomLink = (process.env.WEBINAR_ZOOM_JOIN_URL || "").trim();

//   const to = normalizeIndianPhone(params.phone);
//   if (!apiKey || !templateName || !to || !zoomLink) return;

//   const waRes = await fetch("https://wa.litelink.co.in/api/v1/messages", {
//     method: "POST",
//     headers: {
//       Authorization: `Bearer ${apiKey}`,
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       to,
//       type: "template",
//       template: {
//         name: templateName,
//         language,
//         variables: [params.name, zoomLink],
//       },
//     }),
//   });

//   if (!waRes.ok) {
//     const errText = await waRes.text();
//     throw new Error(`API error (${waRes.status}): ${errText}`);
//   }
// }

// async function sendZoomConfirmationEmail(
//   toEmail: string,
//   name: string,
//   paymentId: string
// ) {
//   const zoomLink = process.env.WEBINAR_ZOOM_JOIN_URL!;
//   const meetingId = process.env.WEBINAR_ZOOM_MEETING_ID || "";
//   const passcode = process.env.WEBINAR_ZOOM_PASSCODE || "";
//   const logoUrl = (process.env.WEBINAR_ACADEMY_LOGO_URL || "").trim();
//   const safeName = escapeHtml(name);
//   const safePaymentId = escapeHtml(paymentId);
//   const safeMeetingId = escapeHtml(meetingId);
//   const safePasscode = escapeHtml(passcode);
//   const safeLogoUrl = escapeHtml(logoUrl);

//   const headerLogoHtml = safeLogoUrl
//     ? `<img src="${safeLogoUrl}" alt="Prashanti Academy" width="40" height="40" style="display:inline-block;width:40px;height:40px;object-fit:contain;border-radius:8px;background:#ffffff;padding:4px;vertical-align:middle;" />`
//     : `<span style="display:inline-block;width:36px;height:36px;line-height:36px;text-align:center;border-radius:8px;background:#fbbf24;color:#05085e;font-size:13px;font-weight:900;vertical-align:middle;">Prashanti Academy</span>`;

//   const port = Number(process.env.SMTP_PORT || 465);
//   const transporter = nodemailer.createTransport({
//     host: process.env.SMTP_HOST,
//     port,
//     secure: port === 465,
//     auth: {
//       user: process.env.SMTP_USER,
//       pass: process.env.SMTP_PASS,
//     },
//   });

//   await transporter.sendMail({
//     from: `"Prashanti Academy" <${process.env.SMTP_USER}>`,
//     to: toEmail,
//     subject:
//       "Confirmed: Stock Market Analysis Webinar (03 Jan 2027) — Zoom Link",
//     html: `
//       <div style="margin:0;padding:28px 16px;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
//         <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">
//           <tr>
//             <td style="background:#05085e;padding:28px 32px;color:#ffffff;">
//             <div style="margin-bottom:14px;">
//                 ${headerLogoHtml}
//                 <span style="display:inline-block;margin-left:10px;font-size:15px;font-weight:800;letter-spacing:0.2px;color:#ffffff;vertical-align:middle;">
//                   Prashanti Academy
//                 </span>
//               </div>
//               <div style="display:inline-block;background:rgba(251,191,36,0.16);border:1px solid rgba(251,191,36,0.4);color:#fbbf24;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:4px 10px;border-radius:999px;">
//                 Seat Confirmed • ₹99 Paid
//               </div>
//               <h1 style="margin:12px 0 6px;font-size:22px;line-height:1.3;font-weight:800;color:#ffffff;">
//                 Stock Market Analysis Live Webinar
//               </h1>
//               <p style="margin:0;font-size:13px;line-height:1.5;color:#cbd5e1;">
//                 Presented by <strong style="color:#ffffff;">Rajat Prasad</strong> (30+ years in investment banking &amp; treasury)
//               </p>
//             </td>
//           </tr>

//           <tr>
//             <td style="padding:28px 32px;">
//               <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">
//                 Hi <strong>${safeName}</strong>,
//               </p>
//               <p style="margin:0 0 20px;font-size:14px;line-height:1.65;color:#334155;">
//                 Thank you for registering with <strong>Prashanti Academy</strong>. Your seat is reserved. Please save the Zoom credentials below to join the live session on time:
//               </p>

//               <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:22px;">
//                 <tr>
//                   <td style="padding:18px 20px;">
//                     <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;line-height:1.6;">
//                       <tr>
//                         <td style="padding:5px 0;color:#64748b;width:135px;">Date</td>
//                         <td style="padding:5px 0;font-weight:700;color:#0f172a;">Sunday, 03 January 2027</td>
//                       </tr>
//                       <tr>
//                         <td style="padding:5px 0;color:#64748b;">Time</td>
//                         <td style="padding:5px 0;font-weight:700;color:#0f172a;">10:00 AM – 12:30 PM IST (150 mins)</td>
//                       </tr>
//                       ${
//                         safeMeetingId
//                           ? `<tr>
//                         <td style="padding:5px 0;color:#64748b;">Meeting ID</td>
//                         <td style="padding:5px 0;font-family:monospace;font-size:14px;font-weight:700;color:#05085e;">${safeMeetingId}</td>
//                       </tr>`
//                           : ""
//                       }
//                       ${
//                         safePasscode
//                           ? `<tr>
//                         <td style="padding:5px 0;color:#64748b;">Passcode</td>
//                         <td style="padding:5px 0;font-family:monospace;font-size:14px;font-weight:700;color:#05085e;">${safePasscode}</td>
//                       </tr>`
//                           : ""
//                       }
//                       <tr>
//                         <td style="padding:5px 0;color:#64748b;">Payment Ref</td>
//                         <td style="padding:5px 0;font-family:monospace;font-size:12px;color:#475569;">${safePaymentId}</td>
//                       </tr>
//                     </table>
//                   </td>
//                 </tr>
//               </table>

//               <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:18px;">
//                 <tr>
//                   <td align="center">
//                     <a href="${zoomLink}" target="_blank" rel="noreferrer" style="display:inline-block;background:#2D8CFF;color:#ffffff;text-decoration:none;font-size:14px;font-weight:800;padding:14px 28px;border-radius:10px;">
//                       Join Live Webinar on Zoom &rarr;
//                     </a>
//                   </td>
//                 </tr>
//               </table>

//               <p style="margin:0 0 18px;font-size:12px;line-height:1.6;color:#475569;word-break:break-all;">
//                 <strong>Direct Zoom Link:</strong><br/>
//                 <a href="${zoomLink}" target="_blank" rel="noreferrer" style="color:#05085e;">${zoomLink}</a>
//               </p>

//               <div style="background:#fffbeb;border-left:4px solid #f59e0b;padding:12px 14px;border-radius:6px;font-size:12px;line-height:1.55;color:#78350f;margin-bottom:20px;">
//                 <strong>Important:</strong> Please join 5 minutes early using your registered name so the host can admit you smoothly from the waiting room.
//               </div>

//               <hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0;" />

//               <p style="margin:0 0 6px;font-size:12px;color:#475569;">
//                 Need assistance? WhatsApp us at
//                 <a href="https://wa.me/918452808533" style="color:#05085e;font-weight:700;text-decoration:none;">84528 08533</a>
//                 or visit
//                 <a href="https://prashantiacademy.in" style="color:#05085e;font-weight:700;text-decoration:none;">www.prashantiacademy.in</a>
//               </p>
//               <p style="margin:0;font-size:11px;line-height:1.5;color:#94a3b8;">
//                 For educational purposes only. No returns or investment outcomes are promised.
//               </p>
//             </td>
//           </tr>
//         </table>
//       </div>
//     `,
//   });
// }

// export async function POST(req: NextRequest) {
//   try {
//     const { payment_id, name, email, phone } = await req.json();
//     if (!payment_id || !email) {
//       return NextResponse.json(
//         { error: "Missing payment_id or email" },
//         { status: 400 }
//       );
//     }

//     const accessToken = await getZohoAccessToken();
//     const verifyRes = await fetch(
//       `https://payments.zoho.in/api/v1/payments/${payment_id}?account_id=${process.env.ZOHO_PAYMENTS_ACCOUNT_ID}`,
//       {
//         headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
//         cache: "no-store",
//       }
//     );

//     const paymentData = await verifyRes.json();
//     const status = paymentData?.payment?.status || paymentData?.status;

//     if (
//       !verifyRes.ok ||
//       (status !== "succeeded" && status !== "paid" && status !== "captured")
//     ) {
//       return NextResponse.json(
//         { error: "Payment not verified" },
//         { status: 400 }
//       );
//     }

//     const cleanName = (name || "Participant").trim();
//     const cleanPhone = typeof phone === "string" ? phone.trim() : "";

//     await sendZoomConfirmationEmail(
//       email.trim(),
//       (name || "Participant").trim(),
//       payment_id
//     );

//     try {
//       await sendWebinarWhatsAppMessage({
//         phone: cleanPhone,
//         name: cleanName,
//       });
//     } catch (waErr) {
//       console.error("Litelink WhatsApp Error:", waErr);
//     }

//     return NextResponse.json({ verified: true });
//   } catch (err) {
//     console.error("Verify API Error:", err);
//     return NextResponse.json(
//       { error: "Verification failed" },
//       { status: 500 }
//     );
//   }
// }

import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getZohoAccessToken } from "@/lib/zoho-auth";

function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeIndianPhone(rawPhone?: string): string {
  if (!rawPhone) return "";
  const cleaned = rawPhone.replace(/[^\d+]/g, "");
  if (cleaned.startsWith("+")) return cleaned;
  if (cleaned.startsWith("91") && cleaned.length === 12) return `+${cleaned}`;
  if (cleaned.length === 10) return `+91${cleaned}`;
  return cleaned;
}

async function sendWebinarWhatsAppMessage(params: {
  phone?: string;
  name: string;
}) {
  const apiKey = (process.env.LITELINK_API_KEY || "").trim();
  const templateName = (process.env.LITELINK_WEBINAR_TEMPLATE || "").trim();
  const language = (process.env.LITELINK_TEMPLATE_LANG || "en").trim();

  const to = normalizeIndianPhone(params.phone);
  if (!apiKey || !templateName || !to) return;

  const waRes = await fetch("https://wa.litelink.co.in/api/v1/messages", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      to,
      type: "template",
      template: {
        name: templateName,
        language,
        variables: [params.name],
      },
    }),
  });

  if (!waRes.ok) {
    const errText = await waRes.text();
    throw new Error(`API error (${waRes.status}): ${errText}`);
  }
}

async function sendZoomConfirmationEmail(
  toEmail: string,
  name: string,
  paymentId: string
) {
  const zoomLink = (process.env.WEBINAR_ZOOM_JOIN_URL || "").trim();
  const meetingId = (process.env.WEBINAR_ZOOM_MEETING_ID || "").trim();
  const passcode = (process.env.WEBINAR_ZOOM_PASSCODE || "").trim();
  const logoUrl = (process.env.WEBINAR_ACADEMY_LOGO_URL || "").trim();
  const safeName = escapeHtml(name);
  const safePaymentId = escapeHtml(paymentId);
  const safeMeetingId = escapeHtml(meetingId);
  const safePasscode = escapeHtml(passcode);
  const safeLogoUrl = escapeHtml(logoUrl);
  const safeZoomLink = escapeHtml(zoomLink);

  const headerLogoHtml = safeLogoUrl
    ? `<img src="${safeLogoUrl}" alt="Prashanti Academy" width="40" height="40" style="display:inline-block;width:40px;height:40px;object-fit:contain;border-radius:8px;background:#ffffff;padding:4px;vertical-align:middle;" />`
    : `<span style="display:inline-block;width:36px;height:36px;line-height:36px;text-align:center;border-radius:8px;background:#fbbf24;color:#05085e;font-size:13px;font-weight:900;vertical-align:middle;">Prashanti Academy</span>`;

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const zoomBlockHtml = zoomLink
    ? `
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:18px;">
        <tr>
          <td align="center">
            <a href="${safeZoomLink}" target="_blank" rel="noreferrer" style="display:inline-block;background:#2D8CFF;color:#ffffff;text-decoration:none;font-size:14px;font-weight:800;padding:14px 28px;border-radius:10px;">
              Join Live Webinar on Zoom &rarr;
            </a>
          </td>
        </tr>
      </table>
      <p style="margin:0 0 18px;font-size:12px;line-height:1.6;color:#475569;word-break:break-all;">
        <strong>Direct Zoom Link:</strong><br/>
        <a href="${safeZoomLink}" target="_blank" rel="noreferrer" style="color:#05085e;">${safeZoomLink}</a>
      </p>
    `
    : `
      <p style="margin:0 0 18px;font-size:13px;line-height:1.6;color:#475569;">
        Zoom joining details will be shared separately before the session.
      </p>
    `;

  await transporter.sendMail({
    from: `"Prashanti Academy" <${process.env.SMTP_USER}>`,
    to: toEmail,
    subject:
      "Confirmed: Stock Market Analysis Webinar (03 Jan 2027) — Seat Confirmed",
    html: `
      <div style="margin:0;padding:28px 16px;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="background:#05085e;padding:28px 32px;color:#ffffff;">
              <div style="margin-bottom:14px;">
                ${headerLogoHtml}
                <span style="display:inline-block;margin-left:10px;font-size:15px;font-weight:800;letter-spacing:0.2px;color:#ffffff;vertical-align:middle;">
                  Prashanti Academy
                </span>
              </div>
              <div style="display:inline-block;background:rgba(251,191,36,0.16);border:1px solid rgba(251,191,36,0.4);color:#fbbf24;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:4px 10px;border-radius:999px;">
                Seat Confirmed • ₹99 Paid
              </div>
              <h1 style="margin:12px 0 6px;font-size:22px;line-height:1.3;font-weight:800;color:#ffffff;">
                Stock Market Analysis Live Webinar
              </h1>
              <p style="margin:0;font-size:13px;line-height:1.5;color:#cbd5e1;">
                Presented by <strong style="color:#ffffff;">Rajat Prasad</strong> (25+ years in banking &amp; treasury markets)
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:28px 32px;">
              <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">
                Hi <strong>${safeName}</strong>,
              </p>
              <p style="margin:0 0 20px;font-size:14px;line-height:1.65;color:#334155;">
                Thank you for registering with <strong>Prashanti Academy</strong>. Your seat is reserved for the live session:
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:22px;">
                <tr>
                  <td style="padding:18px 20px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;line-height:1.6;">
                      <tr>
                        <td style="padding:5px 0;color:#64748b;width:135px;">Date</td>
                        <td style="padding:5px 0;font-weight:700;color:#0f172a;">Sunday, 03 January 2027</td>
                      </tr>
                      <tr>
                        <td style="padding:5px 0;color:#64748b;">Time</td>
                        <td style="padding:5px 0;font-weight:700;color:#0f172a;">11:00 AM IST</td>
                      </tr>
                     
                      <tr>
                        <td style="padding:5px 0;color:#64748b;">Payment Ref</td>
                        <td style="padding:5px 0;font-family:monospace;font-size:12px;color:#475569;">${safePaymentId}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0;" />

              <p style="margin:0 0 6px;font-size:12px;color:#475569;">
                Need assistance? WhatsApp us at
                <a href="https://wa.me/918452808533" style="color:#05085e;font-weight:700;text-decoration:none;">84528 08533</a>
                or visit
                <a href="https://prashantiacademy.in" style="color:#05085e;font-weight:700;text-decoration:none;">www.prashantiacademy.in</a>
              </p>
              <p style="margin:0;font-size:11px;line-height:1.5;color:#94a3b8;">
                For educational purposes only. No returns or investment outcomes are promised.
              </p>
            </td>
          </tr>
        </table>
      </div>
    `,
  });
}

export async function POST(req: NextRequest) {
  try {
    const { payment_id, name, email, phone } = await req.json();
    if (!payment_id || !email) {
      return NextResponse.json(
        { error: "Missing payment_id or email" },
        { status: 400 }
      );
    }

    const accessToken = await getZohoAccessToken();
    const verifyRes = await fetch(
      `https://payments.zoho.in/api/v1/payments/${payment_id}?account_id=${process.env.ZOHO_PAYMENTS_ACCOUNT_ID}`,
      {
        headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
        cache: "no-store",
      }
    );

    const paymentData = await verifyRes.json();
    const status = paymentData?.payment?.status || paymentData?.status;

    if (
      !verifyRes.ok ||
      (status !== "succeeded" && status !== "paid" && status !== "captured")
    ) {
      return NextResponse.json(
        { error: "Payment not verified" },
        { status: 400 }
      );
    }

    const cleanName = (name || "Participant").trim();
    const cleanPhone = typeof phone === "string" ? phone.trim() : "";

    await sendZoomConfirmationEmail(email.trim(), cleanName, payment_id);

    try {
      await sendWebinarWhatsAppMessage({
        phone: cleanPhone,
        name: cleanName,
      });
    } catch (waErr) {
      console.error("Litelink WhatsApp Error:", waErr);
    }

    return NextResponse.json({ verified: true });
  } catch (err) {
    console.error("Verify API Error:", err);
    return NextResponse.json(
      { error: "Verification failed" },
      { status: 500 }
    );
  }
}
