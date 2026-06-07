# Sarkari Govt Job — CLAUDE.md

## Project Overview
India's fastest sarkari job notification platform. Real-time government job alerts, admit card notifications, and results.

- **URL**: https://sarkarigovtjob.online
- **GitHub**: https://github.com/aaryanjain1201-debug/sarkari-job-track
- **Built by**: Arihant Jain (Dream Animation Studio)
- **Stack**: Next.js 16, Vercel, Cheerio, Supabase (optional)
- **Telegram Bot**: @sarkaritrackbot
- **Channel**: @sarkarigovtjob

## Quick Reference
- Jobs are stored in `src/data/seed.ts` (173+ jobs)
- Scraping uses Cheerio only (no Puppeteer)
- Deploy: `git push origin main` → Vercel auto-deploys
- Admin panel: `/admin` (password: `sarkariadmin2026`)
- Analytics: `/admin/analytics`

## MCP Tools Available
- `memory_store` / `memory_search` - Store and retrieve job data
- `swarm_init` - Initialize agent swarm
- `agent_spawn` - Spawn specialized agents
- `hooks_route` - Set up automated triggers

## Agent Teams
- **Job Scraper**: Scrapes new jobs from government websites
- **Social Poster**: Posts jobs to Telegram, Twitter, Bluesky, Facebook
- **Email Marketer**: Sends job alerts via Brevo (300/day free)
- **SEO Optimizer**: Manages search visibility and AI optimization
- **Telegram Manager**: Handles bot commands and premium subscriptions

## Marketing Channels (Free)
| Platform | Cost | Limit |
|----------|------|-------|
| Telegram | Free | Unlimited |
| Twitter/X | Free | 1,500/month |
| Bluesky | Free | Unlimited |
| Facebook | Free | Unlimited |
| Brevo Email | Free | 300/day |

## Key Files
- `src/data/seed.ts` - All 173+ job listings
- `src/lib/telegram.ts` - Telegram bot integration
- `src/lib/email.ts` - Brevo email integration
- `src/lib/social.ts` - Social media auto-poster
- `src/lib/analytics.ts` - Pageview tracking
- `src/app/api/` - API routes
- `public/llms.txt` - AI search discovery

## Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=optional
NEXT_PUBLIC_SUPABASE_ANON_KEY=optional
BREVO_API_KEY=xxx
TWITTER_BEARER_TOKEN=xxx
BLUESKY_USERNAME=xxx
BLUESKY_PASSWORD=xxx
FACEBOOK_PAGE_TOKEN=xxx
FACEBOOK_PAGE_ID=xxx
TELEGRAM_BOT_TOKEN=8978788146:AAEMerJYrrH-hHi4WBeamFaosoQHmNzX3ss
TELEGRAM_CHANNEL_ID=-1003988478528
ADMIN_SECRET=sarkariadmin2026
NEXT_PUBLIC_ADSENSE_PUBLISHER_ID=ca-pub-9750885882313891
```

## Conventions
- Dark mode only (#0A1628 theme)
- All API routes use seed data as fallback
- Vercel CLI needs `--scope aaryanjain1201-7287s-projects`
- Never commit secrets to git
- Use `force-static` for static pages
- Use `revalidate: 3600` for dynamic pages
