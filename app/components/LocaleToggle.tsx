'use client';
import { useState } from 'react';
const copy = {
  EN: { stack: 'Stack', work: 'Work', contact: 'Contact', available: 'Available for freelance', touch: 'Get in touch →', view: 'View work', estimate: 'Instant project estimate', ask: 'Ask AI' },
  VI: { stack: 'Kỹ năng', work: 'Dự án', contact: 'Liên hệ', available: 'Sẵn sàng nhận dự án', touch: 'Liên hệ ngay →', view: 'Xem dự án', estimate: 'Ước tính dự án', ask: 'Hỏi AI' },
};
export default function LocaleToggle() { const [locale, setLocale] = useState<'EN' | 'VI'>('EN'); const change = (next: 'EN' | 'VI') => { setLocale(next); document.documentElement.lang = next === 'VI' ? 'vi' : 'en'; window.dispatchEvent(new CustomEvent('portfolio-locale-change', { detail: next })); document.querySelectorAll<HTMLElement>('[data-locale]').forEach((element) => { const key = element.dataset.locale as keyof typeof copy.EN; element.textContent = copy[next][key]; }); }; return <div className="locale-toggle" aria-label="Language"><button className={locale === 'EN' ? 'active' : ''} onClick={() => change('EN')}>EN</button><button className={locale === 'VI' ? 'active' : ''} onClick={() => change('VI')}>VI</button></div>; }
