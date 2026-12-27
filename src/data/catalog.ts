import { CHECKED_LABEL } from "../config/site";

export const toolIds = [
  "datafast",
  "plausible",
  "fathom",
  "posthog",
  "ga4",
  "mixpanel",
  "amplitude",
  "simpleanalytics",
  "umami",
  "databull",
  "minilytics",
] as const;
export type ToolId = (typeof toolIds)[number];

export interface ToolFact {
  id: ToolId;
  name: string;
  priceLabel: string;
  bestFor: string;
  attribution: string;
  attributionTone?: "yes" | "partial";
  cookies: string;
  href: string;
  /** Official marketing homepage. Affiliate tools are linked through AffiliateLink instead. */
  site?: string;
  affiliate?: boolean;
}

export const tools: Record<ToolId, ToolFact> = {
  datafast: {
    id: "datafast",
    name: "DataFast",
    priceLabel: "Starter from $9/mo",
    bestFor: "Which channel and page bring paying customers",
    attribution: "Built for this",
    attributionTone: "yes",
    cookies: "Cookie or cookieless",
    href: "/reviews/datafast/",
    affiliate: true,
  },
  plausible: {
    id: "plausible",
    name: "Plausible",
    priceLabel: "Starter from $9/mo",
    bestFor: "Lightweight, cookieless traffic stats",
    attribution: "Revenue on Business",
    attributionTone: "partial",
    cookies: "Cookieless",
    href: "/alternatives/plausible/",
    site: "https://plausible.io/",
  },
  fathom: {
    id: "fathom",
    name: "Fathom",
    priceLabel: "from $15/mo",
    bestFor: "Simple privacy analytics, many sites",
    attribution: "Events and revenue included",
    attributionTone: "partial",
    cookies: "Cookieless",
    href: "/alternatives/fathom-analytics/",
    site: "https://usefathom.com/",
  },
  posthog: {
    id: "posthog",
    name: "PostHog",
    priceLabel: "Free for 1M events",
    bestFor: "Product analytics, replay, and flags",
    attribution: "Via events you instrument",
    attributionTone: "partial",
    cookies: "Configurable",
    href: "/pricing/posthog/",
    site: "https://posthog.com/",
  },
  ga4: {
    id: "ga4",
    name: "GA4",
    priceLabel: "Free",
    bestFor: "Teams already in Google Ads",
    attribution: "Ads and explorations",
    attributionTone: "partial",
    cookies: "Cookies",
    href: "/alternatives/google-analytics/",
    site: "https://marketingplatform.google.com/about/analytics/",
  },
  mixpanel: {
    id: "mixpanel",
    name: "Mixpanel",
    priceLabel: "Free for 1M events",
    bestFor: "Event analytics for product teams",
    attribution: "Multi-touch on Growth+",
    attributionTone: "partial",
    cookies: "Depends on setup",
    href: "/pricing/mixpanel/",
    site: "https://mixpanel.com/",
  },
  amplitude: {
    id: "amplitude",
    name: "Amplitude",
    priceLabel: "Free for 2M events",
    bestFor: "Product analytics with a large free tier",
    attribution: "Via events you instrument",
    attributionTone: "partial",
    cookies: "Depends on setup",
    href: "/pricing/amplitude/",
    site: "https://amplitude.com/",
  },
  simpleanalytics: {
    id: "simpleanalytics",
    name: "Simple Analytics",
    priceLabel: "Free plan; paid from $20/mo",
    bestFor: "A clean EU-hosted traffic dashboard",
    attribution: "Conversion events only",
    attributionTone: "partial",
    cookies: "Cookieless",
    href: "https://www.simpleanalytics.com/",
    site: "https://www.simpleanalytics.com/",
  },
  umami: {
    id: "umami",
    name: "Umami",
    priceLabel: "Free to self-host; Cloud from $20/mo",
    bestFor: "Open-source, self-hosted traffic analytics",
    attribution: "Revenue as events you send",
    attributionTone: "partial",
    cookies: "Cookieless",
    href: "https://umami.is/",
    site: "https://umami.is/",
  },
  databull: {
    id: "databull",
    name: "DataBull",
    priceLabel: "$9/mo hosted, or $49 once",
    bestFor: "Revenue by channel, self-hosted or hosted",
    attribution: "Stripe, Polar, Dodo, Creem",
    attributionTone: "yes",
    cookies: "Cookie or cookieless, per site",
    href: "https://databull.app/",
    site: "https://databull.app/",
  },
  minilytics: {
    id: "minilytics",
    name: "Minilytics",
    priceLabel: "from $9/mo",
    bestFor: "Revenue by channel, open source",
    attribution: "Stripe, Dodo, Polar, Razorpay",
    attributionTone: "yes",
    cookies: "Two first-party cookies",
    href: "https://minilytics.app/",
    site: "https://minilytics.app/",
  },
};

