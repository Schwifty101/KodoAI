// -----------------------------------------------------------------------------
// SOLUTIONS: shared shape
// A "solution" is a vertical KodoAI has already built end to end and sells as a
// system: /legal-intake, /med-spa. Every one renders through the same
// components (solutions/SolutionView.tsx, FlowDiagram.tsx, TestimonialStrip.tsx)
// and appears as one column in the homepage SolutionsTeaser, so the shape below
// is the contract between the data files and those components.
//
// Copy for these lives here rather than in content.ts for the same reason
// projects.ts / caseStudies.ts do: large, self-contained blocks, not sitewide
// chrome copy.
//
// A solution may also carry an optional `faq` block, rendered by the shared
// sections/FAQ.tsx between the testimonials strip and the CTA.
// -----------------------------------------------------------------------------

import type { CSHeading } from "@/lib/caseStudies";
import type { QA } from "@/lib/content";

export type SolutionCapability = { num: string; title: string; description: string };
export type SolutionRow = { stage: string; whatHappens: string; controlPoint: string };
export type SolutionIndustry = { title: string; description: string };
export type FlowNode = { title: string; detail: string };
export type FlowStage = { num: string; title: string; caption: string; nodes: FlowNode[] };
export type SolutionPlan = {
  name: string;
  price: string;
  amount: number; // US dollars a month, for structured data
  startingPrice?: boolean; // true when `price` reads "From ..."
  audience: string;
  description: string;
};
export type SolutionTestimonial = { quote: string; name: string; role: string; location: string };

/**
 * The agent perimeter drawn by FlowDiagram.tsx: inbound demand → agent stages →
 * one unified record → across the boundary into the client's own core system.
 */
export type SolutionFlow = {
  eyebrow: string;
  heading: CSHeading;
  intro: string;
  caption: string; // visually hidden <figcaption>
  source: { label: string; items: string[] };
  stages: FlowStage[];
  loop: { label: string; detail: string };
  record: { eyebrow: string; title: string; detail: string };
  core: { eyebrow: string; steps: string[]; detail: string };
};

export type Solution = {
  slug: string; // route: /<slug>
  updated?: string; // YYYY-MM-DD, sitemap lastModified
  navLabel: string; // header link on the *other* solution's page
  meta: { title: string; description: string };

  // One column of the homepage SolutionsTeaser. Deliberately short: the column
  // is a pointer to the page, not a summary of it.
  teaser: {
    eyebrow: string;
    title: string;
    body: string;
    capabilities: string[];
    cta: string;
  };

  hero: {
    eyebrow: string;
    title: string;
    titleSub: string;
    ambient: string; // giant ghost background word
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    secondaryHref?: string; // default "#orchestration-layer"
  };

  /** Optional short scenes the reader should recognise, straight after the hero. */
  scenes?: {
    eyebrow: string;
    heading: CSHeading;
    items: SolutionIndustry[];
  };

  capabilitiesEyebrow: string;
  capabilitiesHeading: CSHeading;
  capabilities: SolutionCapability[];

  orchestration: {
    eyebrow: string;
    heading: CSHeading;
    columns: { stage: string; whatHappens: string; controlPoint: string };
    rows: SolutionRow[];
  };

  /** Optional client result, rendered after the orchestration table. */
  proof?: {
    eyebrow: string;
    heading: CSHeading;
    body: string;
    cta: { label: string; href: string };
  };

  /** Optional prices and terms (#retainers). */
  pricing?: {
    eyebrow: string;
    heading: CSHeading;
    intro: string;
    plans: SolutionPlan[];
    terms: SolutionIndustry[];
    note: string;
  };

  flow?: SolutionFlow;

  fit: {
    eyebrow: string;
    intro: string;
    industries: SolutionIndustry[];
    notRightFit: string;
  };

  testimonials?: {
    eyebrow: string;
    heading: CSHeading;
    /** false = render as plain scenario text with no quotation marks. Default true. */
    quoted?: boolean;
    /** aria-label for the strip. Default "Client testimonials". */
    label?: string;
    items: SolutionTestimonial[];
  };

  /** Optional Q&A section, rendered by sections/FAQ.tsx between the strip and the CTA. */
  faq?: {
    eyebrow: string;
    intro: string;
    headingTop: string;
    headingBottom: string;
    items: QA[];
  };

  cta: {
    heading: CSHeading;
    body: string;
    label: string;
  };
};
