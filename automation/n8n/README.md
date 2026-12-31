# SupportDesk Daily Digest Automation

## Overview
Automated daily SupportDesk ticket digest using self-hosted n8n Community Edition.

## Workflow
Schedule Trigger → Login API → Get Tickets API → Split Out → Filter → Aggregate → KPI Code → Edit Fields → Google Sheets → Email.

## Schedule
Daily at 09:00 AM (Asia/Kolkata).

## KPIs
- Total tickets
- Open, in-progress, waiting, resolved and closed tickets
- P1, P2, P3 and P4 priority counts
- Oldest open ticket ID, creation time and age

## Integrations
- SupportDesk REST API
- Google Sheets
- Email

## Testing
- Pagination: page 1 and page 2 tested with limit 5.
- API failure: invalid endpoint returned 404.
- Repeated execution: two successful executions.
- Google Sheets append and email delivery verified.

## Export
Workflow JSON: automation/n8n/02-daily-digest.json

## Notes
Workflow runs locally using self-hosted n8n Community Edition.
Credentials and secrets must be configured separately and must not be committed.
