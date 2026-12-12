import fs from "node:fs";
import path from "node:path";
import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import {
  buildCompareJsonLdGraph,
  buildHomeJsonLdGraph,
  GITHUB_URL,
  HARLO_URL,
  INSTALL_HERO_CMD,
  SITE_URL,
  TONAL_COUNTS,
  TONAL_FAQ,
} from "@/lib/reference-data";
import { REGISTRY_CATALOG } from "@/lib/registry-catalog";
import {
  TonalComparisonSection,
  TonalFaqSection,
  TonalSpecTableSection,
} from "@/components/reference-sections";

const ROOT = process.cwd();

describe("Structured metadata and comparison tables", () => {
  it("keeps TONAL_COUNTS in exact parity with registry.json and tokens.css", () => {
    const registry = JSON.parse(
      fs.readFileSync(path.join(ROOT, "registry.json"), "utf8")
    ) as { items: Array<{ type: string; files: Array<{ path: string }> }> };

    const tokens = registry.items.filter((i) => i.type === "registry:item").length;
    const primitives = registry.items.filter((i) => i.type === "registry:ui").length;
    const blocks = registry.items.filter((i) => i.type === "registry:block").length;

    expect(TONAL_COUNTS.totalItems).toBe(registry.items.length);
    expect(TONAL_COUNTS.tokens).toBe(tokens);
    expect(TONAL_COUNTS.primitives).toBe(primitives);
    expect(TONAL_COUNTS.blocks).toBe(blocks);

    const tokensCss = fs.readFileSync(
      path.join(ROOT, "registry/tonal/tokens.css"),
      "utf8"
    );
    const rootBlock =
      tokensCss.match(/:root,\s*\[data-tonal-theme="light"\]\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
    const darkBlock =
      tokensCss.match(/\[data-tonal-theme="dark"\],\s*\.dark\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
    const themeBlock =
      tokensCss.match(/@theme inline\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";

    expect((rootBlock.match(/--t-[a-z0-9-]+\s*:/g) ?? []).length).toBe(
      TONAL_COUNTS.rootCssTokens
    );
    expect((darkBlock.match(/--t-[a-z0-9-]+\s*:/g) ?? []).length).toBe(
      TONAL_COUNTS.darkCssOverrides
    );
    expect((themeBlock.match(/--[a-z0-9-]+\s*:/g) ?? []).length).toBe(
      TONAL_COUNTS.tailwindThemeTokens
    );
  });

  it("allows search crawlers and advertises sitemap in robots.ts", () => {
    const config = robots();
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules];

    for (const bot of ["OAI-SearchBot", "PerplexityBot", "ClaudeBot", "Googlebot", "*"]) {
      const rule = rules.find((r) => r.userAgent === bot);
      expect(rule, `Missing robots rule for ${bot}`).toBeDefined();
      expect(rule?.allow).toBe("/");
    }

    expect(config.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });

  it("includes home, /compare, /studio, all 4 demos, and all 19 component routes in sitemap.ts", () => {
    const entries = sitemap();
    const urls = new Set(entries.map((e) => e.url));

    for (const route of [
      "/",
      "/compare",
      "/studio",
      "/demos/hardware",
      "/demos/ai",
      "/demos/workspace",
      "/demos/dashboard",
    ]) {
      expect(urls.has(`${SITE_URL}${route}`), `Missing ${route} in sitemap`).toBe(
        true
      );
    }

    for (const item of REGISTRY_CATALOG) {
      expect(
        urls.has(`${SITE_URL}/components/${item.slug}`),
        `Missing /components/${item.slug} in sitemap`
      ).toBe(true);
    }
  });

  it("emits valid SoftwareApplication and FAQPage JSON-LD with GitHub and harlo.dev sameAs links", () => {
    const homeGraph = buildHomeJsonLdGraph();
    expect(homeGraph["@context"]).toBe("https://schema.org");

    const software = homeGraph["@graph"].find(
      (n) => n["@type"] === "SoftwareApplication"
    ) as Record<string, unknown> | undefined;
    const faq = homeGraph["@graph"].find(
      (n) => n["@type"] === "FAQPage"
    ) as { mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }> } | undefined;

    expect(software).toBeDefined();
    expect(software?.sameAs).toEqual([GITHUB_URL, HARLO_URL]);
    expect(software?.codeRepository).toBe(GITHUB_URL);
    expect(software?.isAccessibleForFree).toBe(true);
    expect(software?.offers).toEqual({
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    });

    expect(faq).toBeDefined();
    expect(faq?.mainEntity.length).toBe(TONAL_FAQ.length);
    expect(faq?.mainEntity.map((q) => q.name)).toEqual(
      TONAL_FAQ.map((q) => q.question)
    );

    const compareGraph = buildCompareJsonLdGraph();
    expect(
      compareGraph["@graph"].some((n) => n["@type"] === "WebPage")
    ).toBe(true);
  });

  it("renders semantic HTML spec/comparison tables and visible FAQ", () => {
    render(
      <>
        <TonalSpecTableSection />
        <TonalComparisonSection />
        <TonalFaqSection />
      </>
    );

    const tables = screen.getAllByRole("table");
    expect(tables.length).toBe(2);

    const specTableText = tables[0].textContent ?? "";
    for (const phrase of [
      "$0 / Free / MIT Open Source",
      "shadcn compatible registry",
      "Tailwind v4 design system",
      "flat tonal surfaces",
      "Copy-paste React components",
      "WCAG AA",
      "Updated 2026",
      INSTALL_HERO_CMD,
    ]) {
      expect(specTableText).toContain(phrase);
    }

    const compareTableText = tables[1].textContent ?? "";
    for (const incumbent of [
      "Tonal",
      "Default shadcn/ui",
      "Radix Themes",
      "Mantine",
      "Chakra UI",
      "daisyUI",
    ]) {
      expect(compareTableText).toContain(incumbent);
    }

    const faqSection = document.getElementById("faq");
    expect(faqSection).not.toBeNull();
    for (const item of TONAL_FAQ) {
      expect(within(faqSection!).getByText(item.question)).toBeInTheDocument();
      expect(within(faqSection!).getByText(item.answer)).toBeInTheDocument();
    }
  });
});
