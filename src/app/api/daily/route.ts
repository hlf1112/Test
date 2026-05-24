import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { drawSingle } from "@/lib/tarot/draw";
import { getCardById } from "@/data/cards";

function todayStart(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "未登录" }, { status: 401 });
  const userId = (session.user as any).id;

  const existing = await prisma.dailyCard.findUnique({
    where: { userId_date: { userId, date: todayStart() } }
  });
  if (!existing) return NextResponse.json({ card: null });

  const card = getCardById(existing.cardId);
  return NextResponse.json({ card, reversed: existing.reversed, date: existing.date });
}

export async function POST() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "未登录" }, { status: 401 });
  const userId = (session.user as any).id;

  // 一天一次（已抽过则返回旧的）
  const existing = await prisma.dailyCard.findUnique({
    where: { userId_date: { userId, date: todayStart() } }
  });
  if (existing) {
    const card = getCardById(existing.cardId);
    return NextResponse.json({ card, reversed: existing.reversed, date: existing.date });
  }

  const drawn = drawSingle();
  const created = await prisma.dailyCard.create({
    data: {
      userId,
      cardId: drawn.cardId,
      reversed: drawn.reversed,
      date: todayStart()
    }
  });
  return NextResponse.json({
    card: drawn.card,
    reversed: created.reversed,
    date: created.date
  });
}
