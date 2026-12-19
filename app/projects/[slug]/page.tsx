import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Tx from "../../components/Tx";
import type { Phrase } from "../../lib/vi";

interface ProjectData {
  title: Phrase;
  subtitle: Phrase;
  num: string;
  role: Phrase;
  duration: Phrase;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  screenshots?: { src: string; alt: string }[];
  overview: Phrase;
  features: Phrase[];
  architecture: {
    title: Phrase;
    details: Phrase;
  }[];
  challenges?: {
    problem: Phrase;
    solution: Phrase;
  }[];
}

const PROJECTS_MAP: Record<string, ProjectData> = {
  "tram-hoc": {
    num: "01",
    title: "Trạm Học",
    subtitle: "Online study workspace built for FPT Education's student base.",
    role: "Fullstack Developer",
    duration: "04/2026 - 05/2026",
    tags: ["Next.js", "TypeScript", "FPT Education", "Tailwind CSS"],
    overview: "Trạm Học is an immersive online study workspace developed for FPT Education's \"Đợi Mình Là Rực Rỡ\" campaign. It provides students with a peaceful, highly focused digital environment to study, featuring custom Pomodoro timers, interactive sticky notes, atmospheric ambient lo-fi music playlists, and a distractions-free minimalist view to increase efficiency during intense exam periods.",
    features: [
      "Customizable Pomodoro timer with pre-set intervals for session and breaks.",
      "Real-time lo-fi music player supporting dynamic tracks and atmospheric audio control.",
      "Interactive digital sticky notes stored per session for tasks tracking.",
      "Highly optimized dark ambient interface focusing on visual comfort."
    ],
    architecture: [
      {
        title: "Frontend Layer",
        details: "Built with Next.js App Router and TypeScript for fast rendering, reliable static assets loading, and type safety across complex reactive states."
      },
      {
        title: "State & Persistence",
        details: "Client-side state is managed with React Context and localStorage, enabling Pomodoro timers, sticky notes, and audio state to persist across sessions without any backend dependency."
      },
      {
        title: "Media Handling",
        details: "Highly responsive audio element management with customized web controls for smooth background playback across mobile and desktop devices."
      }
    ],
    challenges: [
      {
        problem: "Ensuring persistent timer and music playback when navigating between subpages or during network interruptions.",
        solution: "Configured a centralized client-side state provider in React and leveraged browser LocalStorage for session preservation and smooth transition states."
      },
      {
        problem: "Achieving near-zero page load times to ensure immediate focus for incoming students.",
        solution: "Implemented strict code-splitting, lazy-loaded heavy lo-fi audio tracks, and utilized Next.js Image Optimization to maintain exceptional Core Web Vitals."
      }
    ]
  },
  "teecraft": {
    num: "02",
    title: "TeeCraft",
    subtitle: "T-shirt store with a design studio: type a prompt or upload an image, then print what you made.",
    role: "Lead Frontend Developer",
    duration: "10/2025 - 11/2025",
    tags: ["Next.js", "TypeScript", "Redux", "Fabric.js", "shadcn/ui"],
    liveUrl: "https://teeshop.hdung7903.id.vn",
    githubUrl: "https://github.com/hdung7903/teecraft-fe",
    screenshots: [
      { src: "/previews/teecraft-home.webp", alt: "TeeCraft home page" },
      { src: "/previews/teecraft-shop.webp", alt: "TeeCraft product catalogue" },
    ],
    overview: "TeeCraft is a Vietnamese T-shirt store where customers can buy from the catalogue or design their own. The design studio takes a text prompt or an uploaded photo, generates or restyles the artwork with AI, and places it on the garment on a canvas. Cart, checkout, saved designs and an admin back office complete the flow.",
    features: [
      "AI design chat that generates artwork from a prompt or restyles an uploaded photo.",
      "Canvas editor built on Fabric.js for placing artwork on the shirt.",
      "Cart and checkout with vouchers, cash on delivery or SePay QR payment.",
      "Customer account with order history and saved designs.",
      "Admin area for products, categories, templates, orders, users, vouchers and revenue."
    ],
    architecture: [
      {
        title: "Frontend",
        details: "Next.js App Router with TypeScript. UI built from shadcn/ui and Radix primitives on Tailwind CSS."
      },
      {
        title: "State Management",
        details: "Redux Toolkit holds the session and the cart, and the cart is synced with the server through async thunks."
      },
      {
        title: "Service Layer",
        details: "Typed service modules wrap the REST API and a separate AI image service."
      }
    ]
  },
  "erp-template": {
    num: "03",
    title: "ERP Template",
    subtitle: "Full-stack ERP template: HR and access control working end to end, collaboration modules in progress.",
    role: "Fullstack Developer",
    duration: "05/2025 - Present",
    liveUrl: "https://erp.hdung7903.id.vn",
    screenshots: [
      { src: "/previews/erp-hr.webp", alt: "ERP employee directory" },
      { src: "/previews/erp-flow.webp", alt: "ERP cumulative flow report" },
    ],
    tags: ["Next.js", "React", "Spring Boot", "Java", "PostgreSQL", "Redis", "Docker"],
    overview: "ERP Template is a full-stack enterprise resource planning template. HR management, authentication and role-based access control run end to end against a Spring Boot modular monolith backed by PostgreSQL and Redis. Scrum boards, calendar, chat and notifications have their database schema and Next.js screens, with the API wiring still in progress.",
    features: [
      "Complete HRM suite: employee onboarding, skill profiles, labour contracts with Vietnamese labour-law validation, two-level leave approval, and IP/GPS-based timekeeping.",
      "Role-based access control with a visual permission matrix for managing roles and granular permissions.",
      "Secure authentication: email login, OTP verification, refresh tokens, forced first-login password change, and account locking enforced at the JWT filter level.",
      "Agile/Scrum project views: projects, sprints, Kanban board, backlog and flow reports (cumulative flow, cycle and lead time), explorable in the live demo.",
      "Try it with the demo accounts on the login page (Admin, Project Manager, Developer, HR). The sample data is reset periodically.",
      "Chat, team calendar and notification center designed and laid out, not yet connected to the API."
    ],
    architecture: [
      {
        title: "Backend — Modular Monolith",
        details: "Spring Boot 4 on Java 17, organized into independent domain modules (auth, hrm, project, issue, ticket, calendar, chat, notification). Uses Spring Data JPA, Spring Security, Flyway migrations and WebSocket for real-time features."
      },
      {
        title: "Frontend — Next.js Dashboard",
        details: "Next.js 16 App Router with React 19 and TypeScript. State is managed with Redux Toolkit, the UI is built on Tailwind CSS v4 with shadcn/ui and Radix primitives, and dashboards are visualized with Recharts."
      },
      {
        title: "Data & Infrastructure",
        details: "PostgreSQL as the primary store with Flyway-versioned schema migrations, Redis for caching and sessions, Spring Mail + Thymeleaf for transactional emails, and Docker Compose to orchestrate the full stack locally."
      }
    ],
    challenges: [
      {
        problem: "Enforcing complex Vietnamese labour-law rules (probation limits, contract durations, regional minimum wage) consistently when creating contracts.",
        solution: "Centralized business validation in the contract service layer with explicit rule checks, surfacing clear, localized error messages to the frontend before persistence."
      },
      {
        problem: "Preventing access from locked accounts without hammering the database on every request.",
        solution: "Implemented a JwtAuthenticationFilter that validates account status from the token claims, rejecting requests from INACTIVE accounts without repeated database lookups."
      },
      {
        problem: "Keeping a large feature surface (HRM, Agile, chat, calendar) maintainable across a two-person stack split.",
        solution: "Adopted a modular monolith on the backend and route-group based App Router structure on the frontend, isolating each domain so modules can evolve and connect to APIs incrementally."
      }
    ]
  }
};

