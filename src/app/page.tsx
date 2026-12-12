import { getRegistrySourcesWithHighlight } from "@/lib/registry-source";
import { ShowcaseClient } from "@/components/showcase-client";
import {
  JsonLdScript,
  TonalComparisonSection,
  TonalFaqSection,
  TonalSpecTableSection,
} from "@/components/reference-sections";
import { buildHomeJsonLdGraph } from "@/lib/reference-data";

export default async function HomePage() {
  const sources = await getRegistrySourcesWithHighlight();
  const jsonLd = buildHomeJsonLdGraph();

  return (
    <>
      <JsonLdScript data={jsonLd} />
      <ShowcaseClient sources={sources} />
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 flex flex-col gap-16">
        <TonalSpecTableSection />
        <TonalComparisonSection showCompareLink />
        <TonalFaqSection />
      </div>
    </>
  );
}
