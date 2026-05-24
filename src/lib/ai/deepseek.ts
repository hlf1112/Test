/**
 * DeepSeek AI 解读封装
 *
 * DeepSeek 兼容 OpenAI SDK，只需替换 baseURL 和 apiKey。
 * 文档: https://platform.deepseek.com/api-docs
 */

import OpenAI from "openai";
import type { DrawnCard } from "@/lib/tarot/draw";
import type { SpreadDefinition } from "@/lib/tarot/spreads";

const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY ?? "";
const DEEPSEEK_BASE_URL = process.env.DEEPSEEK_BASE_URL ?? "https://api.deepseek.com/v1";
const DEEPSEEK_MODEL = process.env.DEEPSEEK_MODEL ?? "deepseek-chat";

let client: OpenAI | null = null;

export function getDeepSeekClient(): OpenAI | null {
  if (!DEEPSEEK_API_KEY) return null;
  if (!client) {
    client = new OpenAI({
      apiKey: DEEPSEEK_API_KEY,
      baseURL: DEEPSEEK_BASE_URL
    });
  }
  return client;
}

export interface InterpretParams {
  spread: SpreadDefinition;
  question: string;
  drawn: DrawnCard[];
}

/**
 * 构建解读 Prompt
 */
export function buildPrompt(params: InterpretParams): { system: string; user: string } {
  const { spread, question, drawn } = params;

  const system = `你是一位资深的塔罗占卜师，名叫"月影"。请用温暖、富有诗意但不空泛的语言进行解读。

要求：
1. 先给出整体能量概述（一段话），再逐牌解读
2. 每张牌都要结合"牌位含义"+"牌的正/逆位含义"+"用户提问"做关联性解读
3. 最后给出"行动建议"（3 条具体可执行的建议）
4. 加入合适的塔罗术语，但避免过度玄学化
5. 全文使用 Markdown 格式，使用二级标题（##）分段
6. 末尾必须附上免责声明：「占卜结果仅供参考与启发，最终决定权在你自己。」
7. 不涉及政治、医疗、法律等专业领域的具体建议`;

  const cardsList = drawn
    .map((d, i) => {
      const orient = d.reversed ? "逆位" : "正位";
      return `${i + 1}. 【${d.positionName}】${d.card.nameZh}（${orient}）
   - 关键词：${(d.reversed ? d.card.keywordsDown : d.card.keywordsUp).join("、")}
   - 牌位含义：${spread.positions[i].meaning}`;
    })
    .join("\n");

  const user = `占卜师你好，我想咨询的问题是：

「${question}」

我使用的牌阵是【${spread.nameZh}】，抽到的牌如下：

${cardsList}

请按要求为我解读。`;

  return { system, user };
}

/**
 * 流式解读（用于 SSE 接口）
 */
export async function* streamInterpret(params: InterpretParams): AsyncGenerator<string> {
  const c = getDeepSeekClient();
  if (!c) {
    yield "*[未配置 DEEPSEEK_API_KEY，以下为模板解读，请在 .env 中配置后获得 AI 解读]*\n\n";
    yield* fallbackInterpret(params);
    return;
  }

  const { system, user } = buildPrompt(params);

  try {
    const stream = await c.chat.completions.create({
      model: DEEPSEEK_MODEL,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user }
      ],
      stream: true,
      temperature: 0.8,
      max_tokens: 2000
    });

    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta?.content;
      if (delta) yield delta;
    }
  } catch (err: any) {
    yield `\n\n_[AI 解读失败：${err?.message ?? "未知错误"}，以下回退到模板解读]_\n\n`;
    yield* fallbackInterpret(params);
  }
}

/**
 * 一次性解读（非流式，用于服务端持久化）
 */
export async function interpret(params: InterpretParams): Promise<string> {
  let result = "";
  for await (const chunk of streamInterpret(params)) {
    result += chunk;
  }
  return result;
}

/**
 * 模板解读：在没有 DeepSeek API Key 时使用，保证产品可用
 */
function* fallbackInterpret(params: InterpretParams): Generator<string> {
  const { spread, question, drawn } = params;
  yield `## 整体能量概述\n\n围绕你的问题「${question}」，本次【${spread.nameZh}】共抽到 ${drawn.length} 张牌。整体能量呈现出多元的指引，提示你需要从多个角度审视当下的处境。\n\n`;

  yield `## 逐牌解读\n\n`;
  for (let i = 0; i < drawn.length; i++) {
    const d = drawn[i];
    const orient = d.reversed ? "逆位" : "正位";
    const meaning = d.reversed ? d.card.meaningDown : d.card.meaningUp;
    yield `### ${i + 1}. 【${d.positionName}】${d.card.nameZh}（${orient}）\n\n`;
    yield `*关键词：${(d.reversed ? d.card.keywordsDown : d.card.keywordsUp).join("、")}*\n\n`;
    yield `${meaning}\n\n`;
    yield `> 在「${d.positionName}」这个牌位上，意味着 ${spread.positions[i].meaning}。\n\n`;
  }

  yield `## 行动建议\n\n1. **静心观察**：在做出决定前，先给自己足够的时间消化信息。\n2. **聆听直觉**：塔罗给出的指引会与你的直觉共振，相信内在的声音。\n3. **付诸行动**：洞见若不化为行动，便只是空想。挑选一件最可行的小事先做起来。\n\n---\n\n*占卜结果仅供参考与启发，最终决定权在你自己。*`;
}
