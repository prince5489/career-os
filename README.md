# career-os
AI-powered career preparation platform featuring mock interviews, real-time voice practice, ATS resume analysis, and personalized feedback. Built with React and Vite.

## Local setup

Run `npm ci`, copy `.env.example` to `.env`, then run `npm run dev`.
For resume review, set `VITE_REVIEW_API_URL` to the trusted review service's base URL before starting or building the app. The app sends submitted resumes to its `/review/pdf` and `/review/text` endpoints.

Vite exposes all `VITE_` values in the browser. Keep private keys on the server.
Authentication is simulated. Use demo data only.

Run `npm run build` for a production build.
