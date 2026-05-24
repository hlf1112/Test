"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "注册失败");
      setLoading(false);
      return;
    }

    // 自动登录
    await signIn("credentials", {
      email,
      password,
      redirect: false
    });
    setLoading(false);
    router.push("/");
    router.refresh();
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles className="text-gold-400" size={20} />
            <span className="font-serif text-xl text-mystic-100">月影塔罗</span>
          </div>
          <h1 className="text-2xl font-semibold text-mystic-50">创建账户</h1>
          <p className="text-mystic-300/80 text-sm mt-1">免费注册，每日 3 次占卜</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">昵称</Label>
            <Input
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="你希望我们如何称呼你？"
              maxLength={20}
            />
          </div>
          <div>
            <Label htmlFor="email">邮箱</Label>
            <Input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <Label htmlFor="password">密码</Label>
            <Input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              placeholder="至少 6 位"
            />
          </div>

          {error && (
            <div className="text-sm text-red-400 bg-red-900/20 border border-red-700/40 px-3 py-2 rounded-lg">
              {error}
            </div>
          )}

          <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full">
            创建账户
          </Button>
        </form>

        <div className="text-center text-sm text-mystic-300/80 mt-6">
          已有账户？{" "}
          <Link href="/login" className="text-gold-300 hover:underline">
            立即登录
          </Link>
        </div>

        <p className="text-xs text-mystic-400/60 text-center mt-4">
          注册即表示同意我们的服务条款与隐私政策
        </p>
      </Card>
    </div>
  );
}
