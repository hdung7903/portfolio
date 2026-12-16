import Link from "next/link";
import type { CSSProperties } from "react";
import ProjectCard from "./components/ProjectCard";
import ThreeSphereClient from "./components/ThreeSphereClient";
import ProjectEstimator from "./components/ProjectEstimator";
import ContactForm from "./components/ContactForm";
import StatCounter from "./components/StatCounter";
import HeroCta from "./components/HeroCta";
import SplitText from "./components/SplitText";
import {
  MarkPage,
  MarkApp,
  MarkApi,
  MarkMobile,
  MarkSignal,
  MarkCode,
  MarkSpeed,
  MarkKey,
} from "./components/Marks";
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
    desc: "We work out what the thing is for and who uses it. I pick a stack that fits the problem instead of the one I feel like using, then we agree milestones you can hold me to.",
  },
  {
    num: "02",
    title: "Build & refine",
    desc: "TypeScript throughout, keyboard and screen-reader paths checked as each feature lands. Performance is a budget I watch during the build, not something I profile at the end.",
  },
  {
    num: "03",
    title: "Ship & hand over",
    desc: "CI/CD, metadata, and analytics go in before launch. Then you get the repository, the docs, and the deployment, all in your own accounts.",
  },
];

const SERVICES = [
  {
    Mark: MarkPage,
    kicker: "From $600",
    title: "Landing page",
    desc: "One page that loads fast and does one job. React or Next.js, responsive from 320px up, with the copy and layout built together.",
  },
  {
    Mark: MarkApp,
    kicker: "From $2,200",
    title: "Web application",
    desc: "Dashboards, portals, and internal tools. Real authentication, a real database, and role-based access rather than a demo login.",
  },
  {
    Mark: MarkApi,
    kicker: "From $900",
    title: "REST API / backend",
    desc: "Node.js or NestJS over SQL or MongoDB. Validated input, JWT auth, and endpoints documented well enough for someone else to use.",
  },
  {
    Mark: MarkMobile,
    kicker: "From $3,000",
    title: "Mobile app",
    desc: "iOS and Android from one React Native codebase, built with Expo so you can push updates without waiting on review.",
  },
];