export type PlanUnit = "events" | "pageviews";

/** Figures the plan bars are allowed to chart. Copied from the ladders and price labels in this file. */
export interface PlanMetrics {
  /** Published starting monthly price in USD. 0 when the entry plan is free. */
  startingMonthlyUsd: number;
  /**
   * Events included on a free plan. Null when there is no free plan.
   * Also null when `freeEventsPublished` is false, which means no comparable figure exists.
   */
  freeMonthlyEvents: number | null;
  /**
   * False when the vendor has not published a free-event allowance or a "no free plan".
   * GA4 is false: this file does not store an event cap, so free-event charts leave it out.
   */
  freeEventsPublished: boolean;
  /** Units on the entry plan. Null when this file does not publish a unit cap we chart. */
  entryPlanUnits: number | null;
  entryPlanUnit: PlanUnit | null;
  /**
   * Websites on the entry plan. Null for PostHog (the free plan is 1 project, not a site cap)
   * and for Mixpanel, Amplitude, and GA4, whose site caps are not charted.
   */
  entryPlanSites: number | null;
  /** Latest check recorded in this file, written the same way as the catalog notes. */
  checkedDate: string;
}

export const planMetrics: Record<ToolId, PlanMetrics> = {
  datafast: {
    startingMonthlyUsd: 9,
    freeMonthlyEvents: null,
    freeEventsPublished: true,
    entryPlanUnits: 10_000,
    entryPlanUnit: "events",
    entryPlanSites: 1,
    checkedDate: "20 December 2026",
  },
  plausible: {
    startingMonthlyUsd: 9,
    freeMonthlyEvents: null,
    freeEventsPublished: true,
    entryPlanUnits: 10_000,
    entryPlanUnit: "pageviews",
    entryPlanSites: 1,
    checkedDate: "30 November 2026",
  },
  fathom: {
    startingMonthlyUsd: 15,
    freeMonthlyEvents: null,
    freeEventsPublished: true,
    entryPlanUnits: 100_000,
    entryPlanUnit: "pageviews",
    entryPlanSites: 50,
    checkedDate: "30 November 2026",
  },
  posthog: {
    startingMonthlyUsd: 0,
    freeMonthlyEvents: 1_000_000,
    freeEventsPublished: true,
    entryPlanUnits: 1_000_000,
    entryPlanUnit: "events",
    entryPlanSites: null,
    checkedDate: "20 December 2026",
  },
  ga4: {
    startingMonthlyUsd: 0,
    freeMonthlyEvents: null,
    freeEventsPublished: false,
    entryPlanUnits: null,
    entryPlanUnit: null,
    entryPlanSites: null,
    checkedDate: "30 November 2026",
  },
  mixpanel: {
    startingMonthlyUsd: 0,
    freeMonthlyEvents: 1_000_000,
    freeEventsPublished: true,
    entryPlanUnits: 1_000_000,
    entryPlanUnit: "events",
    entryPlanSites: null,
    checkedDate: "20 December 2026",
  },
  amplitude: {
    startingMonthlyUsd: 0,
    freeMonthlyEvents: 2_000_000,
    freeEventsPublished: true,
    entryPlanUnits: 2_000_000,
    entryPlanUnit: "events",
    entryPlanSites: null,
    checkedDate: "30 November 2026",
  },
  simpleanalytics: {
    startingMonthlyUsd: 0,
    freeMonthlyEvents: null,
    freeEventsPublished: false,
    entryPlanUnits: null,
    entryPlanUnit: null,
    entryPlanSites: 5,
    checkedDate: "10 December 2026",
  },
  umami: {
    startingMonthlyUsd: 0,
    freeMonthlyEvents: 100_000,
    freeEventsPublished: true,
    entryPlanUnits: 100_000,
    entryPlanUnit: "events",
    entryPlanSites: 1,
    checkedDate: "10 December 2026",
  },
  databull: {
    startingMonthlyUsd: 9,
    freeMonthlyEvents: null,
    freeEventsPublished: true,
    entryPlanUnits: 50_000,
    entryPlanUnit: "events",
    entryPlanSites: null,
    checkedDate: "10 December 2026",
  },
  minilytics: {
    startingMonthlyUsd: 9,
    freeMonthlyEvents: null,
    freeEventsPublished: true,
    entryPlanUnits: null,
    entryPlanUnit: null,
    entryPlanSites: null,
    checkedDate: "10 December 2026",
  },
};

/**
 * DataFast's two homepage cards at 10,000 events.
 * Starter matches planMetrics.datafast. Growth is the second card on that row.
 */
export const datafastEntryCards = {
  events: 10_000,
  starter: { monthlyUsd: 9, sites: 1 },
  growth: { monthlyUsd: 19, sites: 30 },
} as const;

const mentionedTools: { id: ToolId; pattern: RegExp }[] = [
  { id: "datafast", pattern: /\bDataFast\b/ },
  { id: "plausible", pattern: /\bPlausible\b/ },
  { id: "fathom", pattern: /\bFathom\b/ },
  { id: "posthog", pattern: /\bPostHog\b/ },
  { id: "ga4", pattern: /\bGA4\b|\bGoogle Analytics\b/ },
  { id: "mixpanel", pattern: /\bMixpanel\b/ },
  { id: "amplitude", pattern: /\bAmplitude\b/ },
  { id: "simpleanalytics", pattern: /\bSimple Analytics\b/ },
  { id: "umami", pattern: /\bUmami\b/ },
  { id: "databull", pattern: /\bDataBull\b/ },
  { id: "minilytics", pattern: /\bMinilytics\b/ },
];

/** Catalog tools named in a short recommendation line, in catalog order. */
export function toolsNamedIn(text: string): ToolId[] {
  return mentionedTools.filter((tool) => tool.pattern.test(text)).map((tool) => tool.id);
}

const articleVisits: Record<string, ToolId[]> = {
  "alternatives/amplitude": ["amplitude"],
  "alternatives/datafast": ["datafast"],
  "alternatives/fathom-analytics": ["fathom"],
  "alternatives/google-analytics": ["ga4"],
  "alternatives/mixpanel": ["mixpanel"],
  "alternatives/plausible": ["plausible"],
  "alternatives/posthog": ["posthog"],
  "pricing/amplitude": ["amplitude"],
  "pricing/datafast": ["datafast"],
  "pricing/mixpanel": ["mixpanel"],
  "pricing/posthog": ["posthog"],
  "reviews/datafast": ["datafast"],
  "reviews/fathom-analytics": ["fathom"],
  "reviews/plausible": ["plausible"],
  "reviews/mixpanel": ["mixpanel"],
  "reviews/posthog": ["posthog"],
  "reviews/amplitude": ["amplitude"],
  "reviews/google-analytics": ["ga4"],
  "compare/datafast-vs-amplitude": ["datafast", "amplitude"],
  "compare/datafast-vs-fathom": ["datafast", "fathom"],
  "compare/datafast-vs-google-analytics": ["datafast", "ga4"],
  "compare/datafast-vs-mixpanel": ["datafast", "mixpanel"],
  "compare/datafast-vs-plausible": ["datafast", "plausible"],
  "compare/datafast-vs-posthog": ["datafast", "posthog"],
  "compare/posthog-vs-google-analytics": ["posthog", "ga4"],
  "guides/datafast-api": ["datafast"],
  "guides/datafast-mcp": ["datafast"],
};

/** Tools a hub or guide-list entry is specifically about. Empty when the entry is not one vendor or one matchup. */
export function visitIdsForArticle(id: string): ToolId[] {
  return articleVisits[id] ?? [];
}

export interface CompareRow {
  id: ToolId;
  name: string;
  bestFor: string;
  attribution: string;
  attributionTone?: "yes" | "partial";
  cookies: string;
  price: string;
  highlight: boolean;
}

export function rows(ids: ToolId[], highlight: ToolId): CompareRow[] {
  return ids.map((id) => {
    const tool = tools[id];
    return {
      id,
      name: tool.name,
      bestFor: tool.bestFor,
      attribution: tool.attribution,
      attributionTone: tool.attributionTone,
      cookies: tool.cookies,
      price: tool.priceLabel,
      highlight: id === highlight,
    };
  });
}

const priceNote = `Public list prices as of ${CHECKED_LABEL}. DataFast amounts are the monthly USD prices on the DataFast homepage. Plausible amounts are the monthly USD prices on the Plausible homepage. PostHog, Mixpanel, and Amplitude stay free inside a published allowance and bill usage after that. Confirm the current rate before you buy.`;

export const comparisons: Record<string, { highlight: ToolId; ids: ToolId[]; barIds?: ToolId[]; note: string }> = {
  "ga-alternatives": {
    highlight: "datafast",
    ids: ["datafast", "plausible", "fathom", "posthog", "ga4", "mixpanel"],
    note: priceNote,
  },
  "amplitude-alternatives": {
    highlight: "datafast",
    ids: ["amplitude", "posthog", "mixpanel", "datafast", "ga4", "plausible"],
    note: priceNote,
  },
  "posthog-alternatives": {
    highlight: "datafast",
    ids: ["posthog", "mixpanel", "amplitude", "datafast", "plausible", "ga4"],
    note: priceNote,
  },
  "mixpanel-alternatives": {
    highlight: "datafast",
    ids: ["mixpanel", "posthog", "amplitude", "datafast", "ga4", "fathom"],
    note: priceNote,
  },
  "plausible-alternatives": {
    highlight: "datafast",
    ids: ["plausible", "fathom", "datafast", "ga4", "posthog"],
    note: priceNote,
  },
  "fathom-alternatives": {
    highlight: "datafast",
    ids: ["fathom", "plausible", "datafast", "ga4", "posthog"],
    note: "Fathom monthly prices were re-read on usefathom.com/pricing on 30 November 2026. Other list prices in this table are as of 26 November 2026. Confirm the current rate before you buy.",
  },
  "posthog-vs-ga": {
    highlight: "posthog",
    ids: ["posthog", "ga4", "datafast", "mixpanel", "amplitude"],
    note: priceNote,
  },
  attribution: {
    highlight: "datafast",
    ids: ["datafast", "ga4", "fathom", "plausible", "mixpanel", "posthog", "amplitude"],
    note: priceNote,
  },
  cookieless: {
    highlight: "datafast",
    ids: ["datafast", "plausible", "fathom", "ga4", "posthog"],
    note: priceNote,
  },
  "datafast-review": {
    highlight: "datafast",
    ids: ["datafast", "plausible", "fathom", "posthog", "ga4", "mixpanel", "amplitude"],
    note: priceNote,
  },
  "fathom-review": {
    highlight: "fathom",
    ids: ["fathom", "plausible", "datafast", "ga4"],
    note: "Fathom prices as of 30 November 2026 are the monthly USD amounts on usefathom.com/pricing. Plausible and DataFast headline figures are as of 26 November 2026. Standard GA4 is free.",
  },
  "plausible-review": {
    highlight: "plausible",
    ids: ["plausible", "fathom", "datafast", "ga4"],
    note: "Plausible prices as of 30 November 2026 are the monthly USD amounts on the plausible.io homepage slider. Fathom’s entry price was re-read the same day. DataFast’s headline figure is as of 26 November 2026. Standard GA4 is free.",
  },
  "mixpanel-review": {
    highlight: "mixpanel",
    ids: ["mixpanel", "posthog", "amplitude", "datafast"],
    note: "Mixpanel’s free cap and Growth packs were re-read on mixpanel.com/pricing on 20 December 2026. PostHog headline figures were re-read the same day. Amplitude headline figures are as of 30 November 2026. DataFast’s headline figure is as of 26 November 2026.",
  },
  "posthog-review": {
    highlight: "posthog",
    ids: ["posthog", "mixpanel", "amplitude", "ga4", "datafast"],
    note: "PostHog’s free allowances, anonymous rates, and identified-event add-on were re-read on 20 December 2026. Mixpanel headline figures were re-read the same day. Amplitude headline figures are as of 30 November 2026. Standard GA4 is free. DataFast’s headline figure is as of 26 November 2026.",
  },
  "amplitude-review": {
    highlight: "amplitude",
    ids: ["amplitude", "posthog", "mixpanel", "datafast"],
    note: "Amplitude’s free plan and Plus starting price were re-read on amplitude.com/pricing on 30 November 2026. PostHog and Mixpanel headline figures are from the same day. DataFast’s headline figure is as of 26 November 2026.",
  },
  "ga4-review": {
    highlight: "ga4",
    ids: ["ga4", "plausible", "fathom", "posthog", "datafast"],
    note: "Standard GA4 is free, re-read on Google’s Analytics page on 30 November 2026. Plausible, Fathom, and PostHog headline figures are from the same day. DataFast’s headline figure is as of 26 November 2026.",
  },
  "posthog-pricing": {
    highlight: "posthog",
    ids: ["posthog", "mixpanel", "amplitude", "datafast", "ga4"],
    note: priceNote,
  },
  "amplitude-pricing": {
    highlight: "amplitude",
    ids: ["amplitude", "posthog", "mixpanel", "datafast", "ga4"],
    note: priceNote,
  },
  "mixpanel-pricing": {
    highlight: "mixpanel",
    ids: ["mixpanel", "posthog", "amplitude", "datafast", "ga4"],
    note: priceNote,
  },
  "datafast-alternatives": {
    highlight: "datafast",
    ids: ["datafast", "plausible", "fathom", "simpleanalytics", "umami", "databull", "minilytics", "ga4", "posthog", "mixpanel", "amplitude"],
    barIds: ["datafast", "plausible", "fathom", "posthog"],
    note: "Prices as of 10 December 2026, from each vendor's pricing page. DataFast prices are the monthly USD amounts on the DataFast homepage. Standard GA4 is free, last checked 30 November 2026.",
  },
  "datafast-pricing": {
    highlight: "datafast",
    ids: ["datafast", "plausible", "fathom", "posthog", "ga4"],
    note: "DataFast monthly prices as of 26 November 2026 are the USD amounts on the DataFast homepage. Neighbor headline figures are from the same day. Confirm the current rate before you buy.",
  },
  "datafast-vs-plausible": {
    highlight: "datafast",
    ids: ["datafast", "plausible", "fathom"],
    note: "DataFast prices as of 26 November 2026 are from the DataFast homepage. Plausible’s pageview ladder is from plausible.io the same day. The full DataFast ladder is on the DataFast pricing page.",
  },
  "datafast-vs-fathom": {
    highlight: "datafast",
    ids: ["datafast", "fathom", "plausible"],
    note: "DataFast prices as of 26 November 2026 are from the DataFast homepage. Fathom’s prices were re-read on usefathom.com/pricing on 30 November 2026. The full DataFast ladder is on the DataFast pricing page.",
  },
  "datafast-vs-ga": {
    highlight: "datafast",
    ids: ["datafast", "ga4", "plausible", "posthog"],
    note: "DataFast prices as of 26 November 2026 are from the DataFast homepage. Standard GA4 is free.",
  },
  "datafast-vs-posthog": {
    highlight: "datafast",
    ids: ["datafast", "posthog", "mixpanel", "ga4"],
    note: "DataFast prices as of 26 November 2026 are from the DataFast homepage. PostHog’s free analytics allowance, anonymous event rates, and identified-event add-on were re-read on posthog.com on 20 December 2026.",
  },
  "datafast-vs-mixpanel": {
    highlight: "datafast",
    ids: ["datafast", "mixpanel", "posthog", "amplitude"],
    note: "DataFast prices as of 26 November 2026 are from the DataFast homepage. Mixpanel’s free cap and Growth packs were re-read on mixpanel.com/pricing on 20 December 2026.",
  },
  "datafast-vs-amplitude": {
    highlight: "datafast",
    ids: ["datafast", "amplitude", "posthog", "mixpanel"],
    note: "DataFast prices as of 26 November 2026 are from the DataFast homepage. Amplitude’s free plan of 2 million events a month is from amplitude.com/pricing the same day.",
  },
};

export interface Ladder {
  title: string;
  intro: string;
  columns: string[];
  rows: string[][];
  note: string;
}

export const ladders: Record<string, Ladder> = {
  datafast: {
    title: "DataFast monthly prices",
    intro:
      "Monthly USD prices on the DataFast homepage as of 26 November 2026. Yearly billing is ten times the monthly price. The homepage calls that two months free.",
    columns: ["Monthly events", "Starter", "Growth"],
    rows: [
      ["10k", "$9", "$19"],
      ["100k", "$19", "$39"],
      ["200k", "$29", "$59"],
      ["500k", "$49", "$99"],
      ["1M", "$69", "$139"],
      ["2M", "$89", "$179"],
      ["5M", "$129", "$259"],
      ["10M", "$169", "$339"],
      ["10M+", "$199", "$399"],
    ],
    note: "On the 10,000-event cards, both plans include 100,000 AI bot requests and API, CLI, and MCP. Starter is 1 website, 1 team member, and 3 years of retention. Session replay, social mentions, and X link attribution are off on Starter. Growth is 30 websites, 30 team members, and 5+ years of retention, and those features are on. Session replay is off by default and is a Growth feature. A 14-day trial does not require a card. Extra bot-traffic capacity is $9 per extra million requests per month. A separate AI visibility product has its own prices and is not in this table.",
  },
  plausible: {
    title: "Plausible monthly prices",
    intro:
      "Monthly USD prices from the volume control on plausible.io on 26 November 2026. Yearly billing is ten times the monthly price.",
    columns: ["Monthly pageviews", "Starter", "Growth", "Business"],
    rows: [
      ["10k", "$9", "$14", "$19"],
      ["100k", "$19", "$29", "$39"],
      ["200k", "$29", "$44", "$59"],
      ["500k", "$49", "$74", "$99"],
      ["1M", "$69", "$104", "$139"],
      ["2M", "$89", "$134", "$179"],
      ["5M", "$129", "$194", "$259"],
      ["10M", "$169", "$254", "$339"],
    ],
    note: "Plausible’s docs describe Starter as one site for solo use, Growth as the team and sharing plan (up to 3 sites and 3 members), and Business as the plan for funnels, journeys, revenue tracking, custom properties, the Stats API, and Data Studio. Enterprise is custom. Trials last 30 days and do not require a card. Usage counts pageviews and custom events across the sites in a team.",
  },
  fathom: {
    title: "Fathom monthly prices",
    intro:
      "Monthly USD prices from the pageview control on usefathom.com/pricing as of 30 November 2026. Every plan includes the same analytics features. Yearly billing is ten times the monthly price.",
    columns: ["Monthly pageviews", "Sites included", "Monthly price"],
    rows: [
      ["Up to 100k", "50", "$15"],
      ["Up to 200k", "50", "$25"],
      ["Up to 500k", "50", "$45"],
      ["Up to 1M", "75", "$60"],
      ["Up to 2M", "100", "$100"],
      ["Up to 5M", "150", "$140"],
      ["Up to 10M", "200", "$200"],
      ["Up to 15M", "250", "$290"],
      ["Up to 20M", "300", "$380"],
      ["Up to 25M", "350", "$470"],
    ],
    note: "Yearly plans cost 10 times the monthly price. Above 25 million pageviews, Fathom quotes a custom plan. Team members are unlimited. Extra site packs of 50 are $10 a month or $100 a year. The trial is 7 days and requires a card. There is no free plan. Event and revenue tracking are on every plan. Custom events count toward the pageview allowance.",
  },
  posthog: {
    title: "PostHog product analytics rates",
    intro:
      "PostHog publishes usage pricing rather than a seat fee. The free allowance and the anonymous-event rates below are from posthog.com/pricing and the product-analytics pricing doc, as of 20 December 2026. Identified events add a second rate, in the next table.",
    columns: ["Anonymous events / month", "Price per event"],
    rows: [
      ["First 1 million", "$0"],
      ["1 to 2 million", "$0.00005"],
      ["2 to 15 million", "$0.0000343"],
      ["15 to 50 million", "$0.0000295"],
      ["50 to 100 million", "$0.0000218"],
      ["100 to 250 million", "$0.000015"],
      ["250 million and above", "$0.000009"],
    ],
    note: "Other free monthly allowances: 5,000 session recordings, 1 million feature-flag requests, 100,000 exceptions, and 1,500 survey responses. The free plan includes 1 project and 1 year of event retention, and usage stops at the free limits. Pay-as-you-go keeps the same free allowance, then bills overage, with 6 projects and 2 years of retention. An identified event pays this rate plus the add-on in the next table. PostHog’s anonymous-vs-identified doc still says anonymous events can be up to 4 times cheaper.",
  },
  posthogIdentified: {
    title: "PostHog identified-event add-on",
    intro:
      "Add-on prices for identified events, from posthog.com/pricing.md on 20 December 2026. An identified event is one PostHog processes with a person profile. The add-on is billed on top of the product-analytics rate, not instead of it.",
    columns: ["Identified events / month", "Add-on price per event"],
    rows: [
      ["First 1 million", "$0"],
      ["1 to 2 million", "$0.000198"],
      ["2 to 15 million", "$0.0000697"],
      ["15 to 50 million", "$0.000036"],
      ["50 to 100 million", "$0.0000146"],
      ["100 to 250 million", "$0.0000037"],
      ["250 million and above", "$0.000001"],
    ],
    note: "PostHog’s published example for 10 million identified events is $1,080 a month, the product-analytics bill plus this add-on. Using the same tiers, 1.5 million identified events are $124: $25 on the product-analytics card plus $99 of add-on, before replay, flags, or other products. The first million events are free either way.",
  },
  mixpanel: {
    title: "Mixpanel Growth event packs",
    intro:
      "As of 20 December 2026, Mixpanel’s free plan covers up to 1 million events per month. Growth’s published starting price is $0, with the first 2 million events included. These are the published Growth packs.",
    columns: ["Events / month", "Yearly billing", "Monthly billing"],
    rows: [
      ["1M", "$0", "$0"],
      ["1.5M", "$0", "$0"],
      ["2M", "$0", "$0"],
      ["2.5M", "Not available", "$50"],
      ["3M", "$75", "$94"],
      ["5M", "$225", "$281"],
      ["10M", "$576", "$720"],
      ["20M", "$1,260", "$1,575"],
    ],
    note: "Free also includes 10,000 session replays, up to 10 active feature flags, and up to 1,000 experiment MEUs. Growth includes the first 2 million events, 25,000 session replays, up to 50 active feature flags, and 50,000 experiment MEUs, plus multi-touch attribution. The free plan does not include multi-touch attribution. Group Analytics and Data Pipelines are paid add-ons, and their prices are not publicly listed. Metric Trees is listed as available on all plans. Above 70 million events, contact sales. Enterprise is custom.",
  },
  amplitude: {
    title: "Amplitude plans with a published price",
    intro:
      "As of 26 November 2026, Amplitude leads with free analytics and unlimited seats on every plan. Dollar amounts above the free allowance are not a single public list price.",
    columns: ["Plan", "Published price", "Events"],
    rows: [
      ["Free", "$0, no card", "2 million / month"],
      ["Plus", "Starting price $0, card required", "First 2 million free, scales to 70 million"],
      ["Growth", "Event-based, quoted", "Custom"],
      ["Enterprise", "Event-based, quoted", "Custom"],
    ],
    note: "The Free plan lists 10,000 monthly session replays and 1 year of retention. Plus lists 2 years of retention, custom events, 20 behavioral cohorts, alerts, and heatmaps. Qualifying startups (fewer than 20 employees and under $10 million raised) can get one year of Growth at no cost, with a published meter of up to 100 million events or 200,000 MTUs. Plus prices above the free allowance come from Amplitude’s volume calculator, not a single published rate.",
  },
};

export interface SourceLink {
  label: string;
  href: string;
}

function requireText(text: string, snippet: string, label: string) {
  if (!text.includes(snippet)) {
    throw new Error(`${label} is missing ${JSON.stringify(snippet)}`);
  }
}

/** Keeps planMetrics locked to the ladder strings. Importing this module fails the build if a figure drifts. */
function assertPlanMetrics() {
  const datafast = ladders.datafast;
  if (datafast.rows[0].join("|") !== "10k|$9|$19") {
    throw new Error(`DataFast entry row changed: ${datafast.rows[0].join("|")}`);
  }
  requireText(datafast.note, "Starter is 1 website", "DataFast ladder");
  requireText(datafast.note, "Growth is 30 websites", "DataFast ladder");
  if (
    planMetrics.datafast.startingMonthlyUsd !== datafastEntryCards.starter.monthlyUsd ||
    planMetrics.datafast.entryPlanSites !== datafastEntryCards.starter.sites ||
    planMetrics.datafast.entryPlanUnits !== datafastEntryCards.events
  ) {
    throw new Error("DataFast planMetrics no longer match the Starter card");
  }

  const plausible = ladders.plausible;
  if (plausible.rows[0][0] !== "10k" || plausible.rows[0][1] !== "$9") {
    throw new Error(`Plausible entry row changed: ${plausible.rows[0].join("|")}`);
  }
  requireText(plausible.note, "Starter as one site", "Plausible ladder");

  const fathom = ladders.fathom;
  if (fathom.rows[0].join("|") !== "Up to 100k|50|$15") {
    throw new Error(`Fathom entry row changed: ${fathom.rows[0].join("|")}`);
  }
  requireText(fathom.note, "There is no free plan.", "Fathom ladder");
  requireText(fathom.intro, "30 November 2026", "Fathom ladder date");

  if (ladders.posthog.rows[0].join("|") !== "First 1 million|$0") {
    throw new Error(`PostHog entry row changed: ${ladders.posthog.rows[0].join("|")}`);
  }
  if (ladders.posthogIdentified.rows[1].join("|") !== "1 to 2 million|$0.000198") {
    throw new Error(`PostHog identified add-on row changed: ${ladders.posthogIdentified.rows[1].join("|")}`);
  }
  requireText(ladders.posthogIdentified.note, "$1,080", "PostHog identified example");
  if (ladders.mixpanel.rows[2].join("|") !== "2M|$0|$0") {
    throw new Error(`Mixpanel 2M row changed: ${ladders.mixpanel.rows[2].join("|")}`);
  }
  if (ladders.mixpanel.rows[4].join("|") !== "3M|$75|$94") {
    throw new Error(`Mixpanel 3M row changed: ${ladders.mixpanel.rows[4].join("|")}`);
  }
  if (ladders.mixpanel.rows[0][0] !== "1M" || ladders.mixpanel.rows[0][1] !== "$0") {
    throw new Error(`Mixpanel entry row changed: ${ladders.mixpanel.rows[0].join("|")}`);
  }
  const amplitude = ladders.amplitude.rows[0];
  if (amplitude[0] !== "Free" || amplitude[1] !== "$0, no card" || amplitude[2] !== "2 million / month") {
    throw new Error(`Amplitude entry row changed: ${amplitude.join("|")}`);
  }
  if (tools.ga4.priceLabel !== "Free") throw new Error("GA4 price label changed");
  if (planMetrics.ga4.freeMonthlyEvents !== null || planMetrics.ga4.entryPlanUnits !== null || planMetrics.ga4.freeEventsPublished) {
    throw new Error("GA4 must not store an event cap");
  }
  const unpublished = (Object.keys(planMetrics) as ToolId[]).filter((id) => !planMetrics[id].freeEventsPublished);
  if (unpublished.join(",") !== "ga4,simpleanalytics") {
    throw new Error(`Unexpected tools without a comparable free-event figure: ${unpublished.join(",")}`);
  }
  if (
    planMetrics.mixpanel.entryPlanSites !== null ||
    planMetrics.amplitude.entryPlanSites !== null ||
    planMetrics.ga4.entryPlanSites !== null
  ) {
    throw new Error("Do not store site caps for Mixpanel, Amplitude, or GA4");
  }
}

