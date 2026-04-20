<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog analytics into this Next.js 16.2.4 App Router project (Dev Event Hub). Here is a summary of all changes made:

- **`instrumentation-client.ts`** (new): Initializes PostHog client-side using the `instrumentation-client` pattern recommended for Next.js 15.3+. Configured with a reverse proxy path (`/ingest`), EU UI host, exception capture enabled, and debug mode in development.
- **`lib/posthog-server.ts`** (new): Singleton server-side PostHog client using `posthog-node`, configured for immediate flushing (`flushAt: 1`, `flushInterval: 0`) suitable for Next.js serverless functions.
- **`next.config.ts`** (updated): Added reverse proxy rewrites routing `/ingest/*` to `eu.i.posthog.com` to reduce ad-blocker interference. Also added `skipTrailingSlashRedirect: true`.
- **`components/ExploreBtn.tsx`** (updated): Added `explore_events_clicked` capture when the hero CTA button is clicked.
- **`components/EventCard.tsx`** (updated): Added `'use client'` directive and `event_card_clicked` capture with event metadata (title, slug, location, date) when an event card is clicked.
- **`components/NavBar.tsx`** (updated): Added `'use client'` directive and `nav_link_clicked` capture with a `label` property on each navigation link.
- **`.env.local`** (created): PostHog public token and EU host stored as environment variables.

| Event | Description | File |
|-------|-------------|------|
| `explore_events_clicked` | User clicks the 'Explore Events' button on the home page hero section (top of conversion funnel) | `components/ExploreBtn.tsx` |
| `event_card_clicked` | User clicks on an event card to view details; captures event title, slug, location, and date | `components/EventCard.tsx` |
| `nav_link_clicked` | User clicks a navigation link in the NavBar; captures the link label | `components/NavBar.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- **Dashboard**: [Analytics basics](https://eu.posthog.com/project/162497/dashboard/631082)
- **Insight**: [Explore Events Clicks - Daily Trend](https://eu.posthog.com/project/162497/insights/0PJ3T8Um)
- **Insight**: [Event Card Clicks by Event](https://eu.posthog.com/project/162497/insights/2OPUPLNs)
- **Insight**: [Event Discovery Funnel](https://eu.posthog.com/project/162497/insights/SxJXEy8S) — tracks conversion from hero CTA to event card click
- **Insight**: [Nav Link Clicks by Destination](https://eu.posthog.com/project/162497/insights/RC6V7jxx)
- **Insight**: [Overall Event Engagement Trend](https://eu.posthog.com/project/162497/insights/JT1a2Sm4)

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
