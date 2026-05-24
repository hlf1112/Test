import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getSpreadBySlug } from "@/lib/tarot/spreads";
import { drawForSpread } from "@/lib/tarot/draw";

const Schema = z.object({
  spreadSlug: z.string(),
  question: z.string().min(1).max(200)
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "参数错误" }, { status: 400 });
  }

  const spread = getSpreadBySlug(parsed.data.spreadSlug);
  if (!spread) {
    return NextResponse.json({ error: "未知牌阵" }, { status: 404 });
  }

  // 高级牌阵需要登录会员
  if (spread.isPremium) {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { error: "高级牌阵需要登录使用" },
        { status: 401 }
      );
    }
    const user = await prisma.user.findUnique({
      where: { id: (session.user as any).id },
      select: { plan: true }
    });
    if (user?.plan === "FREE") {
      return NextResponse.json(
        { error: "高级牌阵仅对会员开放，可前往会员页面升级" },
        { status: 403 }
      );
    }
  }

  // 限免次数：登录用户每日扣减 freeCreditsLeft
  const session = await getServerSession(authOptions);
  if (session?.user) {
    const userId = (session.user as any).id;
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (user && user.plan === "FREE") {
      const reset = needReset(user.creditsResetAt);
      const credits = reset ? Number(process.env.FREE_DAILY_CREDITS ?? 3) : user.freeCreditsLeft;
      if (credits <= 0) {
        return NextResponse.json(
          { error: "今日免费次数已用完，可升级会员获得无限次数" },
          { status: 429 }
        );
      }
      await prisma.user.update({
        where: { id: userId },
        data: {
          freeCreditsLeft: credits - 1,
          creditsResetAt: reset ? new Date() : user.creditsResetAt
        }
      });
    }
  }

  const drawn = drawForSpread(spread);
  return NextResponse.json({ drawn, spread: { slug: spread.slug, nameZh: spread.nameZh } });
}

function needReset(last: Date): boolean {
  const now = new Date();
  return (
    now.getFullYear() !== last.getFullYear() ||
    now.getMonth() !== last.getMonth() ||
    now.getDate() !== last.getDate()
  );
}
