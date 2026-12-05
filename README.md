# hunny hours

A cozy browser-based study companion — a personalized 19th birthday gift.

Warm parchment light, hunny coins, a soft pomodoro, and friends from the hundred acre wood (plus anna) keeping you company.

## Quick start

```bash
cd /agent/hunny-hours
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build    # production build → dist/
npm run preview  # preview the production build
npm test         # unit tests (timer, rewards, persistence)
```

## Personalization (edit before gifting)

**Single edit file:** [`src/config/personalization.ts`](src/config/personalization.ts)

Update names, birthday copy, friendship letter, envelope note, photo caption, anna’s description, and all companion dialogue categories (`greeting`, `focusStart`, `duringFocus`, `break`, `sessionComplete`, `returnVisit`, `lateNight`, `clicked`, `milestone`), plus milestones and soft jokes.

## Optional assets

Place files under `public/` — missing files fall back to SVG art automatically.

**Companions**

- `public/assets/companions/anna-study.png`
- `public/assets/companions/anna-break.png`
- `public/assets/companions/anna-celebrate.png`
- Same pattern for `pooh`, `piglet`, `eeyore`, `tigger`

**Decorations**

- `public/assets/decorations/friendship-photo.png` (optional photo inside the frame)

**Audio**

No audio files required. Ambience (rain / fireplace / forest) is generated with the Web Audio API. Mixer lives under **ambience** in the app.

## Features

- Layered SVG study room with three environments (cottage, rainy bedroom, midnight study)
- Five companions with states, dismissible dialogue, breathing / blink
- Reliable pomodoro (absolute end timestamps, persisted session, no double rewards)
- Birthday intro once + keepsake revisit; openable gift; friendship letter + hidden envelope
- Tasks, hunny coins, shop (14 décor items) that equip into the room
- Study journal: totals, streak, 7-day history
- Distraction-free mode, ambient mixer, localStorage save (versioned)

## Static deploy

Any static host works (GitHub Pages, Netlify, Cloudflare Pages, S3, …):

```bash
npm run build
# upload the contents of dist/
```

For GitHub Pages with a project site, set Vite `base` in `vite.config.ts` to `'/your-repo-name/'` before building.

Progress is stored in the browser’s `localStorage` key `hunny-hours-save` — it does not sync across devices.

## Pre-gifting checklist

1. Edit `src/config/personalization.ts` (letter, dialogue, names).
2. Optionally drop companion / photo PNGs into `public/assets/`.
3. `npm install && npm test && npm run build`
4. Open a fresh browser profile (or clear site data) and walk through:
   - Birthday intro appears once; gift opens; enter works
   - Refresh does **not** replay the intro
   - Start / pause / resume / reset / skip timer
   - Complete a short focus session (set focus to 1 min) → coins once; refresh → no double pay
   - Buy + equip a shop item → appears in the room
   - Swap companion + environment
   - Click friendship photo + envelope
   - Mobile width still usable
5. Deploy `dist/` and send Helen the link (or a zipped `dist/` folder).

## Project layout

```
src/config/personalization.ts   ← gift edits
src/config/shop.ts              décor catalog
src/hooks/GameContext.tsx       save + timer + economy
src/components/                 UI
src/utils/                      timer, rewards, storage, audio
```
