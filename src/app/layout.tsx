import type { Metadata } from "next";
import "./globals.css";
import { TonalShell } from "@/components/tonal-shell";

const SITE_URL = "https://tonal.harlo.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tonal — Editorial Tonal UI Registry & Tailwind v4 Design System",
    template: "%s — Tonal",
  },
  description:
    "MIT-licensed shadcn compatible registry and editorial React UI kit with flat tonal surfaces, 19 copy-paste React components, 41 Tailwind v4 design tokens, WCAG AA contrast, and zero runtime bloat.",
  keywords: [
    "shadcn registry",
    "shadcn compatible registry",
    "Tailwind v4 design system",
    "Tailwind CSS v4",
    "editorial React UI kit",
    "flat tonal surfaces",
    "copy-paste React components",
    "React 19",
    "WCAG AA",
    "zero runtime",
    "design tokens",
    "Next.js UI kit",
    "MIT open source",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Tonal",
    title: "Tonal — Editorial Tonal UI Registry & Tailwind v4 Design System",
    description:
      "Free MIT shadcn compatible registry with 19 copy-paste React 19 primitives, blocks, and Tailwind v4 flat tonal surface tokens — WCAG AA verified with zero UI runtime.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tonal — Editorial Tonal UI Registry & Tailwind v4 Design System",
    description:
      "Free MIT shadcn compatible registry with flat tonal surfaces, 19 copy-paste React components, and Tailwind v4 design tokens.",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var d=document.documentElement;var p=new URLSearchParams(window.location.search);var qT=p.get('theme');var qM=p.get('mode');var t=(qT==='dark'||qT==='light')?qT:localStorage.getItem('tonal-theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}var m=(qM==='commerce'||qM==='pill')?qM:localStorage.getItem('tonal-mode');if(m!=='commerce'&&m!=='pill'){m='pill';}d.dataset.tonalTheme=t;d.dataset.tonalMode=m;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:opsz,wght@17..18,400;17..18,500;17..18,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <TonalShell>{children}</TonalShell>
      </body>
    </html>
  );
}