export function generateStaticParams() {
  return [{ slug: "tram-hoc" }, { slug: "teecraft" }, { slug: "erp-template" }];
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const project = PROJECTS_MAP[slug];
  if (!project) return {};

  return {
    title: project.title,
    description: project.subtitle,
    alternates: { canonical: `https://portfolio.hdung7903.id.vn/projects/${slug}` },
    openGraph: {
      title: `${project.title} — Hoàng Dũng`,
      description: project.subtitle,
      type: "article",
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Hoàng Dũng`,
      description: project.subtitle,
      images: ["/og-image.png"],
    }
  };
}

export default async function ProjectDetail({ params }: { params: Params }) {
  const { slug } = await params;
  const project = PROJECTS_MAP[slug];

  if (!project) {
    notFound();
  }
  const sequence = ["tram-hoc", "teecraft", "erp-template"];
  const index = sequence.indexOf(slug);
  const previousSlug = sequence[(index + sequence.length - 1) % sequence.length];
  const nextSlug = sequence[(index + 1) % sequence.length];

  return (
    <div className="case-study-container">
      <div className="case-study-hero">
        <Link href="/#work" className="back-link" transitionTypes={["nav-back"]}>
          <Tx s={"← Back to work"} />
        </Link>
        <div className="cs-header">
          <span className="cs-num">{project.num}</span>
          <h1 className="cs-title">{project.title}</h1>
          <p className="cs-subtitle"><Tx s={project.subtitle} /></p>
        </div>
        <div className="cs-meta-grid">
          <div>
            <span className="cs-meta-label"><Tx s={"Role"} /></span>
            <span className="cs-meta-val"><Tx s={project.role} /></span>
          </div>
          <div>
            <span className="cs-meta-label"><Tx s={"Duration"} /></span>
            <span className="cs-meta-val"><Tx s={project.duration} /></span>
          </div>
          <div>
            <span className="cs-meta-label"><Tx s={"Tech Stack"} /></span>
            <div className="cs-meta-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="ptag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="case-study-body">
        <div className="cs-section" data-reveal="">
          <h2 className="cs-section-title"><Tx s={"Overview"} /></h2>
          <p className="cs-section-text"><Tx s={project.overview} /></p>
          {project.screenshots?.map((shot) => (
            <Image
              key={shot.src}
              className="cs-shot"
              src={shot.src}
              alt={shot.alt}
              width={1200}
              height={675}
              sizes="(max-width: 900px) 100vw, 860px"
            />
          ))}
          <div className="cs-links">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Tx s={"↗ Visit Live Site"} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Tx s={"↗ View Repository"} />
              </a>
            )}
          </div>
        </div>

        <div className="cs-section" data-reveal="">
          <h2 className="cs-section-title"><Tx s={"Core Features"} /></h2>
          <ul className="cs-list">
            {project.features.map((feat, index) => (
              <li key={index} className="cs-list-item">
                <Tx s={feat} />
              </li>
            ))}
          </ul>
        </div>

        <div className="cs-section" data-reveal="">
          <h2 className="cs-section-title"><Tx s={"Technical Architecture"} /></h2>
          <div className="cs-arch-grid">
            {project.architecture.map((arch, index) => (
              <div key={index} className="cs-arch-card">
                <h3 className="cs-arch-card-title"><Tx s={arch.title} /></h3>
                <p className="cs-arch-card-text"><Tx s={arch.details} /></p>
              </div>
            ))}
          </div>
        </div>

        {project.challenges && (
          <div className="cs-section" data-reveal="">
            <h2 className="cs-section-title"><Tx s={"Challenges & Solutions"} /></h2>
            <div className="cs-challenges">
              {project.challenges.map((ch, index) => (
                <div key={index} className="cs-challenge-card">
                  <div className="cs-challenge-block">
                    <span className="cs-block-label label-problem"><Tx s={"Challenge"} /></span>
                    <p className="cs-block-text"><Tx s={ch.problem} /></p>
                  </div>
                  <div className="cs-challenge-block">
                    <span className="cs-block-label label-solution"><Tx s={"Solution"} /></span>
                    <p className="cs-block-text"><Tx s={ch.solution} /></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="case-study-footer">
        <Link href="/#work" className="btn-ghost">
          <Tx s={"← Back to work"} />
        </Link>
        <div className="case-project-nav">
          <Link href={`/projects/${previousSlug}`} className="case-project-link"><Tx s="← Previous:" /> {PROJECTS_MAP[previousSlug].title}</Link>
          <Link href={`/projects/${nextSlug}`} className="case-project-link"><Tx s="Next:" /> {PROJECTS_MAP[nextSlug].title} →</Link>
        </div>
      </div>
    </div>
  );
}
