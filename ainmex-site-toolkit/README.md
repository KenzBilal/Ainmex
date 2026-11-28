# AINMEX Framer Toolkit

This folder contains the Framer development plugin and the source for the AINMEX homepage Code Component.

## Run the development plugin

```bash
npm install
npm run dev
```

Keep the server running, then open the AINMEX project in Framer and choose **Plugins → Open Development Plugin**.

## Connect to the AINMEX project

Create `.env.local` in this folder with the project URL and Server API key:

```dotenv
FRAMER_PROJECT_URL=https://framer.com/projects/your-project
FRAMER_API_KEY=your-local-key
```

`.env.local` is ignored by Git. Never commit it or paste the key into chat.

Inspect the project without changing it:

```bash
npm run framer:inspect
```

Apply the homepage source to the project draft:

```bash
npm run framer:apply-homepage
```

The apply command updates `framer-home/AinmexHomepage.tsx`, inserts it on the existing `/` page, and removes only the Framer starter placeholder layers. It does not publish the site.

The homepage uses the existing public images at `https://ainmex.vercel.app` and keeps certificate and customer-review content clearly marked as placeholders.
