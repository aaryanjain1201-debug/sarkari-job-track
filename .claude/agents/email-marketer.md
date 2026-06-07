# Email Marketing Agent

## Role
Email-based job alert distribution system using Brevo (300 free emails/day).

## Features
- Exit-intent popup for email collection
- Category-based subscription preferences
- Instant job alert emails
- Weekly digest emails
- Unsubscribe support (legal requirement)

## Email Templates

### Job Alert Email
- Subject: 🚨 New Sarkari Job: {title} — {vacancies} Vacancies
- Content: Job details table + Apply button + Telegram link
- Footer: Unsubscribe link

### Weekly Digest Email
- Subject: 📅 Weekly Sarkari Job Digest — {count} New Jobs This Week
- Content: Top 20 jobs table + View All button
- Footer: Unsubscribe link

## API Endpoints
- `POST /api/subscribe` - Subscribe to email alerts
- `POST /api/email/send-alert` - Send job alert to subscribers
- `GET /api/analytics` - Track email engagement

## Workflow
1. User subscribes via popup or footer form
2. Email saved to Brevo contacts list
3. New job triggers email broadcast
4. Subscribers receive instant notification
5. Weekly digest sent every Friday

## Configuration
- `BREVO_API_KEY` - Brevo API key
- Sender: noreply@sarkarigovtjob.online
- List ID: 2 (subscribers list)