const PILLARS = [
  {
    Mark: MarkSignal,
    title: "Clear communication",
    desc: "You get a short written update each week and an honest answer when something slips. No status that means nothing.",
  },
  {
    Mark: MarkCode,
    title: "Production-grade code",
    desc: "Typed, tested, and structured so the next developer can read it. I write it assuming that developer is not me.",
  },
  {
    Mark: MarkSpeed,
    title: "Performance first",
    desc: "Core Web Vitals measured on a mid-range phone, not a laptop on fibre. Slow pages lose users before they lose rankings.",
  },
  {
    Mark: MarkKey,
    title: "You own everything",
    desc: "The code, the docs, and the deploy config live in your accounts from day one. Nothing is rented back to you.",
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
    a: "Scope decides it. A landing page and a web app with accounts and a database are different orders of work. Describe what you need and you will get an itemised quote, usually inside a day, with the assumptions written down so you can argue with them.",
  },
  {
    q: "How long will it take?",
    a: "A landing page is normally 1 to 2 weeks. A web app with auth and a database runs 4 to 8 weeks depending on how much of it is genuinely new. You get the milestone dates before we start, so a slip is visible rather than discovered at the end.",
  },
  {
    q: "Do I own the code and design?",
    a: "Yes, all of it. The repository, the docs, and the deployment config sit in your own accounts, set up that way from the first commit rather than migrated over at the end.",
  },
  {
    q: "What happens after launch?",
    a: "There is a support window after handover for fixes and questions. After that I am available for maintenance or new features, but you are not locked into it, and the handover is complete enough that you could hire someone else.",
  },
  {
    q: "Can you work with my existing team or codebase?",
    a: "Yes. I will follow your conventions rather than impose mine, and work through whatever review process you already have. I am equally happy owning a build outright.",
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
                className="reveal-line accent-word"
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
            A degree, then client work. Dates and places, no padding.
          </p>
        </div>

        <div>
          <h2 className="h2">
            <SplitText>Four years studying. Then straight into shipping.</SplitText>
          </h2>

        <div className="timeline">
          <div className="timeline-item" data-reveal="">
            <div className="timeline-dot" />
            <p className="timeline-date">2024 — Present</p>
            <h3 className="timeline-title">Freelance Fullstack Developer</h3>
            <h4 className="timeline-org">Remote · Global</h4>
            <p className="timeline-desc">
              Client work in Next.js, React, and Node.js: web apps and landing
              pages, deployed and maintained. Most of the work goes into the
              parts people notice second, like how fast the first paint is and
              whether the layout survives a 320px screen.
            </p>
          </div>

          <div className="timeline-item" data-reveal="2">
            <div className="timeline-dot" />
            <p className="timeline-date">2021 — 2025</p>
            <h3 className="timeline-title">B.S. Software Engineering</h3>
            <h4 className="timeline-org">FPT University</h4>
            <p className="timeline-desc">
              Software engineering, web technologies, databases, and
              distributed systems. I took on commercial work alongside
              coursework from the second year on.
            </p>
          </div>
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
            A campaign site, a storefront, and an enterprise platform. Each
            needed a different answer.
          </p>
        </div>

        <div>
          <h2 className="h2">
            <SplitText>Three builds, three different problems.</SplitText>
          </h2>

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
                A study workspace for FPT Education&apos;s &quot;Đợi Mình Là
                Rực Rỡ&quot; campaign. Pomodoro timer, lo-fi player, and sticky
                notes, all of which survive a page reload, because students kept
                losing sessions during exam week.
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
                A storefront for a tea brand. Catalogue, cart, accounts, and
                order management, with server state kept in React Query so the
                cart and stock counts never drift apart.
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
                HR, Scrum boards, internal chat, and a shared calendar in one
                system. A Spring Boot modular monolith behind a Next.js
                dashboard: one deploy unit, but module boundaries strict enough
                to split later if it ever needs to be.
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
            Every stage ends in something you can open and judge for
            yourself.
          </p>
        </div>

        <div>
          <h2 className="h2">
            <SplitText>Plan it, build it, hand it over.</SplitText>
          </h2>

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
            These are real starting prices. The estimator above will get you
            closer.
          </p>
        </div>

        <div>
          <h2 className="h2">
            <SplitText>Four things I build well.</SplitText>
          </h2>

        <div className="grid-2">
          {SERVICES.map((item, i) => (
            <div
              key={item.title}
              className="tile"
              data-reveal={i ? String(Math.min(i + 1, 4)) : ""}
            >
              <span className="tile-icon">
                <item.Mark />
              </span>
              <p className="tile-kicker">{item.kicker}</p>
              <h3 className="tile-title">{item.title}</h3>
              <p className="tile-desc">{item.desc}</p>
            </div>
          ))}
        </div>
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
            What tends to matter six months after launch.
          </p>
        </div>

        <div>
          <h2 className="h2">
            <SplitText>What you actually get.</SplitText>
          </h2>

          <div className="grid-4">
            {PILLARS.map((item, i) => (
              <div
                key={item.title}
                className="tile"
                data-reveal={i ? String(Math.min(i + 1, 4)) : ""}
              >
                <span className="tile-icon">
                  <item.Mark />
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
            If yours is not here, the assistant in the corner can answer it.
          </p>
        </div>

        <div>
          <h2 className="h2">
            <SplitText>The questions I get asked most.</SplitText>
          </h2>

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
              <em className="accent-word">together.</em>
            </h2>
            <p className="contact-sub">
              Freelance projects, short contracts, or full-time. Tell me what
              you are building and I will reply within a day, even if it is to
              say I am not the right fit.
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
