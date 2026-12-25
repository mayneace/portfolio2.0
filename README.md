# MayneTech Portfolio

A full-stack developer portfolio built with React, TypeScript, Vite, and Express. The client presents projects and contact information; the server provides project data and stores contact submissions in MongoDB, with email notifications sent through Brevo.

## Features

- Responsive portfolio with Hero, About, Services, Skills, Projects, Contact, and Footer sections.
- Project cards with loading and error states, technology and industry labels, external links, and an image dialog.
- Contact form with client- and server-side validation, MongoDB persistence, and email notifications.
- Reusable UI components, social links, route-level error handling, and SEO metadata.
- Express API with CORS, security headers, compression, request logging, health checks, and rate limits.

## Client UI progress

### Hero

- Uses the desktop reference-inspired headline, portrait, intro, project link, and metadata layout while retaining the mobile flow.
- Uses the shared, subtle grid-and-dot background and a portrait image.
- Shows a scroll cue on larger screens that fades after scrolling.

### About me

- Presents the developer biography beside a profile image on desktop and stacks them on mobile, with the contact CTA centered below.
- Includes a continuously moving tech-stack badge strip with an accessible pause/resume control.
- Reuses the subtle decorative background used by the Hero.

### Contact

- Provides a responsive, controlled form for name, email, optional website, and message, using shared UI controls.
- Validates fields before sending, displays field-level errors, and includes icon-free reusable contact links.
- Shows sending, slow-connection, success, and error feedback while submitting through the API.

### Footer

- Includes the portfolio logo, section and social links, and a faded portrait.
- Shows a working back-to-top control after the Hero section leaves view.

## Repository layout

```text
portfolio-client/   React + TypeScript frontend
portfolio-server/   Express + TypeScript API
```

The client and server are separate npm projects. Install dependencies and run scripts from the corresponding directory.

## Requirements

- Node.js and npm
- MongoDB connection string
- Brevo API key and a verified sender email to deliver contact notifications

## Local development

Run the frontend and backend in separate terminals.

### 1. Start the server

```powershell
cd portfolio-server
npm install
Copy-Item .env.example .env
npm run dev
```

Fill in the required values in `portfolio-server/.env` before starting the server. It connects to MongoDB before listening; the default port is `3805`.

### 2. Start the client

```powershell
cd portfolio-client
npm install
Copy-Item .env.example .env
npm run dev
```

The Vite development server uses port `5173` by default. If Vite selects a different port, update `CLIENT_URL` in the server environment to match.

## Environment variables

### Client (`portfolio-client/.env`)

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_API_URL` | No | Backend origin, without a trailing slash. Defaults to `http://localhost:3805`. |
| `VITE_CLOUDINARY_CLOUD_NAME` | No | Cloudinary cloud name used when project images are specified as public IDs. |
| `VITE_SITE_URL` | Recommended in production | Public site origin used to generate absolute SEO and share-preview URLs. |

### Server (`portfolio-server/.env`)

| Variable | Required | Purpose |
| --- | --- | --- |
| `NODE_ENV` | No | `development`, `production`, or `test`; defaults to `development`. |
| `PORT` | No | HTTP port; defaults to `3805`. |
| `CLIENT_URL` | Yes | Comma-separated list of allowed browser origins, such as `http://localhost:5173`. |
| `MONGO_URI` | Yes | MongoDB connection string. |
| `DB_NAME` | No | MongoDB database name; defaults to `portfolio`. |
| `BREVO_API_KEY` | Yes | API key used to send contact notifications. |
| `BREVO_SENDER_EMAIL` | Yes | Verified sender email configured in Brevo. |
| `CONTACT_RECEIVER_EMAIL` | Yes | Inbox that receives contact form messages. |
| `LOG_LEVEL` | No | Pino log level, such as `info` or `debug`. |
| `MEMCACHIER_SERVERS` | No | Optional Memcached connection settings. |
| `MEMCACHIER_USERNAME` | No | Optional Memcached username. |
| `MEMCACHIER_PASSWORD` | No | Optional Memcached password. |

Copy the example files as a starting point. The repository ignores local `.env` files; keep credentials out of source control. Client variables prefixed with `VITE_` are included in browser assets, so they must never contain secrets.

## API

The backend exposes:

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/health` | Reports server/database readiness. Returns `503` when MongoDB is unavailable. |
| `GET` | `/api/projects` | Returns the server-owned project list in a `{ success, message, body }` response. |
| `POST` | `/api/contact` | Validates and stores a contact submission, then attempts a Brevo email notification. |

The contact request body is JSON:

```json
{
  "name": "Your Name",
  "email": "you@example.com",
  "website": "https://example.com",
  "message": "Your message"
}
```

`website` is optional. The server validates the fields, stores the message in MongoDB, and responds with success once the submission has been saved. Email notification failures are logged and recorded on the contact document.

Project content is maintained in `portfolio-server/src/data/projects.ts`; edit that file to update what the client receives.

## Build and checks

Run these commands from each app directory:

| App | Command | Purpose |
| --- | --- | --- |
| Client | `npm run lint` | Run ESLint. |
| Client | `npm run build` | Type-check and create production assets in `dist/`. |
| Client | `npm run preview` | Preview a production build locally. |
| Server | `npm run build` | Compile TypeScript into `dist/`. |
| Server | `npm start` | Run the compiled server. |

## Deployment

- Deploy `portfolio-client` as a static Vite site. The included `vercel.json` provides SPA rewrites and response security headers.
- Deploy `portfolio-server` to a Node.js host with network access to MongoDB. Configure the server environment variables in the hosting dashboard.
- Set client `VITE_API_URL` to the deployed API origin and `VITE_SITE_URL` to the public frontend origin before building.
- Set server `CLIENT_URL` to the exact deployed frontend origin(s), without trailing slashes.
- Never put database credentials, Brevo keys, or other secrets in `VITE_` variables or committed files.
