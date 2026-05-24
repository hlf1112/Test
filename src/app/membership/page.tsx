import { Crown, Check, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const metadata = {
  title: "会员订阅"
};

const PLANS = [
  {
    name: "免费",
    price: "¥0",
    period: "永久",
    features: ["每日 3 次占卜", "5 种基础牌阵", "牌意百科", "每日一牌", "基础 AI 解读"],
    cta: "当前方案",
    disabled: true,
    variant: "outline" as const
  },
  {
    name: "月度会员",
    price: "¥29",
    period: "/月",
    features: [
      "无限次数占卜",
      "全部 7 种牌阵（含凯尔特十字、年运）",
      "DeepSeek-Chat 深度解读",
      "占卜历史云端存储",
      "PDF 导出与精美海报分享",
      "无广告体验"
    ],
    cta: "即将上线",
    disabled: true,
    variant: "primary" as const,
    highlighted: true
  },
  {
    name: "年度会员",
    price: "¥259",
    period: "/年",
    discount: "省 ¥89",
    features: [
      "包含月度会员所有权益",
      "DeepSeek-Reasoner 推理模型",
      "专属年运详细报告",
      "生日塔罗仪式礼包",
      "1 v 1 真人占卜师答疑（限 2 次）",
      "新功能优先体验"
    ],
    cta: "即将上线",
    disabled: true,
    variant: "secondary" as const
  }
];

export default function MembershipPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <Crown className="mx-auto text-gold-400 mb-3" size={36} />
        <h1 className="text-4xl font-serif font-bold text-mystic-50 mb-3">会员订阅</h1>
        <p className="text-mystic-300/80">解锁全部牌阵与 AI 深度解读，开启完整塔罗之旅</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {PLANS.map((plan) => (
          <Card
            key={plan.name}
            className={`relative flex flex-col ${
              plan.highlighted ? "border-gold-500/40 ring-2 ring-gold-500/20" : ""
            }`}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge variant="premium">最受欢迎</Badge>
              </div>
            )}

            <h3 className="text-2xl font-serif text-mystic-100 mb-1">{plan.name}</h3>
            <div className="flex items-baseline gap-1 mb-1">
              <span className="text-3xl font-bold text-gold-300">{plan.price}</span>
              <span className="text-sm text-mystic-300/80">{plan.period}</span>
            </div>
            {plan.discount && (
              <div className="text-xs text-emerald-400 mb-3">{plan.discount}</div>
            )}

            <ul className="space-y-2.5 my-6 flex-1">
              {plan.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-mystic-200/90">
                  <Check size={16} className="text-gold-400 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <Button variant={plan.variant} disabled={plan.disabled} className="w-full">
              {plan.cta}
            </Button>
          </Card>
        ))}
      </div>

      <Card className="mt-12 text-center">
        <Sparkles className="mx-auto text-gold-400 mb-2" size={20} />
        <h2 className="text-lg font-semibold text-mystic-100 mb-2">关于支付</h2>
        <p className="text-sm text-mystic-300/80 leading-relaxed max-w-xl mx-auto">
          支付功能正在开发中，将支持微信、支付宝以及 Stripe 国际支付。
          <br />
          首发期间所有功能将开放免费体验，敬请期待。
        </p>
      </Card>
    </div>
  );
}
