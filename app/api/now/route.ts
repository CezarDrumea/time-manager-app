import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  const now = new Date();

  return NextResponse.json(
    {
      iso: now.toISOString(),
      unix: Math.floor(now.getTime() / 1000),
      locale: now.toLocaleString("en-US", {
        dateStyle: "full",
        timeStyle: "long",
      }),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    },
  );
}