assertPlanMetrics();

export const priceSources: SourceLink[] = [
  { label: "DataFast homepage (plan prices and limits)", href: "https://datafa.st/" },
  { label: "DataFast terms (events, trial, plan limits)", href: "https://datafa.st/tos" },
  { label: "DataFast data processing agreement", href: "https://datafa.st/dpa" },
  { label: "DataFast cookieless tracking", href: "https://datafa.st/docs/gdpr-cookieless-tracking" },
  { label: "DataFast revenue attribution guide", href: "https://datafa.st/docs/revenue-attribution-guide" },
  { label: "DataFast MCP introduction", href: "https://datafa.st/docs/mcp-introduction" },
  { label: "Plausible homepage pricing slider", href: "https://plausible.io/" },
  { label: "Plausible subscription plans", href: "https://plausible.io/docs/subscription-plans" },
  { label: "Fathom pricing", href: "https://usefathom.com/pricing" },
  { label: "PostHog pricing", href: "https://posthog.com/pricing" },
  { label: "PostHog pricing document", href: "https://posthog.com/pricing.md" },
  { label: "PostHog platform packages", href: "https://posthog.com/platform-packages" },
  { label: "PostHog product analytics pricing", href: "https://posthog.com/docs/product-analytics/pricing" },
  { label: "PostHog anonymous vs identified events", href: "https://posthog.com/docs/data/anonymous-vs-identified-events" },
  { label: "Umami Cloud pricing", href: "https://umami.is/pricing" },
  { label: "DataFast session replay", href: "https://datafa.st/docs/session-replay" },
  { label: "Mixpanel pricing", href: "https://mixpanel.com/pricing/" },
  { label: "Mixpanel pricing docs", href: "https://docs.mixpanel.com/docs/pricing" },
  { label: "Amplitude pricing", href: "https://amplitude.com/pricing" },
  { label: "Google Analytics", href: "https://marketingplatform.google.com/about/analytics/" },
];
