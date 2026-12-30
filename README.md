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

## Before AdSense review

This release is intended to be a content-first careers publication, not a job feed. Leave `NEXT_PUBLIC_SHOW_JOBS` unset during review. The sitemap is generated on demand and includes published guides only; future-dated articles become available automatically. Jobs submitted to the site should not be enabled until the data, expiry controls and application handling are properly verified.

1. Run `npm test`, `npm run lint` and `npm run build`.
2. Deploy the tested commit to a preview using the existing project's environment configuration, then compare the guide list, calculators, sitemap, robots.txt and ownership verification with production. Do not replace the current production deployment until all existing article URLs and environment configuration are preserved.
3. The current publisher ID is exposed in the `google-adsense-account` meta tag and `public/ads.txt`. Confirm it matches the AdSense account, and maintain the correct site URL and Search Console verification. Google documents meta-tag and ads.txt verification methods: https://support.google.com/adsense/answer/7584263.
4. In Search Console submit the complete sitemap and inspect representative pages. Check indexing, manual actions and security issues; these cannot be inferred from the website alone.
5. In AdSense confirm the site status and any specific review reason. Do not enable ad requests until approval and a Google-certified CMP are confirmed. Keep `NEXT_PUBLIC_ADSENSE_ENABLED` and `NEXT_PUBLIC_ADSENSE_CMP_READY` false during review. After approval, confirm compliant consent and manual article ad slots; disable Auto Ads or configure page exclusions so search, archive, error and legal pages do not show ads. Use a compliant commercial hosting plan before monetisation.
6. Confirm the contact and privacy mailboxes receive messages. Continue improving the guides based on real reader needs, checking employment-law and tax rules when they change.

AdSense approval is a decision by Google; there is no guaranteed approval score, article count or word count. Do not request review until the updated production site is verified.
