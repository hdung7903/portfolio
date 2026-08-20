import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
type Locale = 'EN' | 'VI';
const fallback = (message: string, locale: Locale) => {
  const text = message.toLowerCase(); const en = locale === 'EN';
  if (text.includes('trạm') || text.includes('tram')) return en ? 'Trạm Học is a study workspace for FPT Education’s “Đợi Mình Là Rực Rỡ” campaign, with Pomodoro, lo-fi, sticky notes and focus mode. You can find its case study in Work.' : 'Trạm Học là study workspace cho chiến dịch “Đợi Mình Là Rực Rỡ” của FPT Education: Pomodoro, lo-fi, sticky notes và focus mode. Bạn có thể xem case study trong mục Work.';
  if (text.includes('next') || text.includes('react')) return en ? 'Dũng works deeply with TypeScript, React and Next.js, from high-performing interfaces to scalable APIs. The portfolio also covers Node.js, NestJS and Spring Boot.' : 'Dũng làm việc chuyên sâu với TypeScript, React và Next.js — từ UI có hiệu năng tốt đến API có thể mở rộng. Các dự án cũng có kinh nghiệm Node.js, NestJS và Spring Boot.';
  if (text.includes('giá') || text.includes('chi phí') || text.includes('price') || text.includes('cost') || text.includes('website') || text.includes('landing')) return en ? 'A landing page usually takes 1–2 weeks. A web app with authentication and a database typically needs 4–8 weeks, depending on scope. Use the estimator for a transparent starting range, then Dũng can prepare a detailed free scope.' : 'Với landing page, thời gian thường 1–2 tuần. Web app có authentication và database thường 4–8 tuần, tuỳ phạm vi. Bạn hãy dùng bộ ước tính trên trang để có khung ngân sách ban đầu, sau đó Dũng sẽ gửi scope chi tiết miễn phí.';
  return en ? 'Dũng can turn your idea into a clear scope: goals, core features, technology, timeline and budget. What are you building, for whom, and when do you need it?' : 'Dũng có thể giúp biến ý tưởng thành một scope rõ ràng: mục tiêu, tính năng cốt lõi, tech stack, timeline và ngân sách. Bạn đang xây dựng sản phẩm gì, cho ai và cần hoàn thành khi nào?';
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({})); const message = body.messages?.at(-1)?.content; const locale: Locale = body.locale === 'VI' ? 'VI' : 'EN';
  if (typeof message !== 'string' || message.length > 2000) return NextResponse.json({ error: 'Invalid message' }, { status: 400 });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ message: fallback(message, locale), provider: 'local' });
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ systemInstruction: { parts: [{ text: `You are Hoàng Dũng’s concise portfolio assistant. Answer in ${locale === 'VI' ? 'Vietnamese' : 'English'} only about project scoping, portfolio, skills and contact. Do not invent credentials or exact prices. Encourage a contact form for detailed quotes.` }] }, contents: [{ role: 'user', parts: [{ text: message }] }] }) });
    const data = await response.json(); const answer = data.candidates?.[0]?.content?.parts?.[0]?.text;
    return NextResponse.json({ message: answer || fallback(message, locale), provider: 'gemini' });
  } catch { return NextResponse.json({ message: fallback(message, locale), provider: 'local' }); }
}
