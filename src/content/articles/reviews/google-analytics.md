---
title: "Google Analytics 4 review"
seoTitle: "Google Analytics 4 Review: Free, With Tradeoffs"
description: "Google Analytics 4 review of the free product. It suits Google Ads teams, and it uses cookies. See what you give up, and when a lighter tool fits better."
kicker: Review
lede: "A Google Analytics 4 review should start with the price, which is $0 for the standard product. GA4 suits a team that uses Google Ads or already lives in Google's reports. It does not suit a cookieless one-page dashboard, or a product suite with replay and flags. Analytics 360 is a separate enterprise product."
accent: "Google Analytics 4"
updated: 2026-11-30
section: reviews
breadcrumb: GA4
schemaType: Review
order: 70
reviewed:
  name: Google Analytics 4
  price: "0"
  priceDescription: "Standard Google Analytics 4, free of charge, as published on the Google Analytics marketing page on 30 November 2026. Analytics 360 is a separate enterprise product."
  url: https://marketingplatform.google.com/about/analytics/
tldr:
  - "Standard GA4 is free. It is the analytics product tied to Google's advertising tools."
  - "The standard web tag sets a first-party `_ga` cookie for 2 years, to distinguish users."
  - "It does not include session replay, feature flags, or a cookieless traffic script."
  - "Analytics 360 is a separate enterprise product. Check current pricing for that tier."
tldrNote: "Public product details as of 30 November 2026. Links to DataFast are affiliate links."
jobs:
  - title: Google Ads is the channel
    body: Acquisition reporting inside Google's ad accounts is a report you use.
    who: GA4 fits
  - title: A lighter traffic page
    body: You want cookieless site stats and you will pay a small monthly plan.
    who: Plausible or Fathom
  - title: Revenue by channel
    body: You will connect a payment provider and read which source brought the sale.
    who: DataFast fits
  - title: Replay and flags
    body: The question is what people do inside the product, not the ad click.
    who: PostHog fits
comparison: ga4-review
tools:
  - id: ga4
    title: Google Analytics 4
    blurb: "Free standard analytics, with cookies and Google Ads reporting."
    cta: Google Analytics alternatives
    href: /alternatives/google-analytics/
    placement: ga4-review-card
    featured: true
  - id: plausible
    title: Plausible
    blurb: "Cookieless traffic from $9 a month. Revenue tracking is on Business."
    cta: Plausible analytics review
    href: /reviews/plausible/
  - id: fathom
    title: Fathom
    blurb: "Cookieless analytics with revenue on every plan, from $15 a month."
    cta: Fathom Analytics review
    href: /reviews/fathom-analytics/
  - id: datafast
    title: "DataFast, for channel revenue"
    blurb: "From $9 a month when the missing report is which channel paid. The button is an affiliate link."
    cta: "Visit DataFast"
    placement: ga4-review-datafast
    secondaryHref: /compare/datafast-vs-google-analytics/
    secondaryCta: DataFast vs GA4
honestyTitle: When free is not the whole decision
honesty: |
  Stay if Google Ads, an audience you already use, or a finished reporting habit is why the tag is there. A lighter tool can feel easier and still delete a report you depend on. Also stay if the gap is product behavior inside an app. That is a PostHog, Mixpanel, or Amplitude project. If you may leave the marketing setup, the alternatives page is the shortlist. This page is the product check.
faqs:
  - q: Is Google Analytics 4 worth it?
    a: "It is worth keeping when Google Ads or a report the team already opens is the reason the tag is installed. The standard product is free. It is a weak fit if nobody can finish the setup, if you want a cookieless one-page dashboard, or if you need replay and flags. The [Google Analytics alternatives](/alternatives/google-analytics/) page is the shortlist if you may leave. This page stays on whether to keep it."
  - q: Is GA4 free?
    a: "Standard Google Analytics 4 is free of charge. Google describes it as a free tool for understanding the customer journey, including for small businesses. Analytics 360 is a separate enterprise product. Check current pricing for 360. There is no monthly list price for the standard product."
  - q: Does Google Analytics 4 use cookies?
    a: "Yes. The standard web tag sets a first-party `_ga` cookie, kept for 2 years, to distinguish users. A second cookie, `_ga_` plus the container id, is kept for 2 years to persist session state. Linking the property to Google Ads adds further advertising cookies. The [cookieless guide](/guides/cookieless-analytics/) covers tools that start without that cookie."
  - q: When is PostHog the other product?
    a: "When the question is behavior inside the app, plus replay, flags, or experiments. PostHog's first million analytics events each month are free, then usage rates apply. The matchup is [PostHog vs Google Analytics](/compare/posthog-vs-google-analytics/). The [PostHog review](/reviews/posthog/) is that product."
  - q: Are the DataFast links affiliate links?
    a: "Yes. They use via=sortino. Google, PostHog, Plausible, and Fathom links on this page do not. The [disclosure](/affiliate-disclosure/) explains the commission."
