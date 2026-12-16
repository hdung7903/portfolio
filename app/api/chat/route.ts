import { NextResponse } from 'next/server';
import { CHAT_ENABLED } from '../../lib/features';
import { clientIp, rateLimit } from '../../lib/rate-limit';

export const dynamic = 'force-dynamic';
type Locale = 'EN' | 'VI';
const fallback = (message: string, locale: Locale) => {
  const text = message.toLowerCase(); const en = locale === 'EN';
  if (text.includes('trạm') || text.includes('tram')) return en ? 'Trạm Học is a study workspace for FPT Education’s “Đợi Mình Là Rực Rỡ” campaign, with Pomodoro, lo-fi, sticky notes and focus mode. You can find its case study in Work.' : 'Trạm Học là study workspace cho chiến dịch “Đợi Mình Là Rực Rỡ” của FPT Education: Pomodoro, lo-fi, sticky notes và focus mode. Bạn có thể xem case study trong mục Work.';
  if (text.includes('next') || text.includes('react')) return en ? 'Dũng works deeply with TypeScript, React and Next.js, from high-performing interfaces to scalable APIs. The portfolio also covers Node.js, NestJS and Spring Boot.' : 'Dũng làm việc chuyên sâu với TypeScript, React và Next.js — từ UI có hiệu năng tốt đến API có thể mở rộng. Các dự án cũng có kinh nghiệm Node.js, NestJS và Spring Boot.';
  if (text.includes('giá') || text.includes('chi phí') || text.includes('price') || text.includes('cost') || text.includes('website') || text.includes('landing')) return en ? 'A landing page usually takes 1–2 weeks. A web app with authentication and a database typically needs 4–8 weeks, depending on scope. Use the estimator for a transparent starting range, then Dũng can prepare a detailed free scope.' : 'Với landing page, thời gian thường 1–2 tuần. Web app có authentication và database thường 4–8 tuần, tuỳ phạm vi. Bạn hãy dùng bộ ước tính trên trang để có khung ngân sách ban đầu, sau đó Dũng sẽ gửi scope chi tiết miễn phí.';
  return en ? 'Dũng can turn your idea into a clear scope: goals, core features, technology, timeline and budget. What are you building, for whom, and when do you need it?' : 'Dũng có thể giúp biến ý tưởng thành một scope rõ ràng: mục tiêu, tính năng cốt lõi, tech stack, timeline và ngân sách. Bạn đang xây dựng sản phẩm gì, cho ai và cần hoàn thành khi nào?';
};

type Turn = { role: 'user' | 'model'; parts: { text: string }[] };

const MAX_CHARS = 2000;
const MAX_TURNS = 12;
const DEFAULT_MODEL = 'gemini-3.5-flash-lite';

/** Client history is untrusted: keep only well-formed, bounded, recent turns. */
function toContents(messages: unknown): Turn[] {
  if (!Array.isArray(messages)) return [];
  const turns: Turn[] = [];

  for (const item of messages.slice(-MAX_TURNS)) {
    const { role, content } = (item ?? {}) as { role?: unknown; content?: unknown };
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string') continue;

    const mapped = role === 'assistant' ? 'model' : 'user';
    const part = { text: content.slice(0, MAX_CHARS) };
    const last = turns.at(-1);
    if (last?.role === mapped) last.parts.push(part);
    else if (turns.length || mapped === 'user') turns.push({ role: mapped, parts: [part] });
  }

  return turns;
}

export async function POST(request: Request) {
  if (!CHAT_ENABLED) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const body = await request.json().catch(() => null);
  const latest = body?.messages?.at?.(-1);
  const message = latest?.content;
  const locale: Locale = body?.locale === 'VI' ? 'VI' : 'EN';

  if (latest?.role !== 'user' || typeof message !== 'string' || !message.trim() || message.length > MAX_CHARS) {
    return NextResponse.json({ error: 'Invalid message' }, { status: 400 });
  }

  if (!rateLimit(`chat:${clientIp(request)}`, 12, 60_000)) {
    const slow = locale === 'VI'
      ? 'Bạn gửi hơi nhanh. Chờ một phút rồi hỏi tiếp nhé.'
      : 'That was a lot of messages at once. Give it a minute and ask again.';
    return NextResponse.json({ message: slow }, { status: 429 });
  }

  const local = () => NextResponse.json({ message: fallback(message, locale), provider: 'local' });

  const key = process.env.GEMINI_API_KEY;
  // The daily cap protects the API quota even if callers rotate addresses.
  if (!key || !rateLimit('chat:global', 500, 24 * 60 * 60_000)) return local();

  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const system = `You are Hoàng Dũng’s concise portfolio assistant. Answer in ${locale === 'VI' ? 'Vietnamese' : 'English'} only about project scoping, portfolio, skills and contact. Do not invent credentials or exact prices. Encourage a contact form for detailed quotes.`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: toContents(body.messages),
        }),
        signal: AbortSignal.timeout(12_000),
      },
    );
    if (!response.ok) {
      console.error(`[chat] ${model} responded ${response.status}`);
      return local();
    }
    const data = await response.json();
    const answer = data.candidates?.[0]?.content?.parts?.[0]?.text;
    return answer ? NextResponse.json({ message: answer, provider: 'gemini' }) : local();
  } catch (error) {
    console.error('[chat] request failed:', (error as Error).name);
    return local();
  }
}
