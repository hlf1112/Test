import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SessionProvider } from "@/components/providers/SessionProvider";

export const metadata: Metadata = {
  title: {
    default: "月影塔罗 - 在线 AI 塔罗占卜",
    template: "%s | 月影塔罗"
  },
  description:
    "月影塔罗是一个商业级在线塔罗占卜平台，结合古老塔罗智慧与 AI 深度解读，提供 7 种经典牌阵、78 张牌完整百科与每日一牌服务。",
  keywords: ["塔罗", "塔罗牌", "占卜", "AI 占卜", "凯尔特十字", "牌意百科"],
  openGraph: {
    title: "月影塔罗 - 在线 AI 塔罗占卜",
    description: "古老塔罗 + AI 智慧，一次专属于你的指引。",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen flex flex-col">
        <SessionProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}
