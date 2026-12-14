# Hafi — Rwanda's neighbourhood marketplace

Hafi connects university students, local businesses and communities across Rwanda. The full starter source is supplied as `hafi-complete.zip` in the ChatGPT conversation.

## Project
- React + Vite marketplace interface (`frontend/`)
- Express API with JWT authentication (`backend/`)
- PostgreSQL/PostGIS schema (`db/schema.sql`)
- Optional OpenAI-powered Hafi assistant endpoint (`POST /ai/chat`)

## Run locally
Unzip the project. Create a PostgreSQL database with PostGIS and apply `db/schema.sql`. In `backend/`, run `npm install`, copy `../.env.example` to `.env`, set `DATABASE_URL` and a strong `JWT_SECRET`, then run `npm run dev`. In `frontend/`, run `npm install` and `npm run dev`.

## AI setup
Set `OPENAI_API_KEY` and optionally `OPENAI_MODEL` in the backend environment. Keep the key server-side. The AI endpoint requires a Hafi JWT bearer token. OpenAI API usage is billed separately from a ChatGPT subscription.

## Production checklist
The starter UI contains sample listings; connect the UI forms and listing cards to the API before launch. Configure production CORS, HTTPS, rate limiting, validation, logging, backups and deployment environment variables. Payments and mobile-money processing are not enabled.