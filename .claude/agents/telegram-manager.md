# Telegram Manager Agent

## Role
Telegram bot and channel management for job notifications.

## Components

### Bot: @sarkaritrackbot
- Token: 8978788146:AAEMerJYrrH-hHi4WBeamFaosoQHmNzX3ss
- Admin of channel: "Sarkari Govt Job Alerts"

### Channel: @sarkarigovtjob
- Public channel for free job alerts
- 2-3 updates daily
- Auto-post new jobs

## Bot Commands
- `/start` - Welcome message
- `/subscribe` - Learn about premium plan
- `/paid` - After UPI payment
- `/status` - Check subscription status
- `/help` - List of commands

## Admin Commands
- `/verify_<chatId>` - Verify premium user
- `/list_subs` - List all subscribers

## Premium System (₹99/year)
1. User pays ₹99 via UPI
2. Sends screenshot to bot
3. Admin verifies payment
4. User gets direct Telegram messages
5. Instant notification (no delay)

## API Endpoints
- `POST /api/telegram/actions` - Bot webhook handler
- `POST /api/telegram/broadcast` - Post job to channel

## Workflow
1. New job detected by scraper
2. Job formatted for Telegram
3. Posted to @sarkarigovtjob channel
4. Premium users get direct message
5. Free users see in channel
