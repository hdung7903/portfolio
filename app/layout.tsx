import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import "./portfolio.css";
import { LocaleProvider } from "./components/LocaleProvider";
import SiteNav from "./components/SiteNav";
import CustomCursor from "./components/CustomCursor";
import ClientEffects from "./components/ClientEffects";
import ScrollProgress from "./components/ScrollProgress";
import ScrollReveal from "./components/ScrollReveal";
import Tx from "./components/Tx";
import AiChatbot from "./components/AiChatbot";
import { CHAT_ENABLED } from "./lib/features";

// Both faces need the Vietnamese subset, or accented letters fall back mid-word.
const bodyFace = Be_Vietnam_Pro({
  variable: "--font-body-face",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const monoFace = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500"],
  display: "swap",
});

const displayFace = Newsreader({
  variable: "--font-display-face",
  subsets: ["latin", "vietnamese"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const TITLE = "Hoàng Dũng — hdung7903 | Frontend & Fullstack Developer";
const DESCRIPTION =
  "FPT University graduate specialising in JavaScript and TypeScript. I build clean, performant web applications — from polished UIs to scalable APIs. Available for freelance projects.";

export const viewport: Viewport = {
  themeColor: "#08080a",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio.hdung7903.id.vn"),
  title: {
    default: TITLE,
    template: "%s — Hoàng Dũng",
  },
  description: DESCRIPTION,
  keywords: [
    "Hoàng Dũng",
    "hdung7903",
    "freelance developer",
    "frontend developer",
    "fullstack developer",
    "React developer",
    "Next.js developer",
    "Node.js developer",
    "web developer Vietnam",
    "FPT University graduate",
  ],
  authors: [{ name: "Hoàng Dũng", url: "https://portfolio.hdung7903.id.vn" }],
  creator: "Hoàng Dũng",
  publisher: "Hoàng Dũng",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    alternateLocale: ["en_US"],
    url: "https://portfolio.hdung7903.id.vn",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Hoàng Dũng Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hoàng Dũng — hdung7903 | Frontend & Fullstack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
    creator: "@hdung7903",
  },
  alternates: {
    canonical: "https://portfolio.hdung7903.id.vn",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const year = new Date().getFullYear();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bodyFace.variable} ${monoFace.variable} ${displayFace.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LocaleProvider>
          {/* Drifting aurora field behind all content */}
          <div className="atmosphere" aria-hidden="true" />

          <a className="skip-link" href="#main">
            <Tx s={"Skip to content"} />
          </a>

          <ScrollProgress />
          <CustomCursor />
          <ClientEffects />
          <ScrollReveal />

          <SiteNav />

          <main id="main">{children}</main>

          {CHAT_ENABLED && <AiChatbot />}

          <footer className="site-footer">
            <div className="footer-inner">
              <span className="footer-copy">
                © {year} Hoàng Dũng — <Tx s="built with Next.js" />
              </span>
              <div className="footer-social">
                <a
                  href="https://github.com/hdung7903"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/hdung7903"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a href="#main"><Tx s={"Back to top ↑"} /></a>
              </div>
            </div>
          </footer>
        </LocaleProvider>
      </body>
    </html>
  );
}
