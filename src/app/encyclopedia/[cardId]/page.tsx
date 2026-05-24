import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { ALL_CARDS, getCardById } from "@/data/cards";
import { TarotCard } from "@/components/tarot/TarotCard";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function generateStaticParams() {
  return ALL_CARDS.map((c) => ({ cardId: c.id }));
}

export function generateMetadata({ params }: { params: { cardId: string } }) {
  const card = getCardById(params.cardId);
  return {
    title: card ? `${card.nameZh} - ${card.nameEn}` : "未知卡牌"
  };
}

const SUIT_NAME: Record<string, string> = {
  WANDS: "权杖",
  CUPS: "圣杯",
  SWORDS: "宝剑",
  PENTACLES: "星币"
};

export default function CardDetailPage({ params }: { params: { cardId: string } }) {
  const card = getCardById(params.cardId);
  if (!card) notFound();

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link
        href="/encyclopedia"
        className="inline-flex items-center gap-1 text-sm text-mystic-300 hover:text-gold-300 mb-6"
      >
        <ChevronLeft size={16} /> 返回百科
      </Link>

      <div className="grid md:grid-cols-[280px_1fr] gap-10">
        {/* 左：牌面 */}
        <div className="flex flex-col items-center">
          <TarotCard card={card} flipped size="lg" showName={false} />
          <div className="mt-4 text-center">
            <h1 className="text-2xl font-serif font-bold text-mystic-50">{card.nameZh}</h1>
            <div className="text-mystic-400/70 text-sm">{card.nameEn}</div>
            <div className="flex justify-center gap-2 mt-3 flex-wrap">
              <Badge>{card.arcana === "MAJOR" ? "大阿尔卡纳" : "小阿尔卡纳"}</Badge>
              {card.suit && <Badge>{SUIT_NAME[card.suit]}</Badge>}
              {card.element && <Badge>元素 · {card.element}</Badge>}
              <Badge>编号 {card.number}</Badge>
            </div>
          </div>
        </div>

        {/* 右：详细 */}
        <div className="space-y-5">
          {/* 关键词 */}
          <Card>
            <h2 className="text-lg font-semibold text-mystic-100 mb-3">关键词</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-emerald-400 mb-2">正位</div>
                <div className="flex flex-wrap gap-1.5">
                  {card.keywordsUp.map((k, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-full bg-emerald-900/30 border border-emerald-700/40 text-xs text-emerald-200"
                    >
                      {k}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs text-amber-400 mb-2">逆位</div>
                <div className="flex flex-wrap gap-1.5">
                  {card.keywordsDown.map((k, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-full bg-amber-900/30 border border-amber-700/40 text-xs text-amber-200"
                    >
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* 含义 */}
          <Card>
            <h2 className="text-lg font-semibold text-mystic-100 mb-3">综合含义</h2>
            <Section label="正位" color="emerald" text={card.meaningUp} />
            <Section label="逆位" color="amber" text={card.meaningDown} />
          </Card>

          {/* 爱情 */}
          {(card.loveUp || card.loveDown) && (
            <Card>
              <h2 className="text-lg font-semibold text-mystic-100 mb-3">爱情</h2>
              {card.loveUp && <Section label="正位" color="emerald" text={card.loveUp} />}
              {card.loveDown && <Section label="逆位" color="amber" text={card.loveDown} />}
            </Card>
          )}

          {/* 事业 */}
          {(card.careerUp || card.careerDown) && (
            <Card>
              <h2 className="text-lg font-semibold text-mystic-100 mb-3">事业</h2>
              {card.careerUp && <Section label="正位" color="emerald" text={card.careerUp} />}
              {card.careerDown && <Section label="逆位" color="amber" text={card.careerDown} />}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({
  label,
  color,
  text
}: {
  label: string;
  color: "emerald" | "amber";
  text: string;
}) {
  const dot = color === "emerald" ? "bg-emerald-400" : "bg-amber-400";
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex items-center gap-2 mb-1.5">
        <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
        <span className="text-sm font-medium text-mystic-200">{label}</span>
      </div>
      <p className="text-sm text-mystic-300/90 leading-relaxed pl-3.5">{text}</p>
    </div>
  );
}
