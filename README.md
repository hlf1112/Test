# 月影塔罗 · MoonShadow Tarot

一个商业级在线塔罗占卜平台骨架，结合古老塔罗智慧与 AI 深度解读。

> Next.js 14 (App Router) · TypeScript · PostgreSQL · Prisma · NextAuth · DeepSeek AI · Tailwind CSS · Framer Motion

---

## ✦ 功能一览

| 模块 | 状态 | 说明 |
|---|---|---|
| 78 张塔罗牌完整数据 | ✅ | 大阿尔卡纳 22 + 小阿尔卡纳 56，全中文 |
| 7 种经典牌阵 | ✅ | 单张、三张、爱情、事业、是非、年运、凯尔特十字 |
| 占卜流程（提问→洗牌→抽牌→AI 解读） | ✅ | 流式输出 + 翻牌动画 |
| 牌意百科（列表 + 详情） | ✅ | SEO 友好的静态页 |
| 每日一牌 | ✅ | 每用户每天唯一 |
| 占卜历史 | ✅ | 登录后云端存储 |
| 用户体系（邮箱密码 + Google 占位） | ✅ | NextAuth + Prisma Adapter |
| 会员页面 | ✅（占位） | 支付接入留待第二版 |
| 后台管理 | 🚧 | 第三版接入 |

---

## ✦ 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 准备数据库

需要 PostgreSQL 16+，本地可使用项目自带的 `docker-compose.yml`：

```bash
docker compose up -d        # 启动 Postgres (端口 5432)
```

### 3. 配置环境变量

```bash
cp .env.example .env
# 编辑 .env，至少填写：
#   DATABASE_URL
#   NEXTAUTH_SECRET   (执行 openssl rand -base64 32 生成)
#   DEEPSEEK_API_KEY  (可选；未填写则使用模板解读)
```

### 4. 初始化数据库 & 种子

```bash
npm run db:push     # 推送 schema 到数据库
npm run db:seed     # 写入 78 张牌 + 7 种牌阵
```

### 5. 启动开发服务器

```bash
npm run dev
# 打开 http://localhost:3000
```

---

## ✦ 项目结构

```
.
├── prisma/
│   ├── schema.prisma       # 数据模型
│   └── seed.ts             # 78 张牌 + 牌阵种子脚本
├── public/
│   └── cards/              # 78 张牌正面图（缺图时自动 CSS 回退）
├── src/
│   ├── app/                # Next.js App Router 页面
│   │   ├── (auth)/         # 登录 / 注册
│   │   ├── divination/     # 占卜流程
│   │   ├── encyclopedia/   # 牌意百科
│   │   ├── daily/          # 每日一牌
│   │   ├── history/        # 占卜历史
│   │   ├── account/        # 个人中心
│   │   ├── membership/     # 会员订阅
│   │   └── api/            # 路由处理
│   ├── components/
│   │   ├── ui/             # 通用 UI（Button/Card/Input/Badge）
│   │   ├── tarot/          # 塔罗专属组件（TarotCard/SpreadLayout/DivinationFlow）
│   │   ├── layout/         # Header / Footer
│   │   └── providers/
│   ├── lib/
│   │   ├── ai/deepseek.ts  # DeepSeek 流式解读
│   │   ├── tarot/
│   │   │   ├── draw.ts     # Fisher-Yates 抽牌算法（30% 逆位）
│   │   │   └── spreads.ts  # 7 种牌阵定义
│   │   ├── auth.ts         # NextAuth 配置
│   │   └── prisma.ts
│   ├── data/cards.ts       # 78 张牌完整数据
│   └── types/
└── docker-compose.yml      # 本地 PostgreSQL
```

---

## ✦ 核心架构

### 安全设计
- 抽牌结果由服务端生成，前端不可篡改
- AI 解读时再次校验 `cardId` / `position` 合法性
- `bcrypt` 哈希密码，NextAuth JWT 会话
- 中间件注入安全响应头

### AI 解读
- DeepSeek API 兼容 OpenAI SDK，已通过 `lib/ai/deepseek.ts` 封装
- 服务端流式响应（`text/plain; charset=utf-8`），前端逐 token 渲染
- 未配置 API Key 时自动回退到本地模板解读，保证产品可用

### 商业化预埋
- `User.plan` (FREE/MONTHLY/YEARLY)、`User.freeCreditsLeft`、`Spread.isPremium`
- `Order` 模型已预留，对接 Stripe/支付宝时只需补充 webhook
- 高级牌阵（凯尔特十字、年运）已通过 `isPremium` 字段进行权限控制

---

## ✦ 后续扩展路线

- [ ] 接入 Stripe + 支付宝支付
- [ ] PDF 导出与社交分享海报
- [ ] 后台管理（订单、用户、内容）
- [ ] 中英双语切换（next-intl）
- [ ] 78 张高质量塔罗牌图片
- [ ] 上线 Sentry / PostHog 监控分析

---

## ✦ 法律声明

本站占卜结果仅供娱乐与启发参考，不构成医疗、法律、金融等任何专业建议。请理性看待，未成年人请在家长陪同下使用。
