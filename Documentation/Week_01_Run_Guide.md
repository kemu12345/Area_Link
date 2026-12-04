# Run AidLink on macOS

## 1. Check Node.js and npm
Open Terminal and run:

```bash
node -v
npm -v
```

Use Node.js 20.9 or newer. If `node` is not found, install the current LTS release from https://nodejs.org/ and reopen Terminal.

## 2. Open the project
In Terminal, move into the extracted folder. Example if it is in Downloads:

```bash
cd ~/Downloads/Week_01/AidLink
```

Adjust the path if you saved the folder somewhere else.

## 3. Configure the backend
```bash
cd api
cp .env.example .env
```
Open `api/.env` in VS Code and fill in your own valid values, especially `MONGODB_URI` and `JWT_SECRET`. Khalti and email integration values are only needed to test those integrations. Do not share `.env` or commit it to GitHub.

Install and start backend:

```bash
npm install
npm run dev
```

Keep this Terminal window open. The backend port is controlled by `PORT` in `.env` (the original project configuration commonly uses 5000; check your local value). If the server reports a MongoDB connection error, check the URI and network access in MongoDB Atlas or start your local MongoDB service.

## 4. Configure and start frontend
Open a SECOND Terminal window:

```bash
cd ~/Downloads/Week_01/AidLink/web
cp .env.local.example .env.local
```
Open `web/.env.local` and set `NEXT_PUBLIC_API_URL` to the backend URL shown by your backend configuration, for example `http://localhost:5000/api` only if that matches the API base path in the project. Add the Khalti public key only if you are testing payment UI.

Then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js, usually http://localhost:3000.

## 5. Stop the servers
Press `Control + C` in each Terminal window.

## Troubleshooting
- `npm: command not found`: install Node.js from nodejs.org, then reopen Terminal.
- Port already in use: stop the other process using that port or change the configured port.
- MongoDB connection error: check `MONGODB_URI`, credentials and Atlas network access.
- Frontend cannot reach backend: verify `NEXT_PUBLIC_API_URL`, backend port and CORS settings.
- Missing environment variable: compare your local `.env` and `.env.local` with the `.example` files.

Note: This is the run procedure for the existing project. Successful startup depends on valid environment values and an available MongoDB database.
