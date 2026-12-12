import { REGISTRY_CATALOG } from "@/lib/registry-catalog";

export const SITE_URL = "https://tonal.harlo.dev";
export const GITHUB_URL = "https://github.com/1solomonwakhungu/tonal";
export const HARLO_URL = "https://harlo.dev";
export const REGISTRY_INDEX_URL = `${SITE_URL}/r/registry.json`;
export const INSTALL_HERO_CMD = `npx shadcn@latest add ${SITE_URL}/r/editorial-hero.json`;
export const INSTALL_TOKENS_CMD = `npx shadcn@latest add ${SITE_URL}/r/tonal-tokens.json`;

export const TONAL_VERSION = "0.2.0";
export const TONAL_UPDATED_YEAR = "2026";
export const TONAL_UPDATED_DATE = "2026-12-12";

export const TONAL_COUNTS = {
  totalItems: REGISTRY_CATALOG.length,
  tokens: REGISTRY_CATALOG.filter((i) => i.category === "tokens").length,
  primitives: REGISTRY_CATALOG.filter((i) => i.category === "primitives").length,
  blocks: REGISTRY_CATALOG.filter((i) => i.category === "blocks").length,
  rootCssTokens: 41,
  darkCssOverrides: 35,
  tailwindThemeTokens: 30,
  sourceLines: 2996,
  sourceSizeKb: "94.7 kB",
  tokensFileSizeKb: "5.7 kB",
  demoSites: 4,
} as const;

export interface TonalSpecRow {
  spec: string;
  value: string;
  details: string;
}

export const TONAL_SPEC_ROWS: TonalSpecRow[] = [
  {
    spec: "Pricing & License",
    value: "$0 / Free / MIT Open Source",
    details:
      "Free for personal and commercial projects under the MIT License; open-source Google Sans typography (SIL OFL-1.1).",
  },
  {
    spec: "Registry Format",
    value: "shadcn compatible registry",
    details: `JSON manifests served at ${REGISTRY_INDEX_URL} with full HTTPS registryDependencies.`,
  },
  {
    spec: "Registry Inventory",
    value: `${TONAL_COUNTS.totalItems} items (${TONAL_COUNTS.tokens} token sheet, ${TONAL_COUNTS.primitives} primitives, ${TONAL_COUNTS.blocks} blocks)`,
    details: `${TONAL_COUNTS.sourceLines.toLocaleString("en-US")} lines (${TONAL_COUNTS.sourceSizeKb} unminified) of TypeScript, TSX, and CSS source.`,
  },
  {
    spec: "CSS Tokens & Styling",
    value: "Tailwind v4 design system",
    details: `${TONAL_COUNTS.rootCssTokens} :root CSS custom properties, ${TONAL_COUNTS.darkCssOverrides} dark overrides, and ${TONAL_COUNTS.tailwindThemeTokens} Tailwind CSS v4 @theme inline utility mappings (${TONAL_COUNTS.tokensFileSizeKb}).`,
  },
  {
    spec: "Visual Architecture",
    value: "Editorial React UI kit · flat tonal surfaces",
    details:
      "Flat surface steps (#FFFFFF, #F8F9FA, #F4F2EE, #F0F4F9, #E8F0FE, #E6F4EA), 24px bento tiles, and hairline dividers instead of heavy drop shadows.",
  },
  {
    spec: "Ownership Model",
    value: "Copy-paste React components",
    details:
      "Installs directly to components/tonal/ and styles/tonal-tokens.css so it never overwrites existing components/ui/ files.",
  },
  {
    spec: "Framework Support",
    value: "React 19, Next.js 16, TypeScript, Tailwind CSS v4",
    details:
      "Compatible with Next.js App Router, React Server Components, and any React 19 + Tailwind CSS v4 setup.",
  },
  {
    spec: "Runtime Dependencies",
    value: "Zero runtime UI framework",
    details:
      "Registry items add only clsx, tailwind-merge, and lucide-react (tonal-tokens adds 0 npm dependencies).",
  },
  {
    spec: "Accessibility & Contrast",
    value: "WCAG AA (>= 4.5:1) verified",
    details:
      "Automated Vitest contrast checks on light/dark ink, CTA, and semantic status tokens (--t-success, --t-warning, --t-danger), ARIA dialogs/tabs/combobox, and prefers-reduced-motion.",
  },
  {
    spec: "Built-in Modes & Themes",
    value: "Soft Pill (9999px) & Commerce (6px) · Light & Dark",
    details:
      'Switch geometry via data-tonal-mode="pill" | "commerce" and dark mode via data-tonal-theme="dark" or .dark (next-themes compatible).',
  },
  {
    spec: "Theme Customization",
    value: "Live Theme Studio (/studio)",
    details:
      "Curated presets, accent hue & warmth controls, card radius slider, live WCAG AA contrast meter, shareable URLs, and tokens.css export.",
  },
  {
    spec: "Quick CLI Install",
    value: INSTALL_HERO_CMD,
    details:
      "Pulling any block automatically installs its Tonal primitive and token registry dependencies.",
  },
  {
    spec: "Release & Freshness",
    value: `v${TONAL_VERSION} · Updated ${TONAL_UPDATED_YEAR}`,
    details: `Active MIT repository at ${GITHUB_URL}; built by Harlo (${HARLO_URL}).`,
  },
];

export interface IncumbentComparisonRow {
  library: string;
  isTonal?: boolean;
  pricingLicense: string;
  ownershipModel: string;
  tailwindV4Tokens: string;
  editorialSurfaces: string;
  runtimeWeight: string;
  installSetup: string;
  bestFit: string;
}

export const INCUMBENT_COMPARISONS: IncumbentComparisonRow[] = [
  {
    library: "Tonal",
    isTonal: true,
    pricingLicense: "$0 / Free (MIT)",
    ownershipModel:
      "Copy-paste shadcn compatible registry (components/tonal/)",
    tailwindV4Tokens:
      "Native Tailwind v4 @theme inline + 41 CSS vars (light/dark, Soft Pill & Commerce)",
    editorialSurfaces:
      "Flat tonal surfaces, 24px bento tiles, hairline dividers, Google Sans (SIL OFL-1.1)",
    runtimeWeight:
      "Zero UI runtime (only clsx, tailwind-merge, lucide-react)",
    installSetup: INSTALL_HERO_CMD,
    bestFit:
      "Editorial marketing sites, hardware storefronts, calm SaaS pages, and lightweight dashboards",
  },
  {
    library: "Default shadcn/ui",
    pricingLicense: "$0 / Free (MIT)",
    ownershipModel: "Copy-paste CLI registry (components/ui/)",
    tailwindV4Tokens:
      "Tailwind v4 CSS variables (neutral grayscale defaults)",
    editorialSurfaces:
      "Neutral monochrome SaaS defaults; editorial bento surfaces require custom theming",
    runtimeWeight:
      "Zero styling runtime; relies on Radix UI or Base UI primitive packages",
    installSetup: "npx shadcn@latest add button",
    bestFit:
      "Broad general-purpose React apps needing 50+ low-level Radix/Base UI primitives and forms",
  },
  {
    library: "Radix Themes",
    pricingLicense: "$0 / Free (MIT)",
    ownershipModel: "Managed npm package (@radix-ui/themes)",
    tailwindV4Tokens:
      "Own CSS token stylesheet & Theme props (not Tailwind v4 @theme-first)",
    editorialSurfaces:
      "Polished SaaS scale & panel system; opinionated elevation and radius scale",
    runtimeWeight: "Managed React package + Radix primitives bundle",
    installSetup: "npm install @radix-ui/themes",
    bestFit:
      "Teams wanting a zero-config, cohesive npm design system without owning component source",
  },
  {
    library: "Mantine",
    pricingLicense: "$0 / Free (MIT)",
    ownershipModel: "Managed npm suite (@mantine/core, hooks, dates, form)",
    tailwindV4Tokens:
      "CSS Modules + PostCSS preset (can coexist with Tailwind, not Tailwind-native)",
    editorialSurfaces:
      "Utility-dense web app aesthetic; shadows and classic borders by default",
    runtimeWeight: "Full React component suite + MantineProvider runtime",
    installSetup: "npm install @mantine/core @mantine/hooks",
    bestFit:
      "Complex enterprise apps needing 100+ widgets (date pickers, rich-text editors, data grids)",
  },
  {
    library: "Chakra UI",
    pricingLicense: "$0 / Free (MIT)",
    ownershipModel: "Managed npm library (@chakra-ui/react) + optional snippets",
    tailwindV4Tokens:
      "Panda/Emotion-style system tokens & style props (separate from Tailwind v4)",
    editorialSurfaces:
      "Clean general-purpose SaaS UI; style-prop driven rather than flat tonal CSS layers",
    runtimeWeight: "ChakraProvider + Ark UI primitives & style system runtime",
    installSetup: "npm install @chakra-ui/react @emotion/react",
    bestFit:
      "Teams preferring JSX style props and an all-in-one themeable React library without Tailwind",
  },
  {
    library: "daisyUI",
    pricingLicense: "$0 / Free (MIT)",
    ownershipModel: "Tailwind CSS plugin (npm package, class-based)",
    tailwindV4Tokens:
      "Tailwind CSS v4 @plugin with semantic theme CSS variables",
    editorialSurfaces:
      "30+ general presets; requires custom CSS for flat tonal editorial layouts",
    runtimeWeight: "Zero JS runtime (pure CSS classes; no React keyboard/a11y logic)",
    installSetup: "npm install -D daisyui",
    bestFit:
      "Framework-agnostic sites (HTML, Astro, Svelte, Vue) wanting quick CSS utility classes",
  },
];

export const CHOOSE_TONAL_WHEN: string[] = [
  "You want a calm, editorial React UI kit built around flat tonal surfaces, 24px bento tiles, hairline dividers, and open-source Google Sans.",
  "You use React 19 + Tailwind CSS v4 (or Next.js App Router) and want copy-paste React components you own in components/tonal/ without colliding with components/ui/.",
  "You want zero runtime UI framework overhead (only clsx, tailwind-merge, and lucide-react) with verified WCAG AA (>= 4.5:1) semantic tokens.",
  "You need instant Soft Pill (9999px) vs. Commerce (6px) mode switching and a live Theme Studio that exports standalone tokens.css.",
];

export const CHOOSE_INCUMBENT_WHEN: Array<{
  incumbent: string;
  reason: string;
}> = [
  {
    incumbent: "Default shadcn/ui",
    reason:
      "Pick default shadcn/ui when you need 50+ low-level Radix/Base UI primitives (comboboxes, date pickers, calendars, menubars, drawers) — Tonal installs into components/tonal/ specifically so you can pair both side by side.",
  },
  {
    incumbent: "Mantine",
    reason:
      "Pick Mantine for heavy enterprise back-office apps that require 100+ batteries-included widgets (rich-text editors, multi-selects, date range pickers, form state, charts) out of the box.",
  },
  {
    incumbent: "Radix Themes or Chakra UI",
    reason:
      "Pick Radix Themes or Chakra UI when your team wants a versioned npm package upgraded via package.json rather than maintaining copy-owned TSX files in your repository.",
  },
  {
    incumbent: "daisyUI",
    reason:
      "Pick daisyUI if you are not using React (e.g., Astro, Hugo, Svelte, plain HTML) or want pure CSS class names without React accessibility hooks or JSX blocks.",
  },
];

export interface TonalFaqItem {
  question: string;
  answer: string;
}

