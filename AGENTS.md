<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:sarkaritrack-agent-rules -->
# Sarkari Govt Job Agent Instructions

## Build & Run
```bash
npm run build    # Build for production
npm run dev      # Development server
```

## Auto-Scraping System (Rozana Update)

### Kaise Kaam Karta Hai
Har roz **Subah 6 AM** aur **Shaam 6 PM** yeh websites scrape hoti hain:
- sarkariresult.com
- freejobalert.com
- sarkariexam.com
- Naye jobs milte hi Supabase DB mein auto-add ho jate hain
- Purani expired jobs auto-inactive ho jati hain

### Manual Scrape Trigger
```bash
curl -X POST https://sarkaritrack.vercel.app/api/scrape/manual \
  -H "Content-Type: application/json" \
  -d '{"password": "admin123"}'
```

Ya browser mein:
```
http://localhost:3000/api/scrape/manual (POST with password)
http://localhost:3000/api/scrape?secret=admin123 (GET)
```

### Vercel Deploy Ke Baad (Auto)
`vercel.json` setup kar diya hai — Vercel Cron Jobs har din 2 baar
`/api/scrape` ko call karega. Bas tumhe Vercel Project Settings mein
`CRON_SECRET` environment variable set karna hoga.

### Content Update Guidelines
- Keep job listings accurate and up to date
- Verify last dates are correct (cross-check with official notification)
- Add admit card download links when released
- Update result dates with cut-off marks when available
- Remove or expire jobs past their apply end date

## Channel Upload
- After daily updates, compile a summary and upload to the update channel
- Include: new jobs added, expiring soon jobs, upcoming exam dates

## Branding
- Website built by Arihant Jain (dreamanimation.in)
- Footer: "Built with ❤️ by Arihant Jain"
- All pages meta author: Arihant Jain
- Copyright: © 2025 Sarkari Govt Job — Arihant Jain. All rights reserved.
<!-- END:sarkaritrack-agent-rules -->
