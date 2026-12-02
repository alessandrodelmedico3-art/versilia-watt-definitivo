import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { comments } from "@/db/schema";
import { asc, eq } from "drizzle-orm";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const rows = await db
    .select()
    .from(comments)
    .where(eq(comments.articleId, Number(id)))
    .orderBy(asc(comments.createdAt));
  return NextResponse.json(rows);
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();
  const { authorName, content } = body;

  if (!authorName?.trim() || !content?.trim()) {
    return NextResponse.json(
      { error: "Nome e commento sono obbligatori" },
      { status: 400 }
    );
  }

  const [created] = await db
    .insert(comments)
    .values({
      articleId: Number(id),
      authorName: authorName.trim().slice(0, 60),
      content: content.trim().slice(0, 1000),
    })
    .returning();

  return NextResponse.json(created, { status: 201 });
}
