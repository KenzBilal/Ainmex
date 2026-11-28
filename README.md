# AINMEX Website

AINMEX's company and product catalogue website, built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Local development

Requires Node.js 22 and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run build` to create a production build.

## Deploy on Vercel

The repository includes `vercel.json` with the Next.js framework preset. Import `KenzBilal/Ainmex` in Vercel and keep the project root set to `./`. Vercel will use the Node.js 22 runtime from `package.json` and the `next build` production build. No environment variables are currently required by the site.

## Project structure

- `src/app/` contains the site routes and layouts.
- `src/components/` contains shared layout, home page, and UI components.
- `src/data/` contains the product, category, industry, and brand catalogue data.
- `public/` contains brand, product category, and hero images.
