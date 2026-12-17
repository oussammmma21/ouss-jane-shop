# Visitor counter worker

Small Cloudflare Worker that stores the shop's own traffic counts in a D1 database
(`oj-counter`) and serves them to the password-protected `/admin` page.

- `POST /e` - one page view or offer-button click. Body: `{t, p, pid, v}`.
- `POST /stats` - daily visitors, page views per product and offer clicks. Body: `{pw}`.
- `GET /health` - liveness.

Deploy with `npx wrangler deploy` from this folder (needs a Cloudflare API token with
Workers:Edit and D1:Edit on the account). The admin password is stored only as
`ADMIN_SHA` (SHA-256 hex) in the worker's secrets, never in this repo.

Schema:

```sql
CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER NOT NULL, day TEXT NOT NULL, kind TEXT NOT NULL, path TEXT NOT NULL, pid TEXT, vid TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS events_day ON events(day);
CREATE INDEX IF NOT EXISTS events_pid ON events(pid);
```
