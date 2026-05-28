# Deploy your Pack

## Option 1 — Netlify Drop (no account needed, instant)
1. Run: npm install && npm run build
2. Go to https://app.netlify.com/drop
3. Drag the `out/` folder into the browser
4. Get your live URL instantly

## Option 2 — Vercel
1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new and import the repo
3. Click Deploy — done

## What's in this project
- `public/images/` — your uploaded images
- `app/data/cards.ts` — your pack configuration
- All animation code is included — no external dependencies needed

## Requirements
- Node.js 18+
- Run `npm install` before building
