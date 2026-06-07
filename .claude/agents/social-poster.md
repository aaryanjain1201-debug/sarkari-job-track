# Social Media Poster Agent

## Role
Automated social media content distribution for government job notifications.

## Platforms
- **Telegram**: @sarkarigovtjob channel (auto-post new jobs)
- **Twitter/X**: @sarkarigovtjob (1500 posts/month free)
- **Bluesky**: @sarkarigovtjob.bsky.social (unlimited)
- **Facebook**: Sarkari Govt Job page (unlimited)

## Responsibilities
- Format job posts for each platform
- Auto-post when new job is added
- Schedule posts for optimal timing
- Track engagement metrics
- Handle rate limits

## Post Format (Twitter/X)
```
🚨 SSC CGL 2026

🏛 Staff Selection Commission
👥 18,500 Vacancies
📅 Last Date: June 19
💰 Salary: ₹35,400 - ₹1,12,400

🔗 https://sarkarigovtjob.online/job/ssc-cgl-2026

#SarkariJob #GovernmentJobs #SSCCGL
```

## Post Format (Telegram)
```
🚨 NEW SARKARI JOB ALERT

<b>SSC CGL 2026</b>
<b>Department:</b> Staff Selection Commission
<b>Vacancies:</b> 18,500
<b>Last Date:</b> June 19, 2026

<a href="https://sarkarigovtjob.online/job/ssc-cgl-2026">🔗 Apply Now</a>

🌐 Track all jobs: sarkarigovtjob.online
```

## API Endpoints
- `POST /api/social/broadcast` - Post job to all platforms
- `POST /api/telegram/broadcast` - Post to Telegram channel
