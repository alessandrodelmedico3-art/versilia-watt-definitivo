import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { members } from "@/db/schema";
import {
  hashPassword,
  isValidEmail,
  normaliseEmail,
  setSessionCookie,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const name = String(body.name ?? "").trim();
  const email = normaliseEmail(String(body.email ?? ""));
  const password = String(body.password ?? "");

  if (name.length < 2) {
    return NextResponse.json({ error: "Inserisci nome e cognome (almeno 2 caratteri)." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Inserisci un indirizzo email valido." }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ error: "La password deve avere almeno 8 caratteri." }, { status: 400 });
  }

  const [existing] = await db.select({ id: members.id }).from(members).where(eq(members.email, email)).limit(1);
  if (existing) {
    return NextResponse.json({ error: "Questa email è già registrata: prova ad accedere." }, { status: 409 });
  }

  const [created] = await db
    .insert(members)
    .values({ name, email, passwordHash: hashPassword(password) })
    .returning({ id: members.id, name: members.name, email: members.email, role: members.role });

  await setSessionCookie(created.id);
  return NextResponse.json(created, { status: 201 });
}
