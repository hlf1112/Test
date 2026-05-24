import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SPREADS } from "@/lib/tarot/spreads";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export const metadata = {
  title: "选择牌阵"
};

export default function DivinationIndexPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold text-mystic-50 mb-3">选择你的牌阵</h1>
        <p className="text-mystic-300/80">每一种牌阵都对应不同的问题层次</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SPREADS.map((spread) => (
          <Link key={spread.slug} href={`/divination/${spread.slug}`} className="group">
            <Card className="h-full transition group-hover:border-gold-500/40 group-hover:scale-[1.01]">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-semibold text-mystic-100 group-hover:text-gold-300">
                  {spread.nameZh}
                </h3>
                {spread.isPremium ? (
                  <Badge variant="premium">会员</Badge>
                ) : (
                  <Badge>免费</Badge>
                )}
              </div>
              <p className="text-sm text-mystic-300/80 leading-relaxed mb-4 min-h-[60px]">
                {spread.description}
              </p>
              <div className="flex items-center text-xs text-mystic-400/80">
                <Sparkles size={12} className="mr-1" />
                {spread.cardCount} 张牌 · {spread.positions.length} 个牌位
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
