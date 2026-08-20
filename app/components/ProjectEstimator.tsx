'use client';

import { useMemo, useState } from 'react';

const projects = { landing: ['Landing page', 1, 2, 600], webapp: ['Web application', 4, 8, 2200], erp: ['Fullstack ERP', 8, 14, 4800], mobile: ['Mobile app', 5, 10, 3000] } as const;
const extras = [{ id: 'auth', label: 'Authentication', cost: 300 }, { id: 'database', label: 'Database', cost: 450 }, { id: 'payment', label: 'Payment', cost: 400 }, { id: 'dashboard', label: 'Dashboard', cost: 650 }, { id: 'i18n', label: 'EN / VI', cost: 180 }, { id: 'realtime', label: 'Real-time chat', cost: 600 }];

export default function ProjectEstimator() {
  const [kind, setKind] = useState<keyof typeof projects>('landing');
  const [selected, setSelected] = useState<string[]>([]);
  const [rush, setRush] = useState(false);
  const quote = useMemo(() => {
    const base = projects[kind]; const additions = extras.filter((item) => selected.includes(item.id)).reduce((sum, item) => sum + item.cost, 0);
    const factor = rush ? 1.25 : 1; return { min: Math.round((base[3] + additions) * factor), max: Math.round((base[3] + additions + 700) * factor), time: rush ? `${Math.max(1, base[1] - 1)}–${Math.max(2, base[2] - 2)} weeks` : `${base[1]}–${base[2]} weeks` };
  }, [kind, selected, rush]);
  const handoff = () => {
    const project = projects[kind][0];
    const features = extras.filter((item) => selected.includes(item.id)).map((item) => item.label);
    window.dispatchEvent(new CustomEvent('portfolio-estimate', { detail: { projectType: project, budget: `$${quote.min.toLocaleString()} – $${quote.max.toLocaleString()}`, message: `I’m interested in a ${project}.${features.length ? ` Key features: ${features.join(', ')}.` : ''}${rush ? ' Priority delivery requested.' : ''} Estimated range: $${quote.min.toLocaleString()} – $${quote.max.toLocaleString()}.` } }));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return <section className="estimator" id="estimate">
    <div><div className="section-label" data-locale="estimate">Instant project estimate</div><h2>Turn an idea into a clear first scope.</h2><p>Choose what you need. This is a transparent starting range — Dũng will refine it with your actual requirements.</p></div>
    <div className="estimator-tool"><label>Project type<select value={kind} onChange={(event) => setKind(event.target.value as keyof typeof projects)}>{Object.entries(projects).map(([value, item]) => <option key={value} value={value}>{item[0]}</option>)}</select></label><fieldset><legend>Useful features</legend><div className="feature-options">{extras.map((item) => <label key={item.id}><input type="checkbox" checked={selected.includes(item.id)} onChange={() => setSelected((items) => items.includes(item.id) ? items.filter((id) => id !== item.id) : [...items, item.id])}/><span>{item.label}</span></label>)}</div></fieldset><label className="rush-option"><input type="checkbox" checked={rush} onChange={(event) => setRush(event.target.checked)}/><span>Priority delivery (under 2 weeks where possible)</span></label><output><span>Estimated investment</span><strong>${quote.min.toLocaleString()} – ${quote.max.toLocaleString()}</strong><em>{quote.time} · final scope confirmed in a free call</em></output><button type="button" onClick={handoff} className="btn-primary">Send this scope →</button></div>
  </section>;
}