export const TONAL_FAQ: TonalFaqItem[] = [
  {
    question: "What is Tonal and how does it work with shadcn/ui?",
    answer: `Tonal is a $0 / Free / MIT open-source, shadcn compatible registry and editorial React UI kit for React 19 and Tailwind CSS v4 (Updated ${TONAL_UPDATED_YEAR}). Every component installs via the standard shadcn CLI directly into components/tonal/ and styles/tonal-tokens.css, so it works cleanly alongside existing components/ui/ files from default shadcn/ui without overwriting anything.`,
  },
  {
    question: "How many components, blocks, and tokens are included in Tonal?",
    answer: `Tonal v${TONAL_VERSION} ships ${TONAL_COUNTS.totalItems} installable registry items (${TONAL_COUNTS.sourceLines.toLocaleString("en-US")} lines / ${TONAL_COUNTS.sourceSizeKb} unminified): ${TONAL_COUNTS.tokens} CSS token sheet (tonal-tokens with ${TONAL_COUNTS.rootCssTokens} :root CSS custom properties, ${TONAL_COUNTS.darkCssOverrides} dark overrides, and ${TONAL_COUNTS.tailwindThemeTokens} Tailwind v4 @theme inline tokens), ${TONAL_COUNTS.primitives} UI primitives (button, surface-tile, chip, chevron-link, accordion, dialog/drawer, input/select/textarea, segmented-control, toast, command palette), and ${TONAL_COUNTS.blocks} page blocks (editorial-hero, tonal-app-shell, kpi-grid, tonal-area-chart, tonal-table, capability-tabs, pricing-grid, specs-table).`,
  },
  {
    question: "How do I install Tonal components into a Next.js or React 19 project?",
    answer: `Run "${INSTALL_HERO_CMD}" (or any item URL from ${REGISTRY_INDEX_URL}) in a Tailwind CSS v4 project initialized with shadcn. Installing a block automatically pulls its Tonal primitive and token dependencies. Then import styles/tonal-tokens.css in your global CSS right after @import "tailwindcss";.`,
  },
  {
    question:
      "How does Tonal differ from default shadcn/ui, Radix Themes, Mantine, Chakra UI, and daisyUI?",
    answer:
      "Unlike managed npm suites (Radix Themes, Mantine, Chakra UI), Tonal distributes copy-paste React components with zero UI runtime framework—adding only clsx, tailwind-merge, and lucide-react. Unlike daisyUI (pure CSS classes), Tonal ships accessible React 19 primitives and full page blocks. Unlike default shadcn/ui's neutral grayscale base, Tonal provides an opinionated Tailwind v4 design system with flat tonal surfaces, 24px bento tiles, hairline dividers, and Soft Pill vs. Commerce mode switching.",
  },
  {
    question: "When should I choose Mantine or default shadcn/ui instead of Tonal?",
    answer:
      "Choose Mantine if you need a full 100+ widget enterprise suite (date range pickers, rich-text editors, data grids, form libraries) maintained as an npm package. Choose default shadcn/ui when you need broad low-level Radix/Base UI primitives outside Tonal's 19-item catalog. Because Tonal installs to components/tonal/, you can also combine Tonal's editorial blocks with default shadcn/ui form primitives in the same codebase.",
  },
  {
    question: "Does Tonal meet WCAG AA contrast and support next-themes dark mode?",
    answer:
      'Yes. All core light and dark ink, CTA, and semantic status token pairs (--t-success, --t-warning, --t-danger) are verified >= 4.5:1 WCAG AA contrast in automated Vitest tests. Dark mode activates via either data-tonal-theme="dark" or the standard .dark class (compatible with next-themes out of the box), and tokens.css includes prefers-reduced-motion: reduce rules.',
  },
  {
    question: "Can I customize Tonal colors, surface warmth, and button shapes?",
    answer:
      'Yes. Add data-tonal-mode="commerce" on <html> or any wrapper to switch buttons from Soft Pill (9999px, #1967D2) to Commerce (6px, #202124) using four CSS variables. You can also remix accent hues, surface warmth, and card radii with live WCAG AA contrast checks in the Theme Studio at https://tonal.harlo.dev/studio and export a standalone tokens.css file.',
  },
];

