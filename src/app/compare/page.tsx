import Link from "next/link";
import { ArrowLeft, Palette } from "lucide-react";
import { TonalChip } from "@registry/tonal/chip";
import {
  JsonLdScript,
  TonalComparisonSection,
  TonalFaqSection,
  TonalSpecTableSection,
} from "@/components/reference-sections";
import {
  buildCompareJsonLdGraph,
  GITHUB_URL,
  TONAL_COUNTS,
  TONAL_UPDATED_YEAR,
  TONAL_VERSION,
} from "@/lib/reference-data";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Compare Tonal vs shadcn/ui, Radix Themes, Mantine, Chakra UI & daisyUI",
  ogTitle:
    "Compare Tonal vs shadcn/ui, Radix Themes, Mantine, Chakra UI & daisyUI — Tonal",
  description: `Side-by-side 2026 comparison of Tonal ($0 MIT shadcn compatible registry with ${TONAL_COUNTS.totalItems} Tailwind v4 flat tonal components) vs default shadcn/ui, Radix Themes, Mantine, Chakra UI, and daisyUI.`,
  path: "/compare",
});

export default function ComparePage() {
  const jsonLd = buildCompareJsonLdGraph();

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 sm:pt-14 flex flex-col gap-16">
      <JsonLdScript data={jsonLd} />

      <section className="flex flex-col gap-5 max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--t-ink-muted)] hover:text-[var(--t-ink)] self-start"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Tonal Registry
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <TonalChip tone="blue">
            Comparison · v{TONAL_VERSION} · Updated {TONAL_UPDATED_YEAR}
          </TonalChip>
          <TonalChip tone="mint">$0 / Free / MIT Open Source</TonalChip>
        </div>

        <h1 className="t-display text-[36px] sm:text-[52px]">
          How Tonal compares to React UI libraries and shadcn/ui.
        </h1>
        <p className="t-body text-[16.5px]">
          An honest breakdown of Tonal—a{" "}
          <strong>shadcn compatible registry</strong> and{" "}
          <strong>Tailwind v4 design system</strong> of{" "}
          {TONAL_COUNTS.totalItems} <strong>copy-paste React components</strong>{" "}
          with <strong>flat tonal surfaces</strong>—versus default shadcn/ui,
          Radix Themes, Mantine, Chakra UI, and daisyUI.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/#primitives"
            className="inline-flex items-center justify-center gap-2 font-medium leading-none tracking-[-0.01em] px-6 py-3 text-[14.5px] rounded-[var(--t-radius-btn)] bg-[var(--t-cta-bg)] text-[var(--t-cta-fg,#ffffff)] hover:bg-[var(--t-cta-hover)] transition-all duration-200 [transition-timing-function:var(--t-ease)]"
          >
            Browse all {TONAL_COUNTS.totalItems} items
          </Link>
          <Link
            href="/studio"
            className="inline-flex items-center justify-center gap-2 font-medium leading-none tracking-[-0.01em] px-6 py-3 text-[14.5px] rounded-[var(--t-radius-btn)] bg-[var(--t-blue-tint)] text-[var(--t-blue-hover)] hover:bg-[var(--t-blue-tint-hover,#d2e3fc)] transition-all duration-200 [transition-timing-function:var(--t-ease)]"
          >
            <Palette className="h-4 w-4" />
            Open Theme Studio
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 font-medium leading-none tracking-[-0.01em] px-6 py-3 text-[14.5px] rounded-[var(--t-radius-btn)] bg-transparent text-[var(--t-ink)] border border-[var(--t-ink-muted)] hover:bg-[var(--t-hover-overlay,rgba(32,33,36,0.04))] transition-all duration-200 [transition-timing-function:var(--t-ease)]"
          >
            View on GitHub
          </a>
        </div>
      </section>

      <TonalComparisonSection showCompareLink={false} />
      <TonalSpecTableSection />
      <TonalFaqSection />
    </div>
  );
}
