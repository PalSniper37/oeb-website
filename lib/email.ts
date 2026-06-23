import { Resend } from "resend";
import type { LeadDetails } from "@/lib/brochure-token";

const FROM = process.env.BROCHURE_FROM_EMAIL ?? "One Earth Living <onboarding@resend.dev>";
const LEAD_INBOX = process.env.BROCHURE_LEAD_EMAIL ?? "anjali.garad@oneearthbeyond.com";

let resend: Resend | null = null;

function getResend() {
  if (!process.env.RESEND_API_KEY) {
    return null;
  }
  if (!resend) {
    resend = new Resend(process.env.RESEND_API_KEY);
  }
  return resend;
}

export async function sendOtpEmail(to: string, code: string) {
  const client = getResend();

  if (!client) {
    // No provider configured yet: log the code so the flow is testable in dev.
    console.warn(
      `[brochure] RESEND_API_KEY not set. Verification code for ${to}: ${code}`
    );
    return { delivered: false as const, code };
  }

  console.log(`[brochure] sending OTP to=${to} from=${FROM}`);
  const sendResult = await client.emails.send({
    from: FROM,
    to,
    subject: "Your One Earth Living brochure code",
    html: `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:480px;margin:0 auto;color:#2a2e27">
        <h2 style="color:#4a6741;letter-spacing:0.06em">One Earth Living</h2>
        <p>Use the verification code below to download the NFC board brochure.</p>
        <p style="font-size:32px;font-weight:700;letter-spacing:0.3em;color:#2d3f28;margin:24px 0">${code}</p>
        <p style="color:#8e9289">This code expires in 10 minutes. If you did not request it, you can ignore this email.</p>
      </div>
    `,
    text: `Your One Earth Living brochure verification code is ${code}. It expires in 10 minutes.`
  });

  console.log(`[brochure] OTP send result id=${sendResult.data?.id} error=${JSON.stringify(sendResult.error)}`);
  if (sendResult.error) {
    throw new Error(`Resend error: ${sendResult.error.message}`);
  }
  return { delivered: true as const };
}

export async function sendLeadEmail(lead: LeadDetails) {
  const client = getResend();

  if (!client) {
    console.warn(
      `[brochure] New (unsent) lead — name: ${lead.name}, email: ${lead.email}, company: ${lead.company}`
    );
    return { delivered: false as const };
  }

  await client.emails.send({
    from: FROM,
    to: LEAD_INBOX,
    replyTo: lead.email,
    subject: `Brochure download — ${lead.name}${lead.company ? ` (${lead.company})` : ""}`,
    html: `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:520px;margin:0 auto;color:#2a2e27">
        <h2 style="color:#4a6741;letter-spacing:0.06em">New brochure download</h2>
        <p>A verified visitor just downloaded the NFC board brochure.</p>
        <table style="border-collapse:collapse;width:100%">
          <tr><td style="padding:8px 0;color:#8e9289">Name</td><td style="padding:8px 0;font-weight:600">${lead.name}</td></tr>
          <tr><td style="padding:8px 0;color:#8e9289">Email</td><td style="padding:8px 0;font-weight:600">${lead.email}</td></tr>
          <tr><td style="padding:8px 0;color:#8e9289">Company</td><td style="padding:8px 0;font-weight:600">${lead.company || "—"}</td></tr>
        </table>
      </div>
    `,
    text: `New brochure download.\nName: ${lead.name}\nEmail: ${lead.email}\nCompany: ${lead.company || "—"}`
  });

  return { delivered: true as const };
}