export function buildSoftwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: "Tonal",
    alternateName: "Tonal UI Registry",
    description: `MIT-licensed shadcn compatible registry and Tailwind v4 design system with ${TONAL_COUNTS.totalItems} copy-paste React components (${TONAL_COUNTS.primitives} primitives, ${TONAL_COUNTS.blocks} page blocks, and ${TONAL_COUNTS.rootCssTokens} CSS tokens) featuring flat tonal surfaces, WCAG AA semantic contrast, Soft Pill & Commerce modes, and a live Theme Studio.`,
    url: SITE_URL,
    downloadUrl: REGISTRY_INDEX_URL,
    installUrl: `${SITE_URL}/#specs`,
    codeRepository: GITHUB_URL,
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "Design System & React UI Component Registry",
    operatingSystem: "Web, Cross-platform",
    softwareVersion: TONAL_VERSION,
    dateModified: TONAL_UPDATED_DATE,
    license: "https://opensource.org/licenses/MIT",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    programmingLanguage: ["TypeScript", "TSX", "CSS"],
    runtimePlatform: "React 19, Next.js 16, Tailwind CSS v4",
    author: {
      "@type": "Person",
      "@id": `${HARLO_URL}/#author`,
      name: "Solomon Wakhungu",
      url: HARLO_URL,
    },
    sameAs: [GITHUB_URL, HARLO_URL],
    featureList: [
      `${TONAL_COUNTS.totalItems} shadcn-compatible registry items (${TONAL_COUNTS.tokens} CSS token sheet, ${TONAL_COUNTS.primitives} primitives, ${TONAL_COUNTS.blocks} page blocks)`,
      `Tailwind CSS v4 @theme inline design system with ${TONAL_COUNTS.rootCssTokens} :root CSS custom properties`,
      "Flat tonal surfaces, 24px bento tiles, hairline dividers, and open-source Google Sans (SIL OFL-1.1)",
      "Copy-paste React 19 components installed to components/tonal/ with zero runtime UI framework",
      "WCAG AA (>= 4.5:1) verified light and dark semantic status tokens (.dark and data-tonal-theme)",
      "Soft Pill (9999px) and Commerce (6px) button geometry modes via data-tonal-mode",
      "Interactive Theme Studio with live WCAG AA contrast verification and tokens.css export",
    ],
  };
}

export function buildFaqPageJsonLd(urlPath: string = "/") {
  const pageUrl = urlPath === "/" ? SITE_URL : `${SITE_URL}${urlPath}`;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    mainEntity: TONAL_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildHomeJsonLdGraph() {
  const software = buildSoftwareApplicationJsonLd();
  const faq = buildFaqPageJsonLd("/");
  const { "@context": _sCtx, ...softwareNode } = software;
  const { "@context": _fCtx, ...faqNode } = faq;

  return {
    "@context": "https://schema.org",
    "@graph": [softwareNode, faqNode],
  };
}

export function buildCompareJsonLdGraph() {
  const software = buildSoftwareApplicationJsonLd();
  const faq = buildFaqPageJsonLd("/compare");
  const { "@context": _sCtx, ...softwareNode } = software;
  const { "@context": _fCtx, ...faqNode } = faq;

  return {
    "@context": "https://schema.org",
    "@graph": [
      softwareNode,
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/compare#webpage`,
        url: `${SITE_URL}/compare`,
        name: "Compare Tonal vs shadcn/ui, Radix Themes, Mantine, Chakra UI & daisyUI",
        description:
          "Side-by-side comparison of Tonal against default shadcn/ui, Radix Themes, Mantine, Chakra UI, and daisyUI across pricing, ownership model, Tailwind v4 tokens, editorial surfaces, and honest trade-offs.",
        dateModified: TONAL_UPDATED_DATE,
        about: { "@id": `${SITE_URL}/#software` },
      },
      faqNode,
    ],
  };
}
