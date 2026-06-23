import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { sendLeadEmail } from "@/lib/email";
import {
  OTP_COOKIE,
  GRANT_COOKIE,
  verifyOtpToken,
  createDownloadGrant,
  cookieMaxAge
} from "@/lib/brochure-token";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { code?: string };
    const code = body.code?.trim() ?? "";

    if (!/^\d{6}$/.test(code)) {
      return NextResponse.json({ error: "Enter the 6-digit code." }, { status: 400 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(OTP_COOKIE)?.value;
    const result = verifyOtpToken(token, code);

    if (result.status === "ok") {
      const grant = createDownloadGrant(result.lead.email);
      cookieStore.set(GRANT_COOKIE, grant, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: cookieMaxAge.grant
      });
      cookieStore.delete(OTP_COOKIE);

      // Capture the lead. Don't fail the verification if the email send hiccups.
      try {
        await sendLeadEmail(result.lead);
      } catch (error) {
        console.error("[brochure] lead notification failed", error);
      }

      return NextResponse.json({ ok: true });
    }

    if (result.status === "invalid") {
      cookieStore.set(OTP_COOKIE, result.token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: cookieMaxAge.otp
      });
      return NextResponse.json({ error: "That code is incorrect. Try again." }, { status: 400 });
    }

    if (result.status === "too-many-attempts") {
      cookieStore.delete(OTP_COOKIE);
      return NextResponse.json(
        { error: "Too many attempts. Please request a new code." },
        { status: 429 }
      );
    }

    if (result.status === "expired") {
      cookieStore.delete(OTP_COOKIE);
      return NextResponse.json(
        { error: "This code expired. Please request a new one." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "No active request found. Please start again." },
      { status: 400 }
    );
  } catch {
    return NextResponse.json({ error: "Verification failed. Please try again." }, { status: 500 });
  }
}
