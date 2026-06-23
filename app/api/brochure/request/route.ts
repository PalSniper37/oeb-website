import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { sendOtpEmail } from "@/lib/email";
import {
  OTP_COOKIE,
  GRANT_COOKIE,
  createOtpToken,
  generateOtpCode,
  cookieMaxAge
} from "@/lib/brochure-token";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      company?: string;
    };

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim().toLowerCase() ?? "";
    const company = body.company?.trim() ?? "";

    if (!name) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!company) {
      return NextResponse.json({ error: "Please enter your company name." }, { status: 400 });
    }

    const code = generateOtpCode();
    const result = await sendOtpEmail(email, code);
    const token = createOtpToken({ name, email, company }, code);

    const cookieStore = await cookies();
    cookieStore.set(OTP_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: cookieMaxAge.otp
    });
    // Any previous grant is no longer valid for a fresh request.
    cookieStore.delete(GRANT_COOKIE);

    return NextResponse.json({
      ok: true,
      delivered: result.delivered,
      // Only surfaced in dev when no email provider is configured.
      devCode: result.delivered ? undefined : result.code
    });
  } catch {
    return NextResponse.json(
      { error: "Could not send the verification code. Please try again." },
      { status: 500 }
    );
  }
}
