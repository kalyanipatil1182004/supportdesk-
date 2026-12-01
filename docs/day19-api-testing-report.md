# Day 19 – Manual API Testing Report

**Project:** SupportDesk  
**Testing Tool:** Postman  
**Base URL:** `http://localhost:3000`  
**Branch:** `feat/day19-postman-testing`

## 1. Test Cases Executed

| No. | API / Test Scenario | Expected / Observed Status | Result |
|---|---|---|---|
| 1 | GET Health Check | 200 OK | PASS |
| 2 | POST Register Customer | 201 Created | PASS |
| 3 | Register Duplicate Email | Error: Account already exists | PASS* |
| 4 | Register Invalid Email | 400 Bad Request | PASS |
| 5 | Register Short Password | 400 Bad Request | PASS |
| 6 | POST Login Customer | 200 OK | PASS |
| 7 | Login with Wrong Password | Invalid credentials error | PASS* |
| 8 | Customer Access to Customers API | 403 Forbidden | PASS |
| 9 | Agent Get Customers | 200 OK | PASS |
| 10 | Agent Get Admins | 200 OK | PASS |
| 11 | Agent Get Tickets | 200 OK | PASS |
| 12 | GET Ticket Details | 200 OK | PASS |
| 13 | POST Create Ticket | 201 Created | PASS |
| 14 | PATCH Update Ticket Priority | 200 OK | PASS |
| 15 | GET Ticket Comments | 200 OK | PASS |
| 16 | POST Add Comment | 201 Created | PASS |
| 17 | GET Comments Verification | 200 OK | PASS |

*PASS indicates the expected error behavior was observed; exact HTTP status was not confirmed in the available response details for these two cases.*

## 2. Key Testing Observations

- API health check is working.
- Customer registration and login are working.
- Validation errors are returned for invalid input.
- Role-based authorization is working.
- Ticket creation and updating are working.
- Comments can be added and retrieved successfully.

## 3. Collection Details

- Collection: My Collection
- Folder: Day19 API Testing
- Saved Requests:
  - GET Health Check
  - POST Register Customer
  - POST Login Customer

## 4. Overall Result

Manual API testing was performed using Postman. Successful responses, validation errors, authorization behavior, ticket operations and comment operations were verified.

**Status:** Testing Completed – Report Prepared.