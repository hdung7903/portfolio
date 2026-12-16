'use client';

import { useMemo, useState } from 'react';
import { T } from './LocaleProvider';
import SplitText from './SplitText';
import Tx, { useTr } from './Tx';

const PROJECTS = {
  landing: { label: 'Landing page', minWeeks: 1, maxWeeks: 2, base: 600 },
  webapp: { label: 'Web application', minWeeks: 4, maxWeeks: 8, base: 2200 },
  erp: { label: 'Fullstack ERP', minWeeks: 8, maxWeeks: 14, base: 4800 },
  mobile: { label: 'Mobile app', minWeeks: 5, maxWeeks: 10, base: 3000 },
} as const;

const EXTRAS = [
  { id: 'auth', label: 'Authentication', cost: 300 },
  { id: 'database', label: 'Database', cost: 450 },
  { id: 'payment', label: 'Payments', cost: 400 },
  { id: 'dashboard', label: 'Dashboard', cost: 650 },
  { id: 'i18n', label: 'EN / VI', cost: 180 },
  { id: 'realtime', label: 'Real-time chat', cost: 600 },
] as const;

type Kind = keyof typeof PROJECTS;

const money = (n: number) => `$${n.toLocaleString('en-US')}`;

export default function ProjectEstimator() {
  const [kind, setKind] = useState<Kind>('landing');
  const [selected, setSelected] = useState<string[]>([]);
  const [rush, setRush] = useState(false);
  const tr = useTr();

  const quote = useMemo(() => {
    const project = PROJECTS[kind];
    const additions = EXTRAS.filter((item) => selected.includes(item.id)).reduce(
      (sum, item) => sum + item.cost,
      0,
    );
    const factor = rush ? 1.25 : 1;
    return {
      min: Math.round((project.base + additions) * factor),
      max: Math.round((project.base + additions + 700) * factor),
      time: rush
        ? `${Math.max(1, project.minWeeks - 1)}–${Math.max(2, project.maxWeeks - 2)}`
        : `${project.minWeeks}–${project.maxWeeks}`,
    };
  }, [kind, selected, rush]);

  const handoff = () => {
    const project = PROJECTS[kind].label;
    const features = EXTRAS.filter((item) => selected.includes(item.id)).map(
      (item) => tr(item.label),
    );
    const range = `${money(quote.min)} – ${money(quote.max)}`;

    window.dispatchEvent(
      new CustomEvent('portfolio-estimate', {
        detail: {
          projectType: project,
          budget: range,
          message:
            `${tr("I'm interested in")}: ${tr(project)}.` +
            (features.length ? ` ${tr('Key features')}: ${features.join(', ')}.` : '') +
            (rush ? ` ${tr('Priority delivery requested.')}` : '') +
            ` ${tr('Estimated range')}: ${range}.`,
        },
      }),
    );
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="band band--split" id="estimate">
      <div className="rail">
        <p className="eyebrow">
          <T k="estimate" />
          <span className="idx">04</span>
        </p>
        <p className="rail-note">
          <Tx s={"A transparent starting range, refined against your real requirements."} />
        </p>
      </div>

      <div>
        <h2 className="h2">
          <SplitText s="Turn an idea into a clear first scope." />
        </h2>
        <p className="lede" style={{ marginBottom: '2rem' }}>
          <Tx s={"Pick what you need. You get an honest ballpark in seconds — no email gate, no sales call required."} />
        </p>

        <div className="estimator-tool">
          <label>
            <Tx s={"Project type"} />
            <select value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
              {Object.entries(PROJECTS).map(([value, item]) => (
                <option key={value} value={value}>
                  {tr(item.label)}
                </option>
              ))}
            </select>
          </label>

          <fieldset>
            <legend><Tx s={"Useful features"} /></legend>
            <div className="feature-options">
              {EXTRAS.map((item) => (
                <label key={item.id}>
                  <input
                    type="checkbox"
                    checked={selected.includes(item.id)}
                    onChange={() =>
                      setSelected((items) =>
                        items.includes(item.id)
                          ? items.filter((id) => id !== item.id)
                          : [...items, item.id],
                      )
                    }
                  />
                  <span>{tr(item.label)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="rush-option">
            <input
              type="checkbox"
              checked={rush}
              onChange={(e) => setRush(e.target.checked)}
            />
            <span><Tx s={"Priority delivery (under 2 weeks where possible)"} /></span>
          </label>

          <output className="quote-out">
            <span><Tx s={"Estimated investment"} /></span>
            <strong>
              {money(quote.min)} – {money(quote.max)}
            </strong>
            <em>{quote.time} {tr('weeks')} · {tr('final scope confirmed in a free call')}</em>
          </output>

          <button type="button" onClick={handoff} className="btn-primary">
            <Tx s={"Send this scope →"} />
          </button>
        </div>
      </div>
    </section>
  );
}
