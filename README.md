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
