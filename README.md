# Talent_AI ??

AI-Powered Job Matching & Intelligent Hiring Platform.

## Overview
Talent_AI connects job seekers and employers through intelligent
job recommendations, resume analysis, and candidate matching.

## Technology Stack
- React.js
- Node.js
- Express.js
- MongoDB
- Python AI Engine

## Main Modules
- Candidate Management
- Employer Management
- Job Posting
- Job Applications
- AI Resume Analysis
- Intelligent Job Matching
- Admin Dashboard

## Project Status
Under Development.

## Developer
Zia Ur Rehman

## Local Development

The Express API stores users, recruiters, and jobs in MongoDB. Start MongoDB
with Docker Compose from the repository root; its database files persist in
`server/data/mongodb`:

```powershell
docker compose up -d mongodb
```

In `server`, copy `.env.example` to `.env`, set a unique `JWT_SECRET`, then
install dependencies and start the API:

```powershell
cd server
npm install
npm run dev
```

In another terminal, start the client:

```powershell
cd client
npm install
npm run dev
```

The client uses the Vite `/api` proxy to reach the local API at port 5000.
When the database has no accounts, the first account created through Register
becomes the platform admin. After that, candidates and recruiters can register;
both account types must be approved by an admin before they can sign in. Admins
can approve candidates from Users and recruiters from Recruiters. The optional
`npm run seed:admin` command can still create an admin directly from the
`ADMIN_EMAIL` and `ADMIN_PASSWORD` values in `server/.env`.
