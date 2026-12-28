# ankarali.dev

Personal portfolio and private content studio for Saim Akın Ankaralı.

The public site combines a modern, content-first portfolio with a restrained late-1990s/early-2000s media-player aesthetic. Portfolio content is stored as one atomic Firestore document (`portfolio/main`) and is editable from the protected `/admin` route.

## Stack

- Next.js App Router and React Server Components
- TypeScript
- Firebase Authentication, Firestore and Storage
- Spotify embeds loaded only after user interaction
- Vercel deployment

## Local setup

1. Use Node.js 26 LTS. With nvm, run `nvm install` and `nvm use`.
2. Install dependencies with `npm ci`.
3. Copy `.env.example` to `.env.local` and fill the existing Firebase web-app values.
4. Run `npm run dev`.
5. Visit `http://localhost:3000` and `http://localhost:3000/admin`.

The public site falls back to the CV-derived seed content when Firebase is not configured or the `portfolio/main` document does not exist.

## Firebase setup

1. Enable Google as a sign-in provider in Firebase Authentication.
2. Add `localhost` and the production domain to Authentication's authorized domains.
3. Confirm `NEXT_PUBLIC_ADMIN_EMAIL` matches the owner email in `firestore.rules` and `storage.rules`.
4. Deploy rules with `firebase deploy --only firestore:rules,storage`.
5. Sign in at `/admin`, review the seed content and choose **Publish changes** to create `portfolio/main`.

Do not rely on the route guard alone. Firestore and Storage rules are the authority for all write access.

## Content model

The `portfolio/main` document contains profile copy, social links, selected work, experience and Spotify configuration. A single-document model is intentional: publishing is atomic, the content is small, and a personal portfolio does not need the operational overhead of a multi-collection CMS.

Images uploaded from the admin panel are stored under `portfolio/` in Firebase Storage. Copyrighted music must not be uploaded; the site embeds Spotify instead.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```
