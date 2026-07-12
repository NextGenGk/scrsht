# Screenshot Vault

Single-user screenshot archive. Press a global hotkey on Windows, it uploads
the screenshot to Vercel Blob and logs it in Neon Postgres, and you browse
everything in a private web dashboard.

```
screenshot-vault/
├── app/                  # Next.js dashboard + API routes
├── prisma/schema.prisma  # Neon table definition
├── lib/                  # Prisma client + auth helper
├── middleware.ts         # Password-protects the dashboard
└── agent/                # Windows Python background hotkey listener
```

## 1. Set up Neon

1. Create a project at neon.tech, create a database (e.g. `screenshot_vault`).
2. Copy the **pooled** connection string → `DATABASE_URL`.
3. Copy the **direct** connection string → `DIRECT_URL`.

## 2. Set up Vercel Blob

1. In your Vercel project, go to Storage → Create → Blob.
2. Copy the read/write token → `BLOB_READ_WRITE_TOKEN`.

## 3. Configure the web app

```bash
cp .env.example .env
```
Fill in `DATABASE_URL`, `DIRECT_URL`, `BLOB_READ_WRITE_TOKEN`, and pick your
own values for `SCREENSHOT_API_KEY` (long random string) and
`DASHBOARD_PASSWORD`.

```bash
npm install
npm run prisma:migrate   # creates the Screenshot table on Neon
npm run dev              # http://localhost:3000
```

Log in at `/login` with `DASHBOARD_PASSWORD`.

## 4. Deploy

Push to GitHub, import into Vercel, add the same env vars in the Vercel
project settings, deploy. Note the deployed URL — you'll need
`https://<your-app>.vercel.app/api/screenshots` for the agent.

## 5. Set up the capture agent

See `agent/README.md`. Short version: `pip install -r agent/requirements.txt`,
fill in `agent/.env`, run `run_silent.vbs`, add a shortcut to it in
`shell:startup` so it starts on login.

## How it fits together

```
Ctrl+Shift+S (Windows, anywhere)
        │
        ▼
capture_agent.py  ──mss──▶  primary monitor screenshot
        │
        ▼  POST multipart/form-data + x-api-key header
/api/screenshots (Next.js)
        │
        ├──▶ Vercel Blob (stores the PNG, returns a public URL)
        └──▶ Neon Postgres via Prisma (stores blobUrl, fileName, size, timestamp)

Dashboard (/) — password-protected, reads Neon via Prisma, renders a grid,
click to enlarge, delete removes both the Blob file and the Neon row.
```

## Security notes

- `SCREENSHOT_API_KEY` is a shared secret for the agent → API only. It's not
  meant to protect the dashboard — that's `DASHBOARD_PASSWORD` + the cookie
  set by `middleware.ts`.
- Both secrets are single static values since this is single-user. If you
  ever add more users, swap this for real auth (e.g. Clerk, which you've used
  before).
