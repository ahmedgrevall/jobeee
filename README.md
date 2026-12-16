# My Jobs Point

A lean, content-first UK careers publication built with Next.js. Articles and jobs are read from Supabase; selected job applications are emailed to Gmail through Resend.

## Fonts

Alpino (Fontshare, free for commercial use), self-hosted from `public/fonts`.

## Start locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Without environment variables, the site shows clearly labelled preview jobs and six starter articles. Preview jobs cannot accept applications and do not output JobPosting structured data.

## Supabase

1. Create a free Supabase project.
2. Run `supabase/schema.sql` in its SQL editor.
3. Add the project URL and anon key to `.env.local`.
4. Add and publish posts/jobs directly in the Supabase dashboard.

## Gmail applications

Create a Resend account, verify `myjobspoint.com`, and add the Resend API key, sending address and destination Gmail address to the environment. CVs are validated as PDFs up to 5MB and emailed as attachments; they are not saved in Supabase.

## Deploy

Import this repository into Vercel and copy the environment variables. Set `NEXT_PUBLIC_SITE_URL` to the final production domain.

```bash
npm run lint
npm run build
```

## Before AdSense

Publish genuine jobs and substantial original articles, replace placeholder contact details, finalise the candidate-data retention period, connect Search Console, and implement a Google-certified CMP for UK visitors. AdSense approval is never guaranteed.
