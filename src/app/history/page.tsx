import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDateTime } from "@/lib/utils";
import { History as HistoryIcon, Sparkles } from "lucide-react";

export const metadata = { title: "我的占卜历史" };

export default async function HistoryPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login?callbackUrl=/history");

  const readings = await prisma.reading.findMany({
    where: { userId: (session.user as any).id },
    orderBy: { createdAt: "desc" },
    include: { spread: true },
    take: 50
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-mystic-50 flex items-center gap-2">
            <HistoryIcon className="text-gold-400" />
            我的占卜历史
          </h1>
          <p className="text-mystic-300/80 mt-1 text-sm">最近 50 次占卜记录</p>
        </div>
        <Link
          href="/divination"
          className="inline-flex items-center gap-1.5 text-sm text-gold-300 hover:underline"
        >
          <Sparkles size={14} />
          开始新占卜
        </Link>
      </div>

      {readings.length === 0 ? (
        <Card className="text-center py-16">
          <div className="text-mystic-300/70 mb-4">
            还没有占卜记录哦，命运之轮等你转动 ✦
          </div>
          <Link
            href="/divination"
            className="inline-flex items-center gap-1.5 text-gold-300 hover:underline"
          >
            <Sparkles size={14} /> 开始第一次占卜
          </Link>
        </Card>
      ) : (
        <div className="space-y-4">
          {readings.map((r) => {
            const drawn = r.drawnCards as any[];
            return (
              <Card key={r.id}>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge>{r.spread.nameZh}</Badge>
                      <span className="text-xs text-mystic-400/70">
                        {formatDateTime(r.createdAt)}
                      </span>
                    </div>
                    <div className="text-mystic-100 font-medium truncate">
                      {r.question}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-mystic-300/80 leading-relaxed">
                  抽到 {drawn?.length ?? 0} 张牌
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
