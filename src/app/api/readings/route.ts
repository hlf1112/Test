import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const Schema = z.object({
  spreadSlug: z.string(),
  question: z.string().min(1).max(200),
  drawn: z.array(
    z.object({
      cardId: z.string(),
      position: z.number().int(),
      reversed: z.boolean()
    })
  ),
  aiInterpret: z.string().optional()
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }
  const userId = (session.user as any).id;

  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "参数错误" }, { status: 400 });
  }

  // 通过 slug 找到 spread 记录（若未在数据库则按需创建）
  let spread = await prisma.spread.findUnique({ where: { slug: parsed.data.spreadSlug } });
  if (!spread) {
    return NextResponse.json({ error: "牌阵不存在，请先执行 db:seed" }, { status: 500 });
  }

  const reading = await prisma.reading.create({
    data: {
      userId,
      spreadId: spread.id,
      question: parsed.data.question,
      drawnCards: parsed.data.drawn,
      aiInterpret: parsed.data.aiInterpret ?? null
    }
  });

  return NextResponse.json({ reading: { id: reading.id } });
}
