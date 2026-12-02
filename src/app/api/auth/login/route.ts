import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { members } from "@/db/schema";
import { normaliseEmail, setSessionCookie, verifyPassword } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const email = normaliseEmail(String(body.email ?? ""));
  const password = String(body.password ?? "");

  const [member] = await db
    .select()
    .from(members)
    .where(eq(members.email, email))
    .limit(1);

  if (!member || !verifyPassword(password, member.passwordHash)) {
    return NextResponse.json({ error: "Email o password non corretti." }, { status: 401 });
  }

  await setSessionCookie(member.id);
  return NextResponse.json({
    id: member.id,
    name: member.name,
    email: member.email,
    role: member.role,
  });
}
