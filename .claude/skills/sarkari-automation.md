# Sarkari Job Automation Skill

## Description
Automated government job notification management — scraping, broadcasting, email alerts, and SEO optimization.

## Workflow
1. **Scrape**: Fetch new jobs from government websites
2. **Store**: Add to seed database
3. **Broadcast**: Post to Telegram, Twitter, Bluesky, Facebook
4. **Email**: Send alerts to subscribers via Brevo
5. **SEO**: Optimize for search and AI visibility

## Commands
- `/scrape-jobs` - Trigger job scraping
- `/broadcast-job <slug>` - Broadcast job to all platforms
- `/seo-check` - Analyze SEO status
- `/analytics` - View traffic analytics

## API Endpoints
- `GET /api/jobs` - List all jobs
- `POST /api/subscribe` - Subscribe to email alerts
- `POST /api/telegram/broadcast` - Broadcast to all platforms
- `GET /api/analytics` - Get analytics data

## Memory Keys
- `sarkari:jobs` - All job listings
- `sarkari:subscribers` - Email subscribers
- `sarkari:analytics` - Pageview data
- `sarkari:scrape-history` - Last scrape timestamps
