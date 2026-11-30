# New reviews, batch 2

Draft for owner review. Nothing here is published until this pull request is approved and merged through the normal release path.

This branch starts from the batch 1 review branch so the reviews index already includes Fathom, Plausible, and Mixpanel. Checked against vendor pages on 30 November 2026. Promotions were ignored. Monthly and annual prices are kept separate.

These pages are product checks. The alternatives pages stay the switching guides. The Google Analytics review does not target "google analytics alternatives".

Keyword density is the exact primary phrase, case-insensitive, divided by the word count of the rendered article: H1, lede, summary, fit cards, body, the "when it does not fit" note, and FAQ. The HTML title and meta description also contain the phrase and are not inside that word count.

## /reviews/posthog/

| Field | Value |
| --- | --- |
| URL | /reviews/posthog/ |
| Primary keyword | posthog review |
| US volume | 20, supplied for this batch |
| SEO title | PostHog Review: Free for 1 Million Events (41 characters, before the site suffix) |
| Meta description | PostHog review: free for 1 million events, with replay and flags in the same suite. See who it fits, and when a simpler analytics bill is enough. (145 characters) |
| H1 | PostHog review |
| Density | 0.62% (5 uses in 807 words) |

The phrase is also in the SEO title, the meta description, the lede, one H2, and the closing paragraph.

### Facts checked 30 November 2026

Sources: [posthog.com/pricing](https://posthog.com/pricing), [posthog.com/docs/product-analytics/pricing](https://posthog.com/docs/product-analytics/pricing), and [posthog.com/docs/data/anonymous-vs-identified-events](https://posthog.com/docs/data/anonymous-vs-identified-events).

- Free monthly allowances, same with or without a card, and they reset: 1 million analytics events, 5,000 session recordings, 1 million feature-flag requests, 100,000 exceptions, 1,500 survey responses. Experiments are billed with feature flags. Unused allowance does not roll over.
- Free plan: 1 project, 1 year of event retention, usage stops at the free limits. No card. Not a timed trial.
- Pay-as-you-go: same free allowances, then billed overage, 6 projects, 2 years of event retention. Billing limits can be set, including $0.
- Product analytics calculator: first 1 million events $0, then $0.00005 per event from 1 to 2 million, $0.0000343 from 2 to 15 million, $0.0000295 from 15 to 50 million, $0.0000218 from 50 to 100 million, $0.000015 from 100 to 250 million, and $0.000009 above 250 million. At 1.5 million events the extra 500,000 at $0.00005 is $25, before other products.
- Anonymous events can cost up to 4 times less than identified events. The first million is free either way. Identified rates above that million are not one public number on the page checked, so the review says to check current pricing.

These allowances and calculator rates match the 26 November figures already on the pricing guide.

## /reviews/amplitude/

| Field | Value |
| --- | --- |
| URL | /reviews/amplitude/ |
| Primary keyword | amplitude review |
| US volume / difficulty | 10 / 0, supplied for this batch. "amplitude analytics review" was the other option. "Amplitude review" is the H1 because it reads like the Mixpanel review. |
| SEO title | Amplitude Review: Free for 2 Million Events (43 characters, before the site suffix) |
| Meta description | Amplitude review for product teams. Free for 2 million events, with no card and no time limit. See who should stay and when Plus is only a starting price of $0. (160 characters) |
| H1 | Amplitude review |
| Density | 0.62% (5 uses in 802 words) |

The phrase is also in the SEO title, the meta description, the lede, one H2, and the closing paragraph.

### Facts checked 30 November 2026

Sources: [amplitude.com/pricing](https://amplitude.com/pricing) and [amplitude.com/startups](https://amplitude.com/startups).

- Free: 2 million events a month, no card, no time limit, not a trial. Unlimited seats on every plan.
- Plan card: product analytics, one-time cohort syncs, 2,000 AI feedback records, 10,000 monthly session replays, limited experiments, guides, and surveys.
- Pricing FAQ: unlimited feature flags on Free. AI agents and MCP are on every plan, including Free.
- Plus: published starting price $0, card required, first 2 million events free, scales to 70 million events. Adds custom events and formulas, 20 behavioral cohorts, alerts, heatmaps, and 2 years of data retention. No single public dollar rate above the free allowance. The review says to check current pricing in the calculator.
- Growth and Enterprise are quotes. Growth card: 20,000 monthly session replays. Enterprise card: 50,000.
- Startup year: fewer than 20 employees and less than $10 million raised, one year of Growth, no card, metered at up to 100 million events a month or 200,000 monthly tracked users. After the year, the company can drop to the free 2 million event plan and keep its data.

The free event cap, the Plus starting price, and the startup rules match the figures already on the Amplitude pricing guide.

## /reviews/google-analytics/

| Field | Value |
| --- | --- |
| URL | /reviews/google-analytics/ |
| Primary keyword | google analytics 4 review |
| US volume / difficulty | 150 / 31, supplied for this batch. "ga4 review" was the other option. The longer phrase is the H1 because it is the higher-volume query and it stays distinct from "google analytics alternatives". |
| SEO title | Google Analytics 4 Review: Free, With Tradeoffs (47 characters, before the site suffix) |
| Meta description | Google Analytics 4 review of the free product. It suits Google Ads teams, and it uses cookies. See what you give up, and when a lighter tool fits better. (153 characters) |
| H1 | Google Analytics 4 review |
| Density | 0.63% (5 uses in 800 words) |

The phrase is also in the SEO title, the meta description, the lede, one H2, and the closing paragraph.

### Facts checked 30 November 2026

Sources: [marketingplatform.google.com/about/analytics](https://marketingplatform.google.com/about/analytics/) and [support.google.com/analytics/answer/11397207](https://support.google.com/analytics/answer/11397207).

- The marketing page calls Google Analytics free of charge, including the small-business product, and describes it as a way to understand the customer journey across devices and platforms.
- Standard GA4 has no monthly list price. Analytics 360 is a separate enterprise product on the same marketing page. No public 360 price was on the page checked, so the review says to check current pricing.
- Cookie table for the standard web tag: `_ga`, 2 years, used to distinguish users. `_ga_<container-id>`, 2 years, used to persist session state. Linking the property to Google Ads adds further advertising cookies.
- The review does not claim session replay, feature flags, or a cookieless default. Those are named as things GA4 does not include.

## What these pages do not try to rank for

- PostHog alternatives stays the leave-or-stay page. The review links to it for the shortlist.
- Amplitude alternatives stays the leave-or-stay page.
- Google Analytics alternatives stays the switching guide. The review links to it with the anchor "Google Analytics alternatives". The alternatives page links back with the anchor "Google Analytics 4 review".
- PostHog vs Google Analytics stays the matchup. It links to both reviews with those two anchors. Each review links back to the comparison.

DataFast is mentioned only as a revenue-by-channel option, next to the nearer product. DataFast links keep `via=sortino` and `rel="sponsored nofollow noopener"`. Other vendor links are `nofollow` and have no affiliate parameter.

## Schema and sitemap

Review JSON-LD uses the same shape as the DataFast review: a `Review` of a `SoftwareApplication`, with one `Offer`, and no rating. The offer price is 0 for each of these three, because the verified starting price is free. FAQ JSON-LD comes from the same FAQ block. The sitemap is generated from the site build.
