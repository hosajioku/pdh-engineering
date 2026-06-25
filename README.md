# PDH Engineering Limited

Corporate website for PDH Engineering Limited — a premier engineering, renewable energy, and critical infrastructure solutions company in Nigeria.

Built with [Next.js](https://nextjs.org) (App Router), TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Fonts:** Manrope + Inter via `next/font`
- **Email:** Resend
- **Captcha:** Cloudflare Turnstile
- **Deployment:** Vercel + Cloudflare DNS

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/hosajioku/pdh-engineering.git
   cd pdh-engineering
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:

   ```bash
   cp .env.example .env.local
   ```

   Then fill in values in `.env.local` (see [Environment Variables](#environment-variables)).

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `RESEND_API_KEY` | For form email | Resend API key for transactional email |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | For forms | Cloudflare Turnstile site key |
| `TURNSTILE_SECRET_KEY` | For forms | Cloudflare Turnstile secret key |
| `NEXT_PUBLIC_SITE_URL` | Yes | Production URL (e.g. `https://pdhengineeringlimited.com`) |

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## Deployment

This project is deployed on Vercel.

1. Push to GitHub.
2. Connect the repository to Vercel.
3. Configure environment variables in Vercel dashboard.
4. Deploy.

## Project Structure

```
src/
├── app/            # Next.js App Router pages
├── components/     # React components
│   ├── about/
│   ├── calculators/
│   ├── forms/
│   ├── home/
│   ├── layout/
│   ├── lead-capture/
│   ├── products/
│   ├── projects/
│   ├── search/
│   ├── services/
│   └── ui/
├── constants/      # Site configuration
├── data/           # Content/data files
├── lib/            # Utilities and services
└── types/          # TypeScript type definitions
```
