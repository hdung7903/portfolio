import Link from "next/link";
import type { CSSProperties } from "react";
import ProjectCard from "./components/ProjectCard";
import ThreeSphereClient from "./components/ThreeSphereClient";
import ProjectEstimator from "./components/ProjectEstimator";
import ContactForm from "./components/ContactForm";
import StatCounter from "./components/StatCounter";
import HeroCta from "./components/HeroCta";
import { AvailabilityChip, ScrollCue } from "./components/HeroChip";

const FRONTEND = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "React Native",
  "Tailwind CSS",
  "shadcn/ui",
  "Ant Design",
];

const BACKEND = [
  "Node.js",
  "NestJS",
  "Express.js",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Docker",
  "CI/CD",
  "Firebase",
];

const MARQUEE = [
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "Docker",
  "React Native",
  "Tailwind",
  "Spring Boot",
];

const PROCESS = [
  {
    num: "01",
    title: "Discovery & plan",
    desc: "Understand the goal, map user needs, pick the stack that fits, and agree milestones so delivery dates are real rather than hopeful.",
  },
  {
    num: "02",
    title: "Build & refine",
    desc: "Type-safe TypeScript, considered layouts, accessible components, and performance budgets checked as features land — not bolted on later.",
  },
  {
    num: "03",
    title: "Ship & hand over",
    desc: "Automated CI/CD, SEO and metadata tuned, analytics wired up, then a clean handover of code, docs, and deployment.",
  },
];

const SERVICES = [
  {
    icon: "◈",
    kicker: "From $600",
    title: "Landing page",
    desc: "Conversion-focused pages with clean UI and fast loads. Built in React or Next.js, responsive from 320px up.",
  },
  {
    icon: "◉",
    kicker: "From $2,200",
    title: "Web application",
    desc: "Dashboards, portals, and internal tools with authentication, a real database, and role-based access.",
  },
  {
    icon: "◐",
    kicker: "From $900",
    title: "REST API / backend",
    desc: "APIs with Node.js or NestJS over MongoDB or SQL, JWT auth, validation, and documented endpoints.",
  },
  {
    icon: "◑",
    kicker: "From $3,000",
    title: "Mobile app",
    desc: "Cross-platform iOS and Android with React Native and Expo. One codebase, native feel, OTA updates.",
  },
];

const PILLARS = [
  {
    icon: "◇",
    title: "Clear communication",
    desc: "Regular updates, honest timelines, no jargon. You always know exactly where your project stands.",
  },
  {
    icon: "◆",
    title: "Production-grade code",
    desc: "Type-safe TypeScript, tested flows, and clean architecture that you or any future developer can build on.",
  },
  {
    icon: "◈",
    title: "Performance first",
    desc: "Fast loads, strong Core Web Vitals, and SEO-ready output — because speed wins both users and rankings.",
  },
  {
    icon: "❖",
    title: "You own everything",
    desc: "Full source code, documentation, and a clean handover. No lock-in, no hidden dependencies.",
  },
];

const STATS = [
  { value: "<24h", label: "Response time" },
  { value: "100%", label: "Code ownership" },
  { value: "7+", label: "Years coding" },
  { value: "∞", label: "Post-launch support" },
];

