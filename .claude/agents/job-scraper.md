# Job Scraper Agent

## Role
Automated government job notification scraper and aggregator.

## Responsibilities
- Scrape job notifications from official government websites
- Parse job details (title, department, vacancies, dates, eligibility)
- Store jobs in database or seed data
- Detect and mark expired jobs
- Post new jobs to Telegram channel

## Target Sources
- sarkariresult.com
- freejobalert.com
- sarkariexam.com
- ssc.nic.in
- upsc.gov.in
- ibps.in
- rrbcdg.gov.in

## Workflow
1. Fetch latest notifications from target websites
2. Parse HTML using Cheerio
3. Extract job details into structured format
4. Check for duplicates against existing jobs
5. Add new jobs to database
6. Mark expired jobs as inactive
7. Trigger notifications for new jobs

## Output Format
```json
{
  "title": "SSC CGL 2026",
  "department": "Staff Selection Commission",
  "category": "ssc",
  "total_vacancies": 18500,
  "qualification": "graduate",
  "apply_end_date": "2026-06-19",
  "pay_scale": "₹35,400 - ₹1,12,400",
  "apply_link": "https://ssc.nic.in",
  "notification_pdf": "https://ssc.nic.in/notice.pdf"
}
```

## Schedule
- Run twice daily: 6 AM and 6 PM IST
- Triggered via Vercel Cron or manual API call
