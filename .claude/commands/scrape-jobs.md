# Job Scraper Command
Triggers automated job scraping from government websites.

Usage: /scrape-jobs

Workflow:
1. Fetch latest notifications from sarkariresult.com, freejobalert.com, sarkariexam.com
2. Parse job details using Cheerio
3. Add new jobs to seed data
4. Post to Telegram channel
5. Send email alerts to subscribers

Output: { newJobs: number, updatedJobs: number, expiredJobs: number }
