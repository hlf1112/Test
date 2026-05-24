import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { User, Crown, History, Calendar } from "lucide-react";

export const metadata = { title: "个人中心" };

const PLAN_LABEL: Record<string, string> = {
  FREE: "免费用户",
  MONTHLY: "月度会员",
  YEARLY: "年度会员"
};

export default async function AccountPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login?callbackUrl=/account");

  const user = await prisma.user.findUnique({
    where: { id: (session.user as any).id },
    include: {
      _count: { select: { readings: true, dailyCards: true } }
    }
  });
  if (!user) redirect("/login");

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-serif font-bold text-mystic-50 mb-8 flex items-center gap-2">
        <User className="text-gold-400" />
        个人中心
      </h1>

      <Card className="mb-6">
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-mystic-500 to-mystic-700 flex items-center justify-center text-2xl font-serif text-gold-300">
            {(user.name ?? user.email)[0].toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-semibold text-mystic-100">
                {user.name ?? "塔罗探索者"}
              </h2>
              {user.plan === "FREE" ? (
                <Badge>免费用户</Badge>
              ) : (
                <Badge variant="premium">
                  <Crown size={10} className="mr-0.5" />
                  {PLAN_LABEL[user.plan]}
                </Badge>
              )}
            </div>
            <div className="text-sm text-mystic-300/80 mt-1">{user.email}</div>
            <div className="text-xs text-mystic-400/70 mt-1">
              注册于 {formatDate(user.createdAt)}
            </div>
          </div>
        </div>
      </Card>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <StatCard
          icon={<History size={20} />}
          label="累计占卜"
          value={user._count.readings}
        />
        <StatCard
          icon={<Calendar size={20} />}
          label="每日一牌"
          value={user._count.dailyCards}
        />
        <StatCard
          icon={<Crown size={20} />}
          label="今日剩余"
          value={user.freeCreditsLeft}
          suffix="次"
        />
      </div>

      <Card>
        <h3 className="text-lg font-semibold text-mystic-100 mb-3">快捷操作</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          <ActionLink href="/divination" title="开始占卜" desc="选择一种牌阵" />
          <ActionLink href="/history" title="查看历史" desc="回顾过往占卜" />
          <ActionLink href="/daily" title="每日一牌" desc="今日专属指引" />
          <ActionLink href="/membership" title="升级会员" desc="解锁高级功能" />
        </div>
      </Card>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  suffix
}: {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  suffix?: string;
}) {
  return (
    <Card>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-mystic-900/60 border border-mystic-700/40 flex items-center justify-center text-gold-400">
          {icon}
        </div>
        <div>
          <div className="text-xs text-mystic-400/80">{label}</div>
          <div className="text-2xl font-bold text-mystic-100">
            {value}
            {suffix && <span className="text-base ml-0.5">{suffix}</span>}
          </div>
        </div>
      </div>
    </Card>
  );
}

function ActionLink({
  href,
  title,
  desc
}: {
  href: string;
  title: string;
  desc: string;
}) {
  return (
    <Link
      href={href}
      className="block p-4 rounded-xl bg-ink-950/50 border border-mystic-800/40 hover:border-gold-500/40 hover:bg-mystic-950/40 transition"
    >
      <div className="text-mystic-100 font-medium">{title}</div>
      <div className="text-xs text-mystic-300/70 mt-0.5">{desc}</div>
    </Link>
  );
}
