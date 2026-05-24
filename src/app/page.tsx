import Link from "next/link";
import { Sparkles, Brain, Shield, Calendar, BookOpen, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SPREADS } from "@/lib/tarot/spreads";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-32 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mystic-900/60 border border-mystic-700/40 text-xs text-mystic-200 mb-6">
            <Star size={12} className="text-gold-400" />
            由 DeepSeek AI 驱动的深度解读
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-mystic-50 mb-6 tracking-wide leading-tight">
            古老塔罗的智慧
            <br />
            <span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
              遇上 AI 的温度
            </span>
          </h1>
          <p className="text-lg text-mystic-200/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            7 种经典牌阵 · 78 张牌完整百科 · AI 个性化解读
            <br />
            一次专属于你的灵魂指引之旅。
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/divination">
              <Button variant="primary" size="lg">
                <Sparkles size={18} />
                开始免费占卜
              </Button>
            </Link>
            <Link href="/encyclopedia">
              <Button variant="outline" size="lg">
                <BookOpen size={18} />
                浏览牌意百科
              </Button>
            </Link>
          </div>
          <p className="text-xs text-mystic-400/70 mt-6">免费用户每日 3 次占卜 · 无需信用卡</p>
        </div>

        {/* 装饰星空 */}
        <div className="absolute top-12 left-10 text-gold-400/30 text-2xl animate-float">✦</div>
        <div className="absolute top-32 right-20 text-mystic-400/40 text-xl animate-float" style={{ animationDelay: "1s" }}>
          ✧
        </div>
        <div className="absolute bottom-20 left-1/4 text-gold-300/30 text-lg animate-float" style={{ animationDelay: "2s" }}>
          ✦
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-mystic-50 mb-3">
            为什么选择月影塔罗
          </h2>
          <p className="text-mystic-300/80">将神秘传统与现代科技融合的占卜体验</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Brain className="text-gold-400" size={28} />}
            title="AI 深度解读"
            desc="基于 DeepSeek 大模型，为你抽到的每张牌结合提问语境提供个性化解读。"
          />
          <FeatureCard
            icon={<Shield className="text-gold-400" size={28} />}
            title="7 种经典牌阵"
            desc="从单张牌到凯尔特十字，覆盖爱情、事业、年运等多种生活场景。"
          />
          <FeatureCard
            icon={<Calendar className="text-gold-400" size={28} />}
            title="每日一牌"
            desc="每天登录获取专属指引，记录你的塔罗成长轨迹。"
          />
        </div>
      </section>

      {/* 牌阵展示 */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-mystic-50 mb-3">
            选择你的牌阵
          </h2>
          <p className="text-mystic-300/80">每一种牌阵都是一种凝视生活的角度</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SPREADS.map((spread) => (
            <Link
              key={spread.slug}
              href={`/divination/${spread.slug}`}
              className="group"
            >
              <Card className="h-full transition group-hover:border-gold-500/40 group-hover:bg-mystic-950/60">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-mystic-100 group-hover:text-gold-300">
                    {spread.nameZh}
                  </h3>
                  {spread.isPremium && (
                    <span className="px-2 py-0.5 text-xs rounded-full bg-gold-500/20 text-gold-300 border border-gold-500/30">
                      会员
                    </span>
                  )}
                </div>
                <p className="text-sm text-mystic-300/80 leading-relaxed mb-4">
                  {spread.description}
                </p>
                <div className="flex items-center text-xs text-mystic-400/80">
                  <Sparkles size={12} className="mr-1" />
                  {spread.cardCount} 张牌
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="rounded-3xl bg-mystic-gradient border border-mystic-700/40 p-12 text-center shadow-2xl shadow-mystic-950/50">
          <h2 className="text-3xl md:text-4xl font-serif text-mystic-50 mb-4">
            准备好聆听内在的声音了吗？
          </h2>
          <p className="text-mystic-200/80 mb-8 max-w-xl mx-auto">
            塔罗不是预言，而是一面镜子。让 78 张牌在你眼前展开，看见那些被忽略的可能。
          </p>
          <Link href="/divination">
            <Button variant="secondary" size="lg">
              <Sparkles size={18} />
              立即开始占卜
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}

function FeatureCard({
  icon,
  title,
  desc
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <Card className="text-center">
      <div className="w-14 h-14 rounded-2xl bg-mystic-900/70 border border-mystic-700/40 mx-auto mb-4 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-mystic-100 mb-2">{title}</h3>
      <p className="text-sm text-mystic-300/80 leading-relaxed">{desc}</p>
    </Card>
  );
}
