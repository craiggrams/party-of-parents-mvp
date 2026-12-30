# Party of Parents MVP

Next.js 15 + Supabase platform for parent civic engagement.

## Current Release (v0.1.1)

### Included
- Magic-link authentication
- Google OAuth sign-in
- GitHub OAuth sign-in
- Protected profile page
- Session refresh middleware (safe when env vars are missing)
- WebP logos with PNG fallback
- Inter font (weights 400, 600, 700) via next/font
- Turbopack builds (`next build --turbo`)
- Production console.log removal
- Build cache optimizations

### Stack
- Next.js 15 (App Router)
- React 19
- Supabase (Auth + Postgres)
- Tailwind CSS
- TypeScript

### Environment Variables (required in Vercel)
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

### OAuth providers (enable in Supabase)
- Google — add Client ID and Secret from Google Cloud Console
- GitHub — add Client ID and Secret from GitHub OAuth App

Redirect URL for both:
```
https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback
```

### Database
Run `schema.sql` in the Supabase SQL Editor after creating the project.

### Live URL
https://party-of-parents.vercel.app

### Repo
https://github.com/craiggrams/party-of-parents-mvp

---

## Step-by-step verification

### 1. Confirm the site is live
1. Open https://party-of-parents.vercel.app
2. Confirm the home page loads
3. Confirm the Party of Parents shield logo appears
4. Confirm the navigation links are visible

### 2. Confirm branding
1. Logo loads as WebP in modern browsers
2. Inter font is applied

### 3. Confirm authentication flow
1. Click **Sign In**
2. Test magic link: enter email → check email → click link → signed in
3. Test Google (if enabled in Supabase)
4. Test GitHub (if enabled in Supabase)
5. Visit `/profile` and confirm profile data appears
6. Click **Sign out**

### 4. Confirm protected route
1. While signed out, visit `/profile`
2. Confirm redirect to `/login`

### 5. Confirm Supabase connection
1. Environment variables are set in Vercel
2. `profiles` table exists in Supabase
3. A row appears in `profiles` after sign-in
