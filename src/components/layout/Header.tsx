"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Sparkles, BookOpen, Calendar, History, Crown, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/Button";

const NAV = [
  { href: "/divination", label: "占卜", icon: Sparkles },
  { href: "/encyclopedia", label: "牌意百科", icon: BookOpen },
  { href: "/daily", label: "每日一牌", icon: Calendar },
  { href: "/history", label: "占卜历史", icon: History },
  { href: "/membership", label: "会员", icon: Crown }
];

export function Header() {
  const { data: session, status } = useSession();

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-ink-950/70 border-b border-mystic-800/40">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-mystic-400 to-mystic-700 flex items-center justify-center shadow-lg shadow-mystic-900/40">
            <span className="text-gold-300 text-lg">✦</span>
          </div>
          <span className="text-lg font-serif font-semibold tracking-wide text-mystic-50 group-hover:text-gold-300 transition">
            月影塔罗
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-mystic-200 hover:text-gold-300 hover:bg-mystic-900/40 transition"
              >
                <Icon size={16} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {status === "loading" ? (
            <div className="h-8 w-20 bg-mystic-900/40 rounded animate-pulse" />
          ) : session?.user ? (
            <div className="flex items-center gap-2">
              <Link
                href="/account"
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-mystic-200 hover:bg-mystic-900/40"
              >
                <User size={16} />
                <span className="hidden sm:inline">{session.user.name ?? session.user.email}</span>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => signOut({ callbackUrl: "/" })}
                title="退出登录"
              >
                <LogOut size={16} />
              </Button>
            </div>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  登录
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="primary" size="sm">
                  免费注册
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>

      {/* 移动端导航 */}
      <nav className="md:hidden flex items-center justify-around border-t border-mystic-800/40 py-1">
        {NAV.slice(0, 5).map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center gap-0.5 px-2 py-1.5 text-[11px] text-mystic-300 hover:text-gold-300"
            >
              <Icon size={16} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
