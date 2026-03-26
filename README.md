# CareerBridge Job Board

CareerBridge is a full-stack job board demo built with React, Node.js, Express, and PostgreSQL. Employers can create accounts, publish openings, and review activity from their dashboard. Candidates can browse jobs, filter results, maintain a profile, and submit applications with resume uploads.

## Features

- Public home page with a hero search and featured jobs
- Job listings page with search and filter controls
- Job detail page with company and role information
- Role-based authentication for employers and candidates
- Employer dashboard for posting and managing jobs
- Candidate dashboard for profile management and application tracking
- Resume upload flow for job applications
- Email notification hooks for application confirmations and status updates
- Responsive UI optimized for desktop, tablet, and mobile screens

## Tech Stack

- Frontend: React, Vite, React Router, Axios
- Backend: Node.js, Express, PostgreSQL, JWT, Multer, Nodemailer
- Database: PostgreSQL schema and seed script included in `server/sql`

## Project Structure

```text
client/   React application
server/   Express API and PostgreSQL integration
```

## Local Setup

1. Install Node.js 20+ and PostgreSQL 15+.
2. Create a PostgreSQL database, for example `careerbridge`.
3. Copy `server/.env.example` to `server/.env` and update the values.
4. Optionally copy `client/.env.example` to `client/.env` if the frontend will call a non-default API URL.
5. Install dependencies from the repository root:

   ```bash
   npm install
   ```

6. Run the schema and seed scripts against PostgreSQL:

   ```bash
   psql -d careerbridge -f server/sql/schema.sql
   psql -d careerbridge -f server/sql/seed.sql
   ```

7. Start the backend and frontend together:

   ```bash
   npm run dev
   ```

## Demo Accounts

- Employer: `employer@careerbridge.demo` / `Password123!`
- Candidate: `candidate@careerbridge.demo` / `Password123!`

## Environment Notes

- Resume uploads are saved to `server/uploads`.
- Email notifications use SMTP when configured. If SMTP credentials are not supplied, the server logs notification payloads instead.
- Set `VITE_API_URL` in `client/.env` when deploying the frontend separately from the backend.

## Deployment Notes

This repository is structured for a free-hosting split deployment:

- Frontend: Netlify or GitHub Pages
- Backend: Render, Railway, Fly.io, or Heroku-compatible Node hosting
- Database: Neon, Supabase Postgres, Render Postgres, or ElephantSQL-compatible PostgreSQL

Deployment steps and environment variables are summarized in `DEPLOYMENT.md`.
