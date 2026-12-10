import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { toolIds } from "./data/catalog";

const articles = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    /** Meta description. The description field stays the visible card summary. */
    seoDescription: z.string().optional(),
    description: z.string(),
    kicker: z.string(),
    lede: z.string(),
    accent: z.string().optional(),
    updated: z.coerce.date(),
    checkedLabel: z.string().optional(),
    summaryImage: z.object({ src: z.string(), alt: z.string() }).optional(),
    itemList: z.object({
      name: z.string(),
      items: z.array(z.object({ name: z.string(), href: z.string() })).min(1),
    }).optional(),
    author: z.string().default("MetricsPick editors"),
    section: z.enum(["alternatives", "pricing", "compare", "guides", "reviews"]),
    breadcrumb: z.string(),
    schemaType: z.enum(["Article", "Review"]).default("Article"),
    /** Review schema subject. Omitted reviews stay on the DataFast offer. No rating fields. */
    reviewed: z
      .object({
        name: z.string(),
        price: z.string(),
        priceDescription: z.string(),
        url: z.string(),
      })
      .optional(),
    order: z.number().default(50),
    tldr: z.array(z.string()),
    tldrTitle: z.string().optional(),
    tldrNote: z.string().optional(),
    jobs: z
      .array(z.object({ title: z.string(), body: z.string(), who: z.string() }))
      .optional(),
    comparison: z.string().optional(),
    /** Which published figure the bar box charts. Omitted pages follow the comparison ids. */
    barMetric: z.enum(["entry-units", "free-events", "starting-price", "datafast-sites"]).optional(),
    /** Comparison key for the bar box when the page should not also render the full compare table. */
    barComparison: z.string().optional(),
    ladders: z.array(z.string()).optional(),
    tools: z
      .array(
        z.object({
          id: z.enum(toolIds),
          title: z.string().optional(),
          blurb: z.string(),
          cta: z.string(),
          href: z.string().optional(),
          placement: z.string().optional(),
          featured: z.boolean().optional(),
          secondaryHref: z.string().optional(),
          secondaryCta: z.string().optional(),
        }),
      )
      .optional(),
    honestyTitle: z.string().optional(),
    honesty: z.string().optional(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })),
    related: z.array(
      z.object({
        href: z.string(),
        type: z.string(),
        title: z.string(),
        description: z.string(),
      }),
    ),
    sources: z.array(z.object({ label: z.string(), href: z.string() })).optional(),
    /** When true, the sources list is only this article's links. */
    sourcesExclusive: z.boolean().optional(),
  }),
});

export const collections = { articles };