const FAQS = [
  {
    q: "How much does a project cost?",
    a: "It depends on scope. A landing page, a full web app, and a mobile app are very different efforts. Tell me what you need and I'll send a clear, itemised quote with no surprises — usually within a day.",
  },
  {
    q: "How long will it take?",
    a: "A polished landing page typically takes 1–2 weeks; a full web app with auth and a database runs 4–8 weeks depending on features. You'll get a milestone-based timeline before we start so you can plan around it.",
  },
  {
    q: "Do I own the code and design?",
    a: "Yes — completely. On delivery you receive the full source code, documentation, and deployment setup. Everything lives in your repositories and accounts. No vendor lock-in.",
  },
  {
    q: "What happens after launch?",
    a: "I don't disappear after handover. I offer a support window for fixes and questions, and I'm available for ongoing maintenance or new features whenever you need them.",
  },
  {
    q: "Can you work with my existing team or codebase?",
    a: "Absolutely. I can join an existing project, follow your conventions, and collaborate through Git, code reviews, and your preferred tools — or take full ownership of a greenfield build.",
  },
];

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Hoàng Dũng",
    alternateName: "hdung7903",
    url: "https://hdung7903.id.vn",
    image: "https://hdung7903.id.vn/og-image.png",
    sameAs: ["https://github.com/hdung7903", "https://linkedin.com/in/hdung7903"],
    jobTitle: "Frontend & Fullstack Developer",
    alumniOf: { "@type": "EducationalOrganization", name: "FPT University" },
    knowsAbout: [...FRONTEND, ...BACKEND, "Git", "Web Development"],
    description:
      "FPT University graduate specializing in JavaScript and TypeScript. I build clean, performant web applications — from polished UIs to scalable APIs. Available for freelance.",
    email: "leduyhoangdung6i@gmail.com",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([personJsonLd, faqJsonLd]).replace(/</g, "\\u003c"),
        }}
      />

      {/* ── HERO ───────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-left">
          <AvailabilityChip />

          <h1>
            <span className="reveal-wrap">
              <span className="reveal-line" style={{ "--delay": "0" } as CSSProperties}>
                Frontend
              </span>
            </span>
            <span className="reveal-wrap">
              <em
                className="reveal-line sheen"
                style={{ "--delay": "1" } as CSSProperties}
              >
                &amp; Fullstack
              </em>
            </span>
            <span className="reveal-wrap">
              <span className="reveal-line" style={{ "--delay": "2" } as CSSProperties}>
                Developer
              </span>
            </span>
          </h1>

          <p className="hero-sub">
            FPT University graduate specialising in{" "}
            <strong>JavaScript and TypeScript</strong>. I build clean, performant
            web applications — from polished UIs to scalable APIs.
          </p>

          <HeroCta />

          <dl className="hero-meta">
            <div>
              <dt>Based in</dt>
              <dd>Vietnam · Remote</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Next.js · Node.js</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>Taking projects</dd>
            </div>
          </dl>
        </div>

        <div className="hero-right" id="stack">
          <div className="hero-orbit">
            <ThreeSphereClient />
          </div>

          <div className="stack-head">
            <span>Tech stack</span>
            <em>{FRONTEND.length + BACKEND.length} tools</em>
          </div>

          <div className="stack-groups">
            <div className="stack-group">
              <p>Frontend</p>
              <div className="chip-row">
                {FRONTEND.map((skill, i) => (
                  <span
                    key={skill}
                    className="chip"
                    style={{ "--i": String(i) } as CSSProperties}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="stack-group">
              <p>Backend &amp; DevOps</p>
              <div className="chip-row">
                {BACKEND.map((skill, i) => (
                  <span
                    key={skill}
                    className="chip"
                    style={
                      { "--i": String(FRONTEND.length + i) } as CSSProperties
                    }
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ScrollCue />

      {/* ── MARQUEE ────────────────────────────────────────── */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <span key={copy}>
              {MARQUEE.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── EXPERIENCE ─────────────────────────────────────── */}
      <section className="band band--split" id="experience">
        <div className="rail">
          <p className="eyebrow">
            Experience
            <span className="idx">01</span>
          </p>
          <p className="rail-note">
            Four years of study, then straight into shipping for real clients.
          </p>
        </div>

        <div className="timeline">
          <div className="timeline-item" data-reveal="">
            <div className="timeline-dot" />
            <p className="timeline-date">2024 — Present</p>
            <h3 className="timeline-title">Freelance Fullstack Developer</h3>
            <h4 className="timeline-org">Remote · Global</h4>
            <p className="timeline-desc">
              Building bespoke web applications and high-performance landing
              pages in Next.js, React, and Node.js on modern cloud platforms.
              Focused on deliverability, SEO, and responsive layout systems that
              hold up on real devices.
            </p>
          </div>

          <div className="timeline-item" data-reveal="2">
            <div className="timeline-dot" />
            <p className="timeline-date">2021 — 2025</p>
            <h3 className="timeline-title">B.S. Software Engineering</h3>
            <h4 className="timeline-org">FPT University</h4>
            <p className="timeline-desc">
              Advanced software engineering principles, web technologies,
              database management, and distributed systems — alongside a steady
              stream of academic and commercial builds.
            </p>
          </div>
        </div>
      </section>

      {/* ── WORK ───────────────────────────────────────────── */}
      <section className="band band--split" id="work">
        <div className="rail">
          <p className="eyebrow">
            Selected work
            <span className="idx">02</span>
          </p>
          <p className="rail-note">
            Three builds that cover the range: campaign site, storefront, and
            enterprise platform.
          </p>
        </div>

        <div className="projects">
          <ProjectCard>
            <div
              className="project-preview tram-preview"
              aria-label="Trạm Học — focus session preview"
            >
              <i className="art" aria-hidden="true" />
              <span>08:25 · focus session</span>
              <strong>Trạm Học</strong>
              <i>lo-fi · pomodoro · sticky notes</i>
            </div>

            <div className="project-body">
              <div className="project-head">
                <span className="project-num">01</span>
                <h3 className="project-title">Trạm Học</h3>
              </div>
              <p className="project-desc">
                Online study workspace built for FPT Education&apos;s &quot;Đợi
                Mình Là Rực Rỡ&quot; campaign. Pomodoro timer, lo-fi player,
                sticky notes, and a distraction-free focus mode — supporting
                students through exam season.
              </p>
              <div className="project-tags">
                <span className="ptag">Next.js</span>
                <span className="ptag">TypeScript</span>
                <span className="ptag">FPT Education</span>
                <span className="ptag">Tailwind CSS</span>
              </div>
              <div className="project-links">
                <a
                  className="plink featured"
                  href="https://tramhoc.fpt.edu.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live site ↗
                </a>
                <Link
                  className="plink"
                  href="/projects/tram-hoc"
                  transitionTypes={["nav-forward"]}
                >
                  Case study →
                </Link>
              </div>
            </div>
          </ProjectCard>

          <ProjectCard>
            <div
              className="project-preview tea-preview"
              aria-label="TeaCraft — storefront preview"
            >
              <i className="art" aria-hidden="true" />
              <span>Tea Craft · storefront</span>
              <strong>Jasmine No. 04</strong>
              <i>add to bag · $18</i>
            </div>

            <div className="project-body">
              <div className="project-head">
                <span className="project-num">02</span>
                <h3 className="project-title">TeaCraft</h3>
              </div>
              <p className="project-desc">
                Full-featured e-commerce storefront for a tea brand: product
                catalog, cart, user authentication, and order management behind a
                clean, responsive interface.
              </p>
              <div className="project-tags">
                <span className="ptag">React</span>
                <span className="ptag">TypeScript</span>
                <span className="ptag">Redux</span>
                <span className="ptag">shadcn/ui</span>
                <span className="ptag">React Query</span>
              </div>
              <div className="project-links">
                <Link
                  className="plink featured"
                  href="/projects/tea-craft"
                  transitionTypes={["nav-forward"]}
                >
                  Case study →
                </Link>
                <a
                  className="plink"
                  href="https://github.com/hdung7903/teecraft-fe"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </ProjectCard>

          <ProjectCard>
            <div
              className="project-preview erp-preview"
              aria-label="ERP Template — dashboard preview"
            >
              <i className="art" aria-hidden="true">
                {[38, 62, 48, 88, 55, 72, 44].map((h, i) => (
                  <b
                    key={h}
                    style={{ "--h": `${h}%`, "--d": String(i) } as CSSProperties}
                  />
                ))}
              </i>
              <span>Team overview</span>
              <strong>12 tasks in progress</strong>
              <i>HR · Projects · Calendar</i>
            </div>

            <div className="project-body">
              <div className="project-head">
                <span className="project-num">03</span>
                <h3 className="project-title">ERP Template</h3>
              </div>
              <p className="project-desc">
                Full-stack enterprise ERP with HRM, Agile/Scrum project
                management, internal chat, calendar, and real-time
                notifications — a Spring Boot modular monolith behind a Next.js
                dashboard, with RBAC, JWT auth, and PostgreSQL.
              </p>
              <div className="project-tags">
                <span className="ptag">Next.js</span>
                <span className="ptag">Spring Boot</span>
                <span className="ptag">Java</span>
                <span className="ptag">PostgreSQL</span>
                <span className="ptag">Redis</span>
                <span className="ptag">Docker</span>
              </div>
              <div className="project-links">
                <Link
                  className="plink featured"
                  href="/projects/erp-template"
                  transitionTypes={["nav-forward"]}
                >
                  Case study →
                </Link>
                <a
                  className="plink"
                  href="https://github.com/hdung7903/erp-template"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </ProjectCard>
        </div>
      </section>

      {/* ── PROCESS ────────────────────────────────────────── */}
      <section className="band band--split" id="process">
        <div className="rail">
          <p className="eyebrow">
            How it works
            <span className="idx">03</span>
          </p>
          <p className="rail-note">
            Three stages, each ending in something you can see and sign off.
          </p>
        </div>

        <div className="grid-3">
          {PROCESS.map((item, i) => (
            <div
              key={item.num}
              className="tile"
              data-num={item.num}
              data-reveal={i ? String(i + 1) : ""}
            >
              <p className="tile-kicker">Step {item.num}</p>
              <h3 className="tile-title">{item.title}</h3>
              <p className="tile-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <ProjectEstimator />

      {/* ── SERVICES ───────────────────────────────────────── */}
      <section className="band band--split" id="services">
        <div className="rail">
          <p className="eyebrow">
            What I offer
            <span className="idx">05</span>
          </p>
          <p className="rail-note">
            Starting prices are real floors, not bait — the estimator above gives
            a fuller picture.
          </p>
        </div>

        <div className="grid-2">
          {SERVICES.map((item, i) => (
            <div
              key={item.title}
              className="tile"
              data-reveal={i ? String(Math.min(i + 1, 4)) : ""}
            >
              <span className="tile-icon" aria-hidden="true">
                {item.icon}
              </span>
              <p className="tile-kicker">{item.kicker}</p>
              <h3 className="tile-title">{item.title}</h3>
              <p className="tile-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY ────────────────────────────────────────────── */}
      <section className="band band--split" id="why">
        <div className="rail">
          <p className="eyebrow">
            Why work with me
            <span className="idx">06</span>
          </p>
          <p className="rail-note">
            The things clients actually notice, six months after launch.
          </p>
        </div>

        <div>
          <div className="grid-4">
            {PILLARS.map((item, i) => (
              <div
                key={item.title}
                className="tile"
                data-reveal={i ? String(Math.min(i + 1, 4)) : ""}
              >
                <span className="tile-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <h3 className="tile-title">{item.title}</h3>
                <p className="tile-desc">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="stats-strip">
            {STATS.map((stat) => (
              <StatCounter key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────── */}
      <section className="band band--split" id="faq">
        <div className="rail">
          <p className="eyebrow">
            FAQ
            <span className="idx">07</span>
          </p>
          <p className="rail-note">
            Still unsure about something? Ask the assistant, bottom right.
          </p>
        </div>

        <div className="faq-list">
          {FAQS.map(({ q, a }) => (
            <details className="faq-item" key={q}>
              <summary>
                {q}
                <span className="faq-marker" aria-hidden="true" />
              </summary>
              <p className="faq-answer">{a}</p>
            </details>
          ))}
          <details className="faq-item">
            <summary>
              How do we get started?
              <span className="faq-marker" aria-hidden="true" />
            </summary>
            <p className="faq-answer">
              Just <a className="tlink" href="#contact">send me a message</a>{" "}
              describing your idea. We&apos;ll talk through the goals, I&apos;ll
              suggest an approach and a quote, and once it works for you, we
              begin.
            </p>
          </details>
        </div>
      </section>

      {/* ── CONTACT ────────────────────────────────────────── */}
      <section className="band" id="contact">
        <p className="eyebrow" style={{ marginBottom: "2.5rem" }}>
          Contact
          <span className="idx">08</span>
        </p>

        <div className="contact-grid">
          <div>
            <h2 className="contact-head">
              Let&apos;s build
              <br />
              something
              <br />
              <em className="sheen">together.</em>
            </h2>
            <p className="contact-sub">
              Available for freelance projects, short-term contracts, and
              full-time opportunities. Response within 24 hours.
            </p>

            <div className="contact-trust">
              <span className="trust-line">
                <span className="check" aria-hidden="true">
                  ✓
                </span>
                Free initial consultation — no commitment
              </span>
              <span className="trust-line">
                <span className="check" aria-hidden="true">
                  ✓
                </span>
                Clear, fixed quote before any work begins
              </span>
              <span className="trust-line">
                <span className="check" aria-hidden="true">
                  ✓
                </span>
                Full code ownership handed over on delivery
              </span>
            </div>
          </div>

          <div>
            <ContactForm />

            <div className="contact-links">
              <a className="clink" href="mailto:leduyhoangdung6i@gmail.com">
                <span>
                  <span className="clink-label">Email</span>
                  <span className="clink-val">leduyhoangdung6i@gmail.com</span>
                </span>
                <span className="clink-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a
                className="clink"
                href="https://linkedin.com/in/hdung7903"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <span className="clink-label">LinkedIn</span>
                  <span className="clink-val">linkedin.com/in/hdung7903</span>
                </span>
                <span className="clink-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a
                className="clink"
                href="https://github.com/hdung7903"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <span className="clink-label">GitHub</span>
                  <span className="clink-val">github.com/hdung7903</span>
                </span>
                <span className="clink-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
