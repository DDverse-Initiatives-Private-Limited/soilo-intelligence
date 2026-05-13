# soilo-intelligence

Soilo — Soil Intelligence Platform built with Next.js + Firebase Auth.

## Routes

| Route | Description |
|-------|-------------|
| `/login` | Email + password login (credentials provided by admin) |
| `/dashboard` | Main soil intelligence dashboard (protected) |
| `/admin` | User management panel (admin only) |

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Firebase Auth** — email/password, no self-registration
- **Recharts** — charts and analytics
- **Lucide React** — icons
- **Tailwind CSS** — styling

## Setup

1. Create a Firebase project and enable **Email/Password** authentication.
2. Copy `.env.local.example` and fill in your Firebase credentials:

```bash
cp .env.local .env.local.example  # then fill in real values
```

3. For the Admin SDK (server-side), generate a service account key from Firebase Console → Project Settings → Service Accounts.

4. Set `NEXT_PUBLIC_ADMIN_EMAIL` to the email of the admin user (who can access `/admin`).

5. Run:

```bash
npm install
npm run dev
```

## User management flow

1. Admin logs in at `/login` → redirected to `/admin`
2. Admin creates users with email + temporary password
3. Users log in at `/login` with those credentials
4. Successful login → redirected to `/dashboard`
5. Unknown credentials → error message shown

## Deployment

Deploy to Vercel. Set all environment variables in the Vercel dashboard.
