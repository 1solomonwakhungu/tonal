import Link from "next/link";
import { SurfaceTile } from "@registry/tonal/surface-tile";
import {
  CHOOSE_INCUMBENT_WHEN,
  CHOOSE_TONAL_WHEN,
  GITHUB_URL,
  HARLO_URL,
  INCUMBENT_COMPARISONS,
  INSTALL_HERO_CMD,
  INSTALL_TOKENS_CMD,
  REGISTRY_INDEX_URL,
  TONAL_COUNTS,
  TONAL_FAQ,
  TONAL_SPEC_ROWS,
  TONAL_UPDATED_YEAR,
  TONAL_VERSION,
} from "@/lib/reference-data";

export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function TonalSpecTableSection() {
  return (
    <section id="specs" className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-[13px] font-medium text-[var(--t-ink-muted)] mb-1">
            Technical Specifications · v{TONAL_VERSION} · Updated{" "}
            {TONAL_UPDATED_YEAR}
          </p>
          <h2 className="t-headline text-[28px] sm:text-[34px] mb-2">
            Tonal at a glance
          </h2>
          <p className="t-body text-[15px]">
            Tonal is a <strong>$0 / Free / MIT Open Source</strong>{" "}
            <strong>shadcn compatible registry</strong> and{" "}
            <strong>Tailwind v4 design system</strong> built as an{" "}
            <strong>editorial React UI kit</strong>. It ships{" "}
            {TONAL_COUNTS.totalItems} <strong>copy-paste React components</strong>{" "}
            and CSS tokens built on <strong>flat tonal surfaces</strong> for
            React 19 and Next.js with zero UI runtime framework overhead.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-[13px] shrink-0">
          <a
            href={REGISTRY_INDEX_URL}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[var(--t-blue)] hover:underline underline-offset-4"
          >
            /r/registry.json
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[var(--t-ink-secondary)] hover:text-[var(--t-ink)] hover:underline underline-offset-4"
          >
            GitHub Source ›
          </a>
        </div>
      </div>

      <div className="rounded-[20px] border border-[var(--t-border-subtle)] bg-[var(--t-bg)] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <caption className="sr-only">
            Tonal v{TONAL_VERSION} technical specifications and verified registry
            metrics (Updated {TONAL_UPDATED_YEAR})
          </caption>
          <thead>
            <tr className="bg-[var(--t-surface)] text-[12px] font-medium text-[var(--t-ink-muted)] border-b border-[var(--t-border-subtle)]">
              <th scope="col" className="py-3.5 px-4 sm:px-5 w-[22%]">
                Specification
              </th>
              <th scope="col" className="py-3.5 px-4 sm:px-5 w-[32%]">
                Verified Value
              </th>
              <th scope="col" className="py-3.5 px-4 sm:px-5">
                Details
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--t-border-subtle)] text-[13.5px]">
            {TONAL_SPEC_ROWS.map((row) => (
              <tr key={row.spec}>
                <th
                  scope="row"
                  className="py-3.5 px-4 sm:px-5 font-medium text-[var(--t-ink)] align-top"
                >
                  {row.spec}
                </th>
                <td className="py-3.5 px-4 sm:px-5 font-medium text-[var(--t-ink)] align-top">
                  {row.spec === "Quick CLI Install" ? (
                    <code className="font-mono text-[12px] text-[var(--t-blue)] break-all">
                      {row.value}
                    </code>
                  ) : (
                    row.value
                  )}
                </td>
                <td className="py-3.5 px-4 sm:px-5 text-[var(--t-ink-secondary)] align-top">
                  {row.details}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function TonalComparisonSection({
  showCompareLink = true,
}: {
  showCompareLink?: boolean;
}) {
  return (
    <section id="compare" className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-[13px] font-medium text-[var(--t-ink-muted)] mb-1">
            Honest Architecture Comparison · Updated {TONAL_UPDATED_YEAR}
          </p>
          <h2 className="t-headline text-[28px] sm:text-[34px] mb-2">
            Tonal vs. shadcn/ui, Radix Themes, Mantine, Chakra UI &amp; daisyUI
          </h2>
          <p className="t-body text-[15px]">
            Tonal is deliberately scoped to {TONAL_COUNTS.totalItems} editorial
            primitives, blocks, and tokens—not a 100-widget enterprise suite.
            Compare pricing, copy-paste ownership vs. managed npm packages,
            Tailwind CSS v4 tokens, and honest trade-offs below.
          </p>
        </div>
        {showCompareLink && (
          <Link
            href="/compare"
            className="text-[13.5px] font-medium text-[var(--t-blue)] hover:underline underline-offset-4 shrink-0"
          >
            Full comparison page ›
          </Link>
        )}
      </div>

      <div className="rounded-[20px] border border-[var(--t-border-subtle)] bg-[var(--t-bg)] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[920px]">
          <caption className="sr-only">
            Comparison of Tonal against default shadcn/ui, Radix Themes,
            Mantine, Chakra UI, and daisyUI
          </caption>
          <thead>
            <tr className="bg-[var(--t-surface)] text-[12px] font-medium text-[var(--t-ink-muted)] border-b border-[var(--t-border-subtle)]">
              <th scope="col" className="py-3.5 px-4">
                UI Library / Registry
              </th>
              <th scope="col" className="py-3.5 px-4">
                Pricing &amp; License
              </th>
              <th scope="col" className="py-3.5 px-4">
                Ownership Model
              </th>
              <th scope="col" className="py-3.5 px-4">
                Tailwind v4 Native Tokens
              </th>
              <th scope="col" className="py-3.5 px-4">
                Editorial Surfaces &amp; Typography
              </th>
              <th scope="col" className="py-3.5 px-4">
                Runtime Weight
              </th>
              <th scope="col" className="py-3.5 px-4">
                Install / Setup
              </th>
              <th scope="col" className="py-3.5 px-4">
                Best Fit
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--t-border-subtle)] text-[13px]">
            {INCUMBENT_COMPARISONS.map((row) => (
              <tr
                key={row.library}
                className={
                  row.isTonal ? "bg-[var(--t-surface-cool)]/60" : undefined
                }
              >
                <th
                  scope="row"
                  className="py-4 px-4 font-semibold text-[var(--t-ink)] align-top whitespace-nowrap"
                >
                  {row.library}
                </th>
                <td className="py-4 px-4 text-[var(--t-ink-secondary)] align-top whitespace-nowrap">
                  {row.pricingLicense}
                </td>
                <td className="py-4 px-4 text-[var(--t-ink-secondary)] align-top">
                  {row.ownershipModel}
                </td>
                <td className="py-4 px-4 text-[var(--t-ink-secondary)] align-top">
                  {row.tailwindV4Tokens}
                </td>
                <td className="py-4 px-4 text-[var(--t-ink-secondary)] align-top">
                  {row.editorialSurfaces}
                </td>
                <td className="py-4 px-4 text-[var(--t-ink-secondary)] align-top">
                  {row.runtimeWeight}
                </td>
                <td className="py-4 px-4 align-top">
                  <code className="font-mono text-[11.5px] text-[var(--t-ink)] bg-[var(--t-surface)] px-2 py-1 rounded border border-[var(--t-border-subtle)] inline-block break-all">
                    {row.installSetup}
                  </code>
                </td>
                <td className="py-4 px-4 text-[var(--t-ink-secondary)] align-top">
                  {row.bestFit}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Honest Trade-offs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <SurfaceTile tone="cool" padding="md" className="flex flex-col gap-3">
          <p className="text-[12px] font-medium uppercase tracking-wider text-[var(--t-blue-hover)]">
            When to choose Tonal
          </p>
          <h3 className="t-headline text-[21px]">
            Editorial calm &amp; copy-owned source
          </h3>
          <ul className="flex flex-col gap-2.5 text-[14px] text-[var(--t-ink-secondary)] list-disc pl-5">
            {CHOOSE_TONAL_WHEN.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </SurfaceTile>

        <SurfaceTile tone="warm" padding="md" className="flex flex-col gap-3">
          <p className="text-[12px] font-medium uppercase tracking-wider text-[var(--t-ink-muted)]">
            Honest Trade-Offs
          </p>
          <h3 className="t-headline text-[21px]">
            When to pick an incumbent instead
          </h3>
          <ul className="flex flex-col gap-2.5 text-[14px] text-[var(--t-ink-secondary)] list-disc pl-5">
            {CHOOSE_INCUMBENT_WHEN.map((item) => (
              <li key={item.incumbent}>
                <strong className="text-[var(--t-ink)]">
                  {item.incumbent}:
                </strong>{" "}
                {item.reason}
              </li>
            ))}
          </ul>
        </SurfaceTile>
      </div>

      {/* Copy-paste install reference */}
      <SurfaceTile
        tone="neutral"
        padding="sm"
        bordered
        className="flex flex-col gap-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[15px] font-medium text-[var(--t-ink)]">
            Copy-paste shadcn CLI install commands
          </h3>
          <span className="text-[12px] text-[var(--t-ink-muted)]">
            Installs under{" "}
            <code className="font-mono text-[var(--t-ink)]">
              components/tonal/
            </code>{" "}
            and{" "}
            <code className="font-mono text-[var(--t-ink)]">
              styles/tonal-tokens.css
            </code>
          </span>
        </div>
        <pre className="rounded-[14px] border border-[var(--t-border-subtle)] bg-[var(--t-bg)] p-4 overflow-x-auto text-[12.5px] font-mono text-[var(--t-ink)] leading-relaxed">
          <code>{`# Install any block (pulls its Tonal primitive & token dependencies automatically)
${INSTALL_HERO_CMD}

# Or install only the 41-variable Tailwind v4 design tokens
${INSTALL_TOKENS_CMD}`}</code>
        </pre>
      </SurfaceTile>
    </section>
  );
}

export function TonalFaqSection() {
  return (
    <section id="faq" className="flex flex-col gap-6">
      <div className="max-w-3xl">
        <p className="text-[13px] font-medium text-[var(--t-ink-muted)] mb-1">
          Frequently Asked Questions
        </p>
        <h2 className="t-headline text-[28px] sm:text-[34px] mb-2">
          Questions about Tonal, shadcn compatibility &amp; Tailwind CSS v4
        </h2>
        <p className="t-body text-[15px]">
          Direct answers on licensing, component counts, WCAG AA contrast,
          dark-mode integration, and pairing Tonal with default shadcn/ui or
          other libraries. Built by{" "}
          <a
            href={HARLO_URL}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--t-blue)] hover:underline underline-offset-4"
          >
            Harlo
          </a>
          .
        </p>
      </div>

      <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TONAL_FAQ.map((item) => (
          <div
            key={item.question}
            className="rounded-[20px] border border-[var(--t-border-subtle)] bg-[var(--t-bg)] p-6 flex flex-col gap-2.5"
          >
            <dt className="text-[16px] font-medium text-[var(--t-ink)] leading-snug">
              {item.question}
            </dt>
            <dd className="t-body text-[14px] m-0">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
