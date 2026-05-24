import { NextResponse, type NextRequest } from "next/server";

/**
 * 简易中间件：
 *  - 仅做基础日志与安全头注入
 *  - NextAuth 的会话校验在路由内部完成
 *  - 后续可扩展速率限制（Upstash Ratelimit）
 */
export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  res.headers.set("X-Frame-Options", "SAMEORIGIN");
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|cards/).*)"]
};
