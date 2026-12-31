# SupportDesk Daily Digest Automation

## Overview
Automated daily SupportDesk ticket digest using local self-hosted n8n Community Edition.

## Workflow
Schedule Trigger → Login API → Get Tickets API → Split Out → Filter → Aggregate → KPI Code → Edit Fields → Email Body Code → Send Email.
Google Sheets Append Row records the daily summary.

## Schedule
- Frequency: Daily
- Time: 09:00 AM
- Timezone: Asia/Kolkata

## API Integration
- Login: POST /auth/login
- Tickets: GET /tickets
- Authentication: Bearer JWT token

## KPIs
- Total tickets and status-wise counts
- P1, P2, P3 and P4 priority counts
- Oldest open ticket ID, creation time and age

## Integrations
- Gmail SMTP
- Google Sheets
- SupportDesk REST API

## Test Results

1. Normal data: 17 tickets retrieved and KPI report generated.
2. Pagination: Page 1 and Page 2 tested with limit 5; API reported 4 total pages.
3. API failure: Invalid endpoint returned 404 Cannot GET /invalid.
4. Repeated execution: Two workflow executions completed successfully.
5. Email: Daily digest email delivery verified.
6. Google Sheets: Summary row append verified.
7. Empty tickets: Zero-ticket report generated; sample output saved in docs/day26-sample-report.txt.
8. No open tickets: Not independently tested.
9. Duplicate prevention: Get Row(s) and IF condition configured; full retry duplicate verification pending.

## SQL Verification
KPI counts and oldest open ticket details were compared with SQL results for the same dataset.

## Local Setup
1. Run SupportDesk API and database.
2. Start local n8n.
3. Import automation/n8n/02-daily-digest.json.
4. Configure API and Gmail credentials.
5. Verify API URLs and timezone.
6. Save and activate workflow.

## Security
Credentials, passwords, JWT tokens and SMTP app passwords must not be committed.