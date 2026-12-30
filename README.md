# Party of Parents MVP

Next.js 15 + Supabase platform for parent civic engagement.

## Current Release (v0.1.0)

### Included
- Magic-link authentication (login, callback, sign-out)
- Protected profile page
- Session refresh middleware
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

### Database
Run `schema.sql` in the Supabase SQL Editor after creating the project.

### Live URL
https://party-of-parents-code-x-technologies.vercel.app

### Repo
https://github.com/craiggrams/party-of-parents-mvp

---

## Step-by-step verification

### 1. Confirm the site is live
1. Open https://party-of-parents-code-x-technologies.vercel.app
2. Confirm the home page loads (not a 404)
3. Confirm the Party of Parents shield logo appears in the header
4. Confirm the navigation links (Home, Groups, Civic Intelligence, Events, Sign In) are visible

### 2. Confirm branding
1. Check that the logo loads as WebP in modern browsers (Network tab → logo-shield.webp)
2. Confirm the Inter font is applied (text should not look like default system sans-serif)

### 3. Confirm authentication flow
1. Click **Sign In**
2. Enter a valid email address
3. Confirm the “Check your email for the magic link!” message appears
4. Open the email and click the magic link
5. Confirm you are redirected back to the site and signed in
6. Visit `/profile` and confirm your email and profile data appear
7. Click **Sign out** and confirm you are returned to the home page

### 4. Confirm protected route
1. While signed out, visit `/profile` directly
2. Confirm you are redirected to `/login`

### 5. Confirm Supabase connection
1. In the Vercel project settings, verify both environment variables are set
2. In Supabase, confirm the `profiles` table exists
3. After signing in, confirm a row appears in `profiles` for the user

### 6. Confirm build optimizations (optional)
1. In Vercel, open a recent successful deployment
2. Confirm the build used Turbopack (look for `--turbo` in the build logs)
3. Confirm the build completed without TypeScript errors
