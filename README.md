# Wijaya Kitchen

Wijaya Kitchen is a web app for exploring ingredients and meal ideas powered by TheMealDB.
This project was created for a **Frontend Part-time Test**.
Users can:

- browse ingredients,
- view meals by ingredient,
- open meal details (instructions, recipe components, and tutorial video when available).

## Brand

- **Brand Name**: `Wijaya Kitchen`
- **Brand Tone**: warm, bright, and easy to understand.
- **Visual Direction**: orange-cream palette to create a food-friendly and approachable feel.
- **Value Proposition**: help users discover meal inspiration quickly from available ingredients.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router) for SSR/ISR, modern routing, and SEO metadata.
- **UI Library**: [React 19](https://react.dev/) for interactive components.
- **Language**: [TypeScript](https://www.typescriptlang.org/) for type safety.
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) for utility-first styling.
- **Linting**: ESLint (`eslint`, `eslint-config-next`) for code quality.
- **API Source**: [TheMealDB](https://www.themealdb.com/api.php) as the ingredient and meal data source.
- **SEO**:
  - Global metadata + dynamic metadata per page.
  - Open Graph, Twitter Card, canonical URL.
  - `robots.txt` and `sitemap.xml` via App Router metadata routes.

## Lighthouse Performance Proof

![Lighthouse Score](./public/lighthouse-score.png)

## Live Demo

Vercel URL: https://cmlabs-frontend-parttime-test-nu.vercel.app/

## Environment Variables

Create `.env` from the example file:

```bash
cp example.env .env
```

Use the following values:

```env
BASE_URL_API=https://www.themealdb.com/api/json/v1/1
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

- `BASE_URL_API`: base URL for TheMealDB API.
- `NEXT_PUBLIC_SITE_URL`: app base URL for canonical URL, OpenGraph, `robots.txt`, and `sitemap.xml`.

## Getting Started

Install dependencies, then run the development server:

```bash
npm install
```

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```
