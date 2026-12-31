# SupportDesk
SupportDesk is a full-stack ticket management application built with TypeScript, React, Node.js, Express, PostgreSQL, and Docker.
It provides role-based dashboards for Customers, Agents, and Admins to manage support tickets.
## Features
- Customer, Agent, and Admin role-based access
- Support ticket creation and management
- Ticket status and priority management
- Comments and ticket updates
- AI-powered ticket assistance
- Input validation and error handling
- Automated API testing
- Docker containerization
- GitHub Actions CI workflow
## Technology Stack
- Frontend: React, TypeScript, Vite
- Backend: Node.js, Express, TypeScript
- Database: PostgreSQL
- ORM: Prisma
- Containerization: Docker, Docker Compose
- Web Server: Nginx
- CI/CD: GitHub Actions
## Project Setup
### Prerequisites
Install the following tools:
- Node.js 24
- npm
- Docker Desktop
- Git
### Install Dependencies
```bash
npm install
npm install --prefix apps/web
```
### Environment Configuration
Create a local `.env` file in the project root.
Configure the following variables:
```env
POSTGRES_USER=supportdesk_user
POSTGRES_PASSWORD=your_local_password
POSTGRES_DB=supportdesk
DATABASE_URL=postgresql://supportdesk_user:your_local_password@localhost:5432/supportdesk
JWT_SECRET=your_secret_at_least_32_characters
JWT_EXPIRES_IN=24h
PORT=3000
GEMINI_API_KEY=
```
The frontend uses `VITE_API_BASE_URL` to configure the API endpoint.
Never commit `.env` files or real credentials to GitHub.
## Docker Containerization
SupportDesk uses Docker Compose to run three services:
1. **PostgreSQL:** Database service.
2. **API:** Backend Node.js application.
3. **Web:** React frontend served through Nginx.
### Docker Architecture
```text
             Browser
                |
                v
        Web Container
          Nginx :80
                |
                v
         API Container
             :3000
                |
                v
       PostgreSQL Container
             :5432
```
### Build Docker Images
From the project root:
```bash
docker compose build
```
Build only the frontend:
```bash
docker compose build web
```
### Start Containers
```bash
docker compose up -d
```
### Check Container Status
```bash
docker compose ps
```
The API and database containers include health checks.
### Access the Application
| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:3000 |
| API Health Check | http://localhost:3000/health |
| PostgreSQL | localhost:5432 |
### View Container Logs
```bash
docker compose logs
```
For a specific service:
```bash
docker compose logs api
docker compose logs web
docker compose logs db
```
### Stop Containers
```bash
docker compose down
```
The PostgreSQL named volume is retained when containers are stopped this way.
**Important:** Do not use `docker compose down -v` unless you intentionally want to delete the database volume and its stored data.
### Database Persistence
PostgreSQL uses a named Docker volume called `postgres_data`.
This allows database records to remain available after containers are restarted or recreated, as long as the volume is retained.
### Docker Security
- Environment variables are supplied at runtime.
- Real credentials are not stored in Dockerfiles.
- `.dockerignore` excludes unnecessary files from Docker build contexts.
- `.gitignore` protects local environment and Docker-related files.
- The API runtime container uses a non-root user.
## Build
Build the root project:
```bash
npm run build
```
Build the frontend:
```bash
npm --prefix apps/web run build
```
## Run Tests
```bash
npm test
```
## GitHub Actions CI
The GitHub Actions workflow is located at:
`.github/workflows/ci.yml`
It automatically verifies:
- Dependency installation
- Prisma Client generation
- Backend build and type-check
- Frontend build and type-check
- API Docker image build
- Web Docker image build
Docker images are built for verification only and are not pushed to Docker Hub by this workflow.
## Project Structure
- `apps/api/` â€” Backend API
- `apps/web/` â€” React frontend
- `prisma/` â€” Prisma database schema
- `docs/` â€” Project documentation
- `.github/workflows/` â€” GitHub Actions workflow
- `Dockerfile` â€” Backend Dockerfile
- `docker-compose.yml` â€” Multi-container configuration
- `.dockerignore` â€” Backend Docker build exclusions
- `apps/web/Dockerfile` â€” Frontend Dockerfile
- `apps/web/.dockerignore` â€” Frontend Docker build exclusions
## Purpose
This project demonstrates full-stack application development, role-based ticket management, AI integration, API testing, Docker containerization, database persistence, and GitHub Actions CI automation.
## Day 25 â€“ n8n Workflow Automation
### Overview
This section demonstrates workflow automation using self-hosted n8n Community Edition integrated with the SupportDesk application.
### n8n Setup
- Platform: Self-hosted n8n Community Edition
- Environment: Local Docker
- n8n Editor: http://localhost:5678
- SupportDesk API: http://localhost:3000
### Workflows Created
**1. Ticket Notification Workflow**
- Webhook trigger receives ticket data.
- Edit Fields transforms incoming data.
- IF nodes validate ticket ID and route tickets based on priority.
- P1 and P2 tickets follow urgent notification paths.
- P3 and P4 tickets follow standard notification paths.
- Invalid ticket IDs are handled separately.
- API failure handling branch is configured.
**2. SupportDesk Basic Workflow**
- Manual Trigger starts the workflow.
- Edit Fields transforms sample ticket data.
- IF node checks ticket priority.
- True branch: Urgent Output.
- False branch: Standard Output.
### Webhook Configuration
Production webhook endpoint:
`http://localhost:5678/webhook/supportdesk-ticket`
Internal Docker webhook endpoint used by the API:
`http://n8n:5678/webhook/supportdesk-ticket`
### Test Scenarios
| Scenario | Expected Result | Status |
|---|---|---|
| P1 Priority | Urgent routing | Passed |
| P2 Priority | Urgent routing | Passed |
| P3 Priority | Standard routing | Passed |
| P4 Priority | Standard routing | Passed |
| Missing Ticket ID | Invalid ticket handling | Passed |
| API Failure | Failure handler execution | Passed |
### Workflow Exports
- `basic-workflow.json`
- Ticket Notification Workflow JSON export
### Important Notes
- Notifications are simulated through workflow output; no real email or SMS is sent.
- Synthetic test data is used.
- API failure handling is configured, but its actual execution must be verified.
- Credentials and secrets must not be committed to GitHub.
- n8n runs locally using the Community Edition.

## Day 26 â€” Daily Digest Automation

- Built an automated daily SupportDesk digest using self-hosted n8n.
- Integrated SupportDesk REST API for ticket data.
- Generated ticket KPIs and oldest open ticket details.
- Integrated Gmail for daily digest email delivery.
- Integrated Google Sheets for report storage.
- Configured daily execution at 09:00 AM IST.
- Tested pagination, API failure and repeated execution.
- Exported workflow: `automation/n8n/02-daily-digest.json`

Detailed documentation:
- [Daily Digest Documentation](docs/day26-daily-digest.md)
- [Day 26 EOD Report](docs/day26-eod.md)
- [Sample Report](docs/day26-sample-report.txt)