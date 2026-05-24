import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-mystic-800/40 bg-ink-950/60">
      <div className="max-w-7xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-gold-300 text-xl">✦</span>
            <span className="font-serif text-mystic-100 text-lg">月影塔罗</span>
          </div>
          <p className="text-mystic-300/70 text-sm leading-relaxed">
            借由古老的塔罗智慧，照见你内心的指引。
          </p>
        </div>

        <div>
          <h4 className="text-mystic-100 font-medium mb-3">产品</h4>
          <ul className="space-y-2 text-sm text-mystic-300/80">
            <li>
              <Link href="/divination" className="hover:text-gold-300">
                在线占卜
              </Link>
            </li>
            <li>
              <Link href="/encyclopedia" className="hover:text-gold-300">
                牌意百科
              </Link>
            </li>
            <li>
              <Link href="/daily" className="hover:text-gold-300">
                每日一牌
              </Link>
            </li>
            <li>
              <Link href="/membership" className="hover:text-gold-300">
                会员订阅
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-mystic-100 font-medium mb-3">支持</h4>
          <ul className="space-y-2 text-sm text-mystic-300/80">
            <li>
              <a className="hover:text-gold-300" href="#">
                帮助中心
              </a>
            </li>
            <li>
              <a className="hover:text-gold-300" href="#">
                联系我们
              </a>
            </li>
            <li>
              <a className="hover:text-gold-300" href="#">
                隐私政策
              </a>
            </li>
            <li>
              <a className="hover:text-gold-300" href="#">
                服务条款
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-mystic-100 font-medium mb-3">声明</h4>
          <p className="text-mystic-300/70 text-xs leading-relaxed">
            本站占卜结果仅供娱乐与启发参考，不构成任何医疗、法律或专业建议。请理性看待，未成年人请在家长陪同下使用。
          </p>
        </div>
      </div>

      <div className="border-t border-mystic-800/40 py-4 text-center text-xs text-mystic-400/60">
        © {new Date().getFullYear()} 月影塔罗 · MoonShadow Tarot. All rights reserved.
      </div>
    </footer>
  );
}
