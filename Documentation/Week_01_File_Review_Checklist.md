# Week 1 – Files to Review

Open these files in VS Code and understand their purpose. Do not edit them unless you find a real issue and understand the change.

## Project overview
- `README.md` – project purpose, features, technology stack and setup notes.

## Frontend (Next.js)
- `web/package.json` – frontend dependencies and run scripts.
- `web/src/app/page.js` – main landing page.
- `web/src/app/layout.js` – root application layout.
- `web/src/app/globals.css` – global styling.
- `web/src/hooks/useAuth.js` – frontend authentication hook.
- `web/src/lib/axios.js` and `web/src/lib/api.js` – API communication helpers.
- `web/src/app/donor/` – donor pages.
- `web/src/app/ngo/` – NGO pages.
- `web/src/app/admin/` – administrator pages.

## Backend (Express)
- `api/package.json` – backend dependencies and run scripts.
- `api/server.js` – Express server setup and route registration.
- `api/src/config/database.js` – MongoDB connection.
- `api/src/routes/` – API route definitions.
- `api/src/controllers/` – request handling logic.
- `api/src/models/` – Mongoose data models.
- `api/src/middleware/auth.js` – authentication middleware.

## Main data models to inspect
- `api/src/models/User.js`
- `api/src/models/Campaign.js`
- `api/src/models/Donation.js`
- `api/src/models/ImpactPost.js`
- `api/src/models/Notification.js`

## What to capture as evidence
1. VS Code Explorer showing the project folders.
2. README and package files open in VS Code.
3. Backend running in Terminal.
4. Frontend running in browser.
5. Existing donor, NGO and admin pages (where login/configuration allows).