related:
  - href: /alternatives/google-analytics/
    type: Alternatives
    title: Google Analytics alternatives
    description: The shortlist if you may leave, grouped by the report you need.
  - href: /compare/posthog-vs-google-analytics/
    type: Compare
    title: PostHog vs Google Analytics
    description: Free GA4 beside a product suite.
  - href: /compare/datafast-vs-google-analytics/
    type: Compare
    title: DataFast vs Google Analytics
    description: Channel revenue beside the free Google tag.
  - href: /reviews/posthog/
    type: Reviews
    title: PostHog review
    description: Events, replay, and flags, free inside a large allowance.
  - href: /guides/cookieless-analytics/
    type: Guides
    title: Cookieless analytics
    description: What changes when the analytics script sets no cookie.
sources:
  - label: Google Analytics
    href: https://marketingplatform.google.com/about/analytics/
  - label: GA4 cookie usage
    href: https://support.google.com/analytics/answer/11397207
---

Google Analytics 4 is the free analytics product in Google's advertising stack. It measures sites and apps, and it connects to Google's ad tools. A Google Analytics 4 review is useful when the open question is whether that free tag is the right one to keep. It is not a list of replacements. Details are as of 30 November 2026. There is no star rating.

Some links to DataFast are affiliate links. If you subscribe through one of them, MetricsPick may earn a commission at no extra cost to you. Links to Google are not affiliate links.

## What standard GA4 includes

Standard Google Analytics 4 is free of charge, including for small businesses, and it follows a customer journey across devices and platforms. The standard product has no monthly list price. Analytics 360 is a separate enterprise product. Check current pricing for 360. This review is about the free product.

The standard web tag uses cookies. It sets a first-party `_ga` cookie for 2 years to distinguish users, and a `_ga_` cookie plus the container id for 2 years to persist session state. When the property is linked to a Google Ads account, the tag sets additional cookies for ad measurement. If your site needs a consent banner for that tag, the banner is part of the setup even though the product fee is $0. The [cookieless guide](/guides/cookieless-analytics/) is the comparison with scripts that do not set that cookie.

GA4 does not include session replay, feature flags, or a one-page cookieless dashboard. Those are different products.

## Google Analytics 4 review: what you give up

You give up simplicity if the team never finishes the setup. The product is powerful, and an unused property still costs attention. You give up a cookieless default. You do not get a tool whose whole product is joining a payment to a channel, and you do not get a product suite.

[Plausible](/reviews/plausible/) is cookieless traffic from $9 a month, with revenue on the Business plan. [Fathom](/reviews/fathom-analytics/) is cookieless traffic from $15 a month, with revenue on every plan. [PostHog](/reviews/posthog/) is the suite, free for the first million analytics events, then usage-priced. The side-by-side with that suite is [PostHog vs Google Analytics](/compare/posthog-vs-google-analytics/).

[DataFast](https://datafa.st/) fits when the missing report is which channel brought a paying customer, from $9 a month at 10,000 events. It is one option for that report. It does not replace Google Ads reporting, and it does not replace PostHog. The comparison is [DataFast vs Google Analytics](/compare/datafast-vs-google-analytics/).

## Who should keep it

Keep GA4 if ads reporting, an audience you already use, or a habit the team has finished is why the tag is installed. Add a second tool when a specific report is still missing, and do not delete the tag until that second report is the one people open. Leave when nobody can name a report they use, and the consent story or the interface is the actual problem.

If you already know you may leave, the [Google Analytics alternatives](/alternatives/google-analytics/) page groups the other tools by the report they answer. Use that page for the shortlist. Use this Google Analytics 4 review to decide whether the free product is the one you should still be running.
