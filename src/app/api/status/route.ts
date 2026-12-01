import { connection, NextResponse } from "next/server";

export async function GET() {
  await connection();
  const configured = Boolean(process.env.GEMINI_API_KEY?.trim());
  const defaultModel = process.env.GEMINI_MODEL?.trim() || "gemini-3.8-flash";

  return NextResponse.json(
    { configured, defaultModel },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
