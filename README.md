# Ryderszone Streetwear

Next.js storefront for the Ryderszone Anti-Bureaucracy Drop 001. The project is configured for deployment on Vercel and no longer depends on Figma Make or Payload CMS.

## Stack

- Next.js App Router
- React
- Tailwind CSS v4
- Framer Motion
- Stripe Checkout

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this repository to your GitHub fork.
2. In Vercel, select **Add New → Project** and import the fork.
3. Keep the Framework Preset as **Next.js**.
4. Add the environment variable `STRIPE_SECRET_KEY` in Project Settings → Environment Variables.
5. Optionally set `NEXT_PUBLIC_URL` to the deployed public URL.
6. Deploy.

No Figma project ID, Figma OAuth credentials, or Figma environment variables are required.

## Stripe configuration

The server route `src/app/api/checkout_sessions/route.ts` creates Stripe Checkout Sessions. Set `STRIPE_SECRET_KEY` to a Stripe test key while testing, then replace it with the live secret key before accepting real payments.

The storefront currently sells one cap at **£27.00 GBP**, with Black and Bone variants. Shipping and supported payment methods are configured in the Checkout Session route.

Do not use a `NEXT_PUBLIC_` prefix for the Stripe secret key. Never commit real keys to GitHub.

## Notes

- Product imagery is served from `public/assets`.
- The storefront does not require a CMS or database.
- The `npm run lint` command runs TypeScript validation.
