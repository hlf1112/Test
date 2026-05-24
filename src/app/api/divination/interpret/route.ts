import { z } from "zod";
import { getSpreadBySlug } from "@/lib/tarot/spreads";
import { getCardById } from "@/data/cards";
import { streamInterpret } from "@/lib/ai/deepseek";
import type { DrawnCard } from "@/lib/tarot/draw";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const Schema = z.object({
  spreadSlug: z.string(),
  question: z.string().min(1).max(200),
  drawn: z
    .array(
      z.object({
        cardId: z.string(),
        position: z.number().int().min(0),
        reversed: z.boolean()
      })
    )
    .min(1)
    .max(12)
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return new Response("参数错误", { status: 400 });
  }
  const { spreadSlug, question, drawn } = parsed.data;
  const spread = getSpreadBySlug(spreadSlug);
  if (!spread) return new Response("未知牌阵", { status: 404 });

  // 校验抽牌结果，防止前端伪造未知卡牌 id
  const enriched: DrawnCard[] = [];
  for (const d of drawn) {
    const card = getCardById(d.cardId);
    if (!card) return new Response(`未知卡牌: ${d.cardId}`, { status: 400 });
    const pos = spread.positions[d.position];
    if (!pos) return new Response(`无效牌位: ${d.position}`, { status: 400 });
    enriched.push({
      cardId: d.cardId,
      position: d.position,
      positionName: pos.nameZh,
      reversed: d.reversed,
      card
    });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of streamInterpret({ spread, question, drawn: enriched })) {
          controller.enqueue(encoder.encode(chunk));
        }
      } catch (e: any) {
        controller.enqueue(encoder.encode(`\n[错误] ${e?.message ?? e}`));
      } finally {
        controller.close();
      }
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}
