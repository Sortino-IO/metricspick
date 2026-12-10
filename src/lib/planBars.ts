import {
  comparisons,
  datafastEntryCards,
  planMetrics,
  tools,
  type ToolId,
} from "../data/catalog";

export const barMetrics = ["entry-units", "free-events", "starting-price", "datafast-sites"] as const;
export type BarMetric = (typeof barMetrics)[number];

export interface PlanBar {
  name: string;
  label: string;
  /** 0 for a free price or no free plan. Otherwise 10 to 100, in steps of 5. */
  width: number;
}

export interface PlanBarBox {
  metric: BarMetric;
  metricTitle: string;
  bars: PlanBar[];
  note: string;
}

const TRAFFIC: ReadonlySet<ToolId> = new Set(["datafast", "plausible", "fathom"]);

type ChartMetric = Exclude<BarMetric, "datafast-sites">;

const TITLES: Record<BarMetric, string> = {
  "entry-units": "Monthly units on the entry plan",
  "free-events": "Free monthly events",
  "starting-price": "Starting monthly price",
  "datafast-sites": "Websites on the 10,000-event plans",
};

/** A tool with no published figure for this metric is left off the chart. */
function comparable(id: ToolId, metric: ChartMetric): boolean {
  const plan = planMetrics[id];
  if (metric === "starting-price") return true;
  if (metric === "free-events") return plan.freeEventsPublished;
  return plan.entryPlanUnits != null && plan.entryPlanUnit != null;
}

function metricValue(id: ToolId, metric: ChartMetric): number {
  const plan = planMetrics[id];
  if (metric === "starting-price") return plan.startingMonthlyUsd;
  if (metric === "free-events") return plan.freeMonthlyEvents ?? 0;
  return plan.entryPlanUnits ?? 0;
}

function numericCount(ids: readonly ToolId[], metric: ChartMetric): number {
  return ids.filter((id) => comparable(id, metric) && metricValue(id, metric) > 0).length;
}

/**
 * Pick the metric with the most non-zero bars among the tools drawn (at most four).
 * Entry units are only a candidate for a DataFast, Plausible, and Fathom set.
 * A tie keeps the original fit: price when GA4 is in the set, entry units for traffic tools, otherwise free events.
 */
export function chooseBarMetric(ids: readonly ToolId[]): ChartMetric {
  const onlyTraffic = ids.length > 0 && ids.every((id) => TRAFFIC.has(id));
  const candidates: ChartMetric[] = onlyTraffic
    ? ["entry-units", "free-events", "starting-price"]
    : ["free-events", "starting-price"];
  const prefer: ChartMetric[] = ids.includes("ga4")
    ? ["starting-price", "free-events", "entry-units"]
    : onlyTraffic
      ? ["entry-units", "starting-price", "free-events"]
      : ["free-events", "starting-price", "entry-units"];
  let best: ChartMetric = candidates[0];
  let bestCount = -1;
  for (const metric of candidates) {
    const count = numericCount(ids, metric);
    if (count > bestCount || (count === bestCount && prefer.indexOf(metric) < prefer.indexOf(best))) {
      best = metric;
      bestCount = count;
    }
  }
  return best;
}

function formatCount(value: number): string {
  if (value >= 1_000_000 && value % 1_000_000 === 0) return `${value / 1_000_000}M`;
  return new Intl.NumberFormat("en-US").format(value);
}

function joinNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

/** Groups tools that share a check date, in the order the bars appear. */
export function sourceNote(items: { name: string; checkedDate: string }[]): string {
  const groups: { date: string; names: string[] }[] = [];
  for (const item of items) {
    const existing = groups.find((group) => group.date === item.checkedDate);
    if (existing) existing.names.push(item.name);
    else groups.push({ date: item.checkedDate, names: [item.name] });
  }
  const sentences = groups.map((group) => `${joinNames(group.names)} checked ${group.date}.`);
  return `Published plan limits. ${sentences.join(" ")}`;
}

/**
 * Scale to the largest value, then snap to a stylesheet step.
 * Non-zero bars keep an 8% floor, and 8 rounds to the 10% class.
 * Inline widths are not used: style-src is 'self' only.
 */
function widths(values: number[]): number[] {
  const max = Math.max(0, ...values);
  return values.map((value) => {
    if (value <= 0 || max <= 0) return 0;
    const scaled = Math.max(8, (value / max) * 100);
    return Math.min(100, Math.round(scaled / 5) * 5);
  });
}

interface RawBar {
  name: string;
  label: string;
  value: number;
  checkedDate: string;
}

function finish(metric: BarMetric, raw: RawBar[], note?: string): PlanBarBox {
  const width = widths(raw.map((bar) => bar.value));
  return {
    metric,
    metricTitle: TITLES[metric],
    bars: raw.map((bar, index) => ({
      name: bar.name,
      label: bar.label,
      width: width[index] ?? 0,
    })),
    note: note ?? sourceNote(raw.map((bar) => ({ name: bar.name, checkedDate: bar.checkedDate }))),
  };
}

function reading(id: ToolId, metric: Exclude<BarMetric, "datafast-sites">): { label: string; value: number } {
  const plan = planMetrics[id];
  if (metric === "starting-price") {
    return {
      value: plan.startingMonthlyUsd,
      label: plan.startingMonthlyUsd === 0 ? "Free" : `$${plan.startingMonthlyUsd}`,
    };
  }
  if (metric === "free-events") {
    if (!plan.freeEventsPublished) throw new Error(`${id} has no published free-event figure`);
    if (plan.freeMonthlyEvents == null) return { value: 0, label: "No free plan" };
    return { value: plan.freeMonthlyEvents, label: `${formatCount(plan.freeMonthlyEvents)} events` };
  }
  if (plan.entryPlanUnits == null || plan.entryPlanUnit == null) {
    throw new Error(`${id} has no published entry-plan units to chart`);
  }
  return {
    value: plan.entryPlanUnits,
    label: `${formatCount(plan.entryPlanUnits)} ${plan.entryPlanUnit}`,
  };
}

export function toolBars(ids: readonly ToolId[], metric: ChartMetric, checkedLabel?: string): PlanBarBox {
  const shown = ids.slice(0, 4).filter((id) => comparable(id, metric));
  if (shown.length === 0) throw new Error("Plan bars need at least one comparable tool");
  return finish(
    metric,
    shown.map((id) => {
      const value = reading(id, metric);
      return {
        name: tools[id].name,
        label: value.label,
        value: value.value,
        checkedDate: checkedLabel ?? planMetrics[id].checkedDate,
      };
    }),
  );
}

function websiteLabel(count: number): string {
  return count === 1 ? "1 website" : `${count} websites`;
}

/** DataFast Starter and Growth at the same 10,000-event step. */
export function datafastSiteBars(): PlanBarBox {
  const date = planMetrics.datafast.checkedDate;
  return finish(
    "datafast-sites",
    [
      {
        name: "Starter",
        label: websiteLabel(datafastEntryCards.starter.sites),
        value: datafastEntryCards.starter.sites,
        checkedDate: date,
      },
      {
        name: "Growth",
        label: websiteLabel(datafastEntryCards.growth.sites),
        value: datafastEntryCards.growth.sites,
        checkedDate: date,
      },
    ],
    sourceNote([{ name: "DataFast", checkedDate: date }]),
  );
}

function numericBars(box: PlanBarBox): number {
  return box.bars.filter((bar) => bar.width > 0).length;
}

/** The build fails when a box cannot show two real non-zero values. */
function requireTwoNumeric(box: PlanBarBox, label: string): PlanBarBox {
  const numeric = numericBars(box);
  if (numeric < 2) {
    const detail = box.bars.map((bar) => `${bar.name} ${bar.label}`).join(", ");
    throw new Error(`${label} has ${numeric} numeric plan bars (${box.metricTitle}: ${detail})`);
  }
  return box;
}

export function buildArticleBars(input: { comparison?: string; metric?: BarMetric; checkedLabel?: string }): PlanBarBox | null {
  if (input.metric === "datafast-sites") return requireTwoNumeric(datafastSiteBars(), "datafast-sites");
  if (!input.comparison) return null;
  const set = comparisons[input.comparison];
  if (!set) throw new Error(`Unknown comparison for plan bars: ${input.comparison}`);
  const ids = (set.barIds ?? set.ids).slice(0, 4);
  const metric = input.metric ?? chooseBarMetric(ids);
  return requireTwoNumeric(toolBars(ids, metric, input.checkedLabel), input.comparison);
}

export function homeEntryPriceBars(): PlanBarBox {
  return requireTwoNumeric(
    toolBars(["ga4", "datafast", "plausible", "fathom"], "starting-price"),
    "homepage",
  );
}

function expectBox(box: PlanBarBox | null, title: string, labels: string[], note?: string) {
  if (!box) throw new Error(`Missing plan bars for ${title}`);
  const actual = box.bars.map((bar) => `${bar.name} ${bar.label}`).join(" | ");
  const expected = labels.join(" | ");
  if (box.metricTitle !== title || actual !== expected) {
    throw new Error(`Plan bar mismatch.\nExpected: ${title}: ${expected}\nActual: ${box.metricTitle}: ${actual}`);
  }
  if (note && box.note !== note) {
    throw new Error(`Plan bar note mismatch.\nExpected: ${note}\nActual: ${box.note}`);
  }
}

function verifyPlanBars() {
  expectBox(
    buildArticleBars({ comparison: "datafast-vs-plausible" }),
    "Monthly units on the entry plan",
    ["DataFast 10,000 events", "Plausible 10,000 pageviews", "Fathom 100,000 pageviews"],
  );
  const units = buildArticleBars({ comparison: "datafast-vs-plausible" });
  if (units?.bars.map((bar) => bar.width).join(",") !== "10,10,100") {
    throw new Error(`Entry-unit widths drifted: ${units?.bars.map((bar) => bar.width).join(",")}`);
  }
  expectBox(
    buildArticleBars({ comparison: "posthog-alternatives" }),
    "Free monthly events",
    ["PostHog 1M events", "Mixpanel 1M events", "Amplitude 2M events", "DataFast No free plan"],
    "Published plan limits. PostHog, Mixpanel and Amplitude checked 30 November 2026. DataFast checked 26 November 2026.",
  );
  expectBox(buildArticleBars({ comparison: "fathom-review" }), "Starting monthly price", [
    "Fathom $15",
    "Plausible $9",
    "DataFast $9",
    "GA4 Free",
  ]);
  const home = homeEntryPriceBars();
  expectBox(home, "Starting monthly price", ["GA4 Free", "DataFast $9", "Plausible $9", "Fathom $15"]);
  const byName = Object.fromEntries(home.bars.map((bar) => [bar.name, bar.width]));
  if (byName.Fathom !== 100 || byName.DataFast !== 60 || byName.Plausible !== 60 || byName.GA4 !== 0) {
    throw new Error(`Homepage price widths drifted: ${JSON.stringify(byName)}`);
  }
  expectBox(buildArticleBars({ comparison: "posthog-review" }), "Free monthly events", [
    "PostHog 1M events",
    "Mixpanel 1M events",
    "Amplitude 2M events",
  ]);
  expectBox(buildArticleBars({ comparison: "datafast-vs-posthog" }), "Free monthly events", [
    "DataFast No free plan",
    "PostHog 1M events",
    "Mixpanel 1M events",
  ]);
  expectBox(buildArticleBars({ comparison: "posthog-vs-ga" }), "Free monthly events", [
    "PostHog 1M events",
    "DataFast No free plan",
    "Mixpanel 1M events",
  ]);
  const priceLabels = ["DataFast $9", "Plausible $9", "Fathom $15", "PostHog Free"];
  for (const key of ["datafast-alternatives", "ga-alternatives", "datafast-pricing", "datafast-review"]) {
    expectBox(buildArticleBars({ comparison: key }), "Starting monthly price", priceLabels);
  }
  for (const key of Object.keys(comparisons)) {
    const box = buildArticleBars({ comparison: key });
    if (!box || numericBars(box) < 2) {
      throw new Error(`${key} has fewer than 2 numeric plan bars`);
    }
  }
  const sites = requireTwoNumeric(datafastSiteBars(), "datafast-sites");
  expectBox(sites, "Websites on the 10,000-event plans", ["Starter 1 website", "Growth 30 websites"]);
  if (sites.note !== "Published plan limits. DataFast checked 26 November 2026.") {
    throw new Error(`DataFast site note drifted: ${sites.note}`);
  }
  if (sites.bars[0]?.width !== 10 || sites.bars[1]?.width !== 100) {
    throw new Error(`DataFast site widths drifted: ${sites.bars.map((bar) => bar.width).join(",")}`);
  }
  const boxes = [home, sites, ...Object.keys(comparisons).map((key) => buildArticleBars({ comparison: key }))];
  for (const box of boxes) {
    for (const bar of box?.bars ?? []) {
      if (bar.width % 5 !== 0 || bar.width < 0 || bar.width > 100 || (bar.width > 0 && bar.width < 10)) {
        throw new Error(`Bar width ${bar.width} is not a 5% step from 0 or 10 to 100`);
      }
    }
  }
}

verifyPlanBars();
