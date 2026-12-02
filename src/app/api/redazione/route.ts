import { NextRequest, NextResponse } from "next/server";
import { apriRedazione, chiudiRedazione, passwordCorretta, redazioneAutenticata } from "@/lib/redazione";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ autenticata: await redazioneAutenticata() });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const password = String(body.password ?? "");

  if (!passwordCorretta(password)) {
    return NextResponse.json({ error: "Password errata." }, { status: 401 });
  }
  await apriRedazione();
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  await chiudiRedazione();
  return NextResponse.json({ ok: true });
}
