import { createHmac, randomInt, timingSafeEqual } from "crypto";

const OTP_TTL_MS = 10 * 60 * 1000;
const GRANT_TTL_MS = 30 * 60 * 1000;
const MAX_ATTEMPTS = 5;

export const OTP_COOKIE = "brochure_otp";
export const GRANT_COOKIE = "brochure_grant";

function getSecret() {
  const secret = process.env.BROCHURE_SECRET;
  if (secret && secret.length >= 16) {
    return secret;
  }
  // Dev-only fallback so the flow works without configuration. Set
  // BROCHURE_SECRET in production to invalidate tokens across deploys.
  return "one-earth-living-dev-secret-change-me";
}

function base64url(input: Buffer | string) {
  return Buffer.from(input).toString("base64url");
}

function sign(payload: string) {
  return createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const bufferA = Buffer.from(a);
  const bufferB = Buffer.from(b);
  if (bufferA.length !== bufferB.length) {
    return false;
  }
  return timingSafeEqual(bufferA, bufferB);
}

export type LeadDetails = {
  name: string;
  email: string;
  company: string;
};

type OtpPayload = LeadDetails & {
  code: string;
  attempts: number;
  expiresAt: number;
};

type GrantPayload = {
  email: string;
  expiresAt: number;
};

export function generateOtpCode() {
  return randomInt(0, 1_000_000).toString().padStart(6, "0");
}

function encode<T>(payload: T) {
  const body = base64url(JSON.stringify(payload));
  return `${body}.${sign(body)}`;
}

function decode<T>(token: string | undefined | null): T | null {
  if (!token) {
    return null;
  }
  const [body, signature] = token.split(".");
  if (!body || !signature) {
    return null;
  }
  if (!safeEqual(signature, sign(body))) {
    return null;
  }
  try {
    return JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

export function createOtpToken(lead: LeadDetails, code: string) {
  const payload: OtpPayload = {
    ...lead,
    code,
    attempts: 0,
    expiresAt: Date.now() + OTP_TTL_MS
  };
  return encode(payload);
}

type OtpResult =
  | { status: "ok"; lead: LeadDetails }
  | { status: "expired" }
  | { status: "too-many-attempts" }
  | { status: "invalid"; token: string }
  | { status: "missing" };

export function verifyOtpToken(token: string | undefined | null, code: string): OtpResult {
  const payload = decode<OtpPayload>(token);
  if (!payload) {
    return { status: "missing" };
  }
  if (Date.now() > payload.expiresAt) {
    return { status: "expired" };
  }
  if (payload.attempts >= MAX_ATTEMPTS) {
    return { status: "too-many-attempts" };
  }

  const submitted = code.trim();
  if (safeEqual(submitted, payload.code)) {
    return {
      status: "ok",
      lead: { name: payload.name, email: payload.email, company: payload.company }
    };
  }

  const next: OtpPayload = { ...payload, attempts: payload.attempts + 1 };
  return { status: "invalid", token: encode(next) };
}

export function createDownloadGrant(email: string) {
  const payload: GrantPayload = { email, expiresAt: Date.now() + GRANT_TTL_MS };
  return encode(payload);
}

export function verifyDownloadGrant(token: string | undefined | null) {
  const payload = decode<GrantPayload>(token);
  if (!payload || Date.now() > payload.expiresAt) {
    return null;
  }
  return payload;
}

export const cookieMaxAge = {
  otp: OTP_TTL_MS / 1000,
  grant: GRANT_TTL_MS / 1000
};
