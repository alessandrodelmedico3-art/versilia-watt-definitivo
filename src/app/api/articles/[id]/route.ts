import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { articles } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const countView = new URL(req.url).searchParams.get("view") !== "0";

  if (!countView) {
    const [row] = await db
      .select()
      .from(articles)
      .where(eq(articles.id, Number(id)));
    if (!row)
      return NextResponse.json({ error: "Non trovato" }, { status: 404 });
    return NextResponse.json(row);
  }

  const [row] = await db
    .update(articles)
    .set({ views: sql`${articles.views} + 1` })
    .where(eq(articles.id, Number(id)))
    .returning();

  if (!row) return NextResponse.json({ error: "Non trovato" }, { status: 404 });
  return NextResponse.json(row);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();
  const allowed: Record<string, unknown> = {};
  for (const key of [
    "title",
    "subtitle",
    "content",
    "category",
    "author",
    "imageUrl",
    "pageNumber",
    "isFeatured",
    "status",
  ]) {
    if (body[key] !== undefined) allowed[key] = body[key];
  }
  if (allowed.pageNumber !== undefined)
    allowed.pageNumber = Number(allowed.pageNumber);

  if (allowed.status === "published") {
    allowed.publishedAt = new Date();
  }

  const [updated] = await db
    .update(articles)
    .set(allowed)
    .where(eq(articles.id, Number(id)))
    .returning();

  if (!updated)
    return NextResponse.json({ error: "Non trovato" }, { status: 404 });
  return NextResponse.json(updated);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await db.delete(articles).where(eq(articles.id, Number(id)));
  return NextResponse.json({ ok: true });
}
