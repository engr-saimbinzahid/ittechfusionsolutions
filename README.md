This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Website assistant and newsletter

Set `GROQ_API_KEY` as a server environment variable for the primary provider.
Set `GEMINI_API_KEY` to enable fallback. The chat launcher and `/assistant`
use `docs/context.md` as their public knowledge base. Override the default
models using `GROQ_MODEL` (`openai/gpt-oss-20b`) or `GEMINI_MODEL`
(`gemini-3.8-flash`). The Node server limits questions to six per client
and forty total per minute per process. For multiple instances, add a shared
limit at the proxy or gateway and have the proxy sanitize forwarded addresses.

The newsletter endpoint stores opt-ins as private JSON records in
`.data/newsletter`. In production, point `NEWSLETTER_DATA_DIR` to a persistent,
writable directory outside the app release and public web root. Import these
records into the newsletter platform used to send campaigns.
