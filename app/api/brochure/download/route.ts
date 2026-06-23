import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { readFile } from "fs/promises";
import path from "path";
import { GRANT_COOKIE, verifyDownloadGrant } from "@/lib/brochure-token";

const BROCHURE_PATH = path.join(process.cwd(), "assets", "brochure", "one-earth-nfc-brochure.pdf");
const DOWNLOAD_NAME = "One-Earth-Living-NFC-Brochure.pdf";

export async function GET() {
  const cookieStore = await cookies();
  const grant = verifyDownloadGrant(cookieStore.get(GRANT_COOKIE)?.value);

  if (!grant) {
    return NextResponse.json(
      { error: "Please verify your email before downloading." },
      { status: 403 }
    );
  }

  try {
    const file = await readFile(BROCHURE_PATH);
    return new NextResponse(new Uint8Array(file), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${DOWNLOAD_NAME}"`,
        "Content-Length": String(file.length),
        "Cache-Control": "no-store"
      }
    });
  } catch (error) {
    console.error("[brochure] failed to read brochure file", error);
    return NextResponse.json({ error: "Brochure is temporarily unavailable." }, { status: 500 });
  }
}
