'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { T, useLocale } from './LocaleProvider';
import { useTr } from './Tx';

type Message = { role: 'user' | 'assistant'; content: string };

const COPY = {
  EN: {
    greeting:
      'Hi! I’m Dũng’s AI assistant. I can help scope a project or answer quick questions about experience and case studies.',
    prompts: [
      'Website consultation',
      'Next.js & React experience',
      'Pricing and process',
      'Explore Trạm Học',
    ],
    placeholder: 'Ask a question…',
    typing: 'Writing a reply…',
    unavailable:
      'I can’t answer right now. Please leave your details in the contact form below.',
    offline:
      'The connection dropped. Please use the contact form and Dũng will reply within 24 hours.',
    close: 'Close assistant',
    open: 'Open AI assistant',
    status: 'Project advisor · Online',
  },
  VI: {
    greeting:
      'Chào bạn! Mình là trợ lý AI của Dũng. Mình có thể tư vấn giải pháp, phạm vi dự án hoặc trả lời nhanh về kinh nghiệm và các case study.',
    prompts: [
      'Tư vấn làm website',
      'Kinh nghiệm Next.js & React',
      'Chi phí và quy trình làm việc',
      'Tìm hiểu dự án Trạm Học',
    ],
    placeholder: 'Nhập câu hỏi của bạn…',
    typing: 'Đang soạn câu trả lời…',
    unavailable:
      'Mình chưa thể trả lời lúc này. Bạn có thể gửi yêu cầu qua form bên dưới nhé.',
    offline:
      'Kết nối đang gián đoạn. Hãy để lại thông tin ở form liên hệ, Dũng sẽ phản hồi trong 24 giờ.',
    close: 'Đóng trợ lý',
    open: 'Mở trợ lý AI',
    status: 'Tư vấn dự án · Trực tuyến',
  },
} as const;

export default function AiChatbot() {
  const { locale } = useLocale();
  const ui = COPY[locale];
  const tr = useTr();

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  // The greeting is rendered from the active locale rather than stored, so
  // switching language re-labels it without discarding the conversation.
  const [messages, setMessages] = useState<Message[]>([]);

  const bodyRef = useRef<HTMLDivElement>(null);

  // Keep the newest message in view.
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  async function send(value = input) {
    const text = value.trim();
    if (!text || loading) return;

    setInput('');
    const next: Message[] = [...messages, { role: 'user', content: text }];
    setMessages(next);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next, locale }),
      });
      const data = await response.json();
      setMessages((current) => [
        ...current,
        { role: 'assistant', content: data.message ?? ui.unavailable },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        { role: 'assistant', content: ui.offline },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void send();
  }

  return (
    <aside className="ai-chat">
      {open && (
        <div className="ai-chat-panel" role="dialog" aria-label={tr('AI assistant')}>
          <header className="ai-chat-head">
            <div>
              <span className="orb" aria-hidden="true">
                ✦
              </span>
              <strong>Hoàng Dũng AI</strong>
              <small>{ui.status}</small>
            </div>
            <button onClick={() => setOpen(false)} aria-label={ui.close}>
              ×
            </button>
          </header>

          <div className="ai-chat-body" ref={bodyRef} aria-live="polite">
            <p className="ai-message assistant">{ui.greeting}</p>
            {messages.map((message, index) => (
              <p key={index} className={`ai-message ${message.role}`}>
                {message.content}
              </p>
            ))}
            {loading && <p className="ai-message assistant typing">{ui.typing}</p>}
          </div>

          <div className="ai-prompts">
            {ui.prompts.map((prompt) => (
              <button key={prompt} onClick={() => void send(prompt)}>
                {prompt}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="ai-chat-form">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={ui.placeholder}
              aria-label={ui.placeholder}
            />
            <button disabled={loading} aria-label={tr('Send message')}>
              ↗
            </button>
          </form>
        </div>
      )}

      <button
        className="ai-launcher"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? ui.close : ui.open}
      >
        <span className="orb" aria-hidden="true">
          ✦
        </span>
        <b><T k="ask" /></b>
      </button>
    </aside>
  );
}
