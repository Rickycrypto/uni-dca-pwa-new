
# UNI DCA Trader — Push + Supabase + 1‑min Poll

This is a Next.js PWA that:
- installs to iPhone Home Screen
- enables Web Push notifications (VAPID)
- checks UNI/BTC every minute via `/api/auto/poll` (trigger it with Cron-job.org)
- stores alert state in **Supabase** so it won’t spam

## Deploy
1) Create a GitHub repo, upload **these files at repo root**.
2) Import repo into **Vercel** (Next.js, Node 20).

### Environment Variables (Vercel → Project → Settings → Environment Variables)
- `NEXT_PUBLIC_VAPID_PUBLIC_KEY` = your VAPID public key
- `VAPID_PRIVATE_KEY` = your VAPID private key
- `VAPID_EMAIL` = your email
- `BROADCAST_KEY` = any secret (e.g., abc123)
- `NEXT_PUBLIC_BROADCAST_KEY` = same as BROADCAST_KEY
- `SUPABASE_URL` = from Supabase → Project Settings → API
- `SUPABASE_ANON_KEY` = from Supabase → Project Settings → API

### Supabase setup
- Create table `bot_state` with columns:
  - `id` (text, primary key)
  - `value` (jsonb)

## External Cron (free)
- Create account at https://cron-job.org and add a job:
  - URL: `https://<your-vercel-domain>/api/auto/poll`
  - Schedule: every minute
  - Method: GET
  - Timezone: America/Toronto (optional on cron side)

## iPhone install
- Open your Vercel URL in Safari → Share → **Add to Home Screen**
- Open from Home Screen icon → **Enable Push** → **Send Test**

## Notes
- First alert at **8:30 AM**, last at **11:00 PM**, plus additional alerts during the day when action changes or the gap threshold is met.
