# Deployment Guide

## Suggested Demo Hosting

- Frontend: Netlify
- Backend API: Render Web Service
- Database: Neon PostgreSQL

## Frontend Build Settings

- Base directory: `client`
- Build command: `npm run build`
- Publish directory: `dist`
- Environment variable: `VITE_API_URL=https://your-api-domain.example.com/api`

## Backend Build Settings

- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`

## Backend Environment Variables

- `PORT=5000`
- `NODE_ENV=production`
- `DATABASE_URL=postgresql://...`
- `JWT_SECRET=change-me`
- `CLIENT_URL=https://your-frontend-domain.example.com`
- `SMTP_HOST=`
- `SMTP_PORT=587`
- `SMTP_USER=`
- `SMTP_PASS=`
- `MAIL_FROM=no-reply@careerbridge.demo`
- `DB_SSL=true`

## Git Hosting

The repository can be pushed to GitLab, GitHub, or any Git provider. No provider-specific code is required.
