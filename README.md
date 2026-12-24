# Our Wedding Day — January 29, 2027

A romantic, zero-dependency HTML, CSS, and JavaScript countdown app with animated fireworks and daily quotes about love, marriage, and soulmates — ready to host directly on **GitHub Pages**.

## Three Automatic Chapters

1. **Before January 29, 2027 — Countdown Mode**  
   Counts down every day, hour, minute, and second toward **Our Wedding Day** (`January 29, 2027`).
2. **On January 29, 2027 — Happy Wedding Day!**  
   Automatically switches to a grand fireworks celebration screen with *"Happy Wedding Day!"*.
3. **January 30, 2027 & Beyond — Day 1 of Our New Lives**  
   Instead of resetting, it automatically begins counting **up**: **Day 1 of our new lives** on January 30, 2027, **Day 2** on January 31, and displays **Jan 29, 2027 → ∞** for the journey forever after.

Use **Preview Wedding Day** and **Preview Day 1** anytime to preview both future modes.

## Features

- **Daily Love, Marriage & Soulmate Quotes** — Shows one curated quote per day (36 total) that automatically advances to the next quote each time the day count changes.
- **Daily Memories Gallery** — When a day has photos configured in `MEMORIES_BY_DATE` (`2026-12-24` from `images/24-Dec/` and `2026-12-25` from `images/25-Dec/`), a **Visit Memories** card with a mini Polaroid thumbnail appears beside the quote. Clicking it opens a blurred overlay where the white-bordered photographs fan out; click any photo to bring it forward.
- **Interactive HTML5 Canvas Fireworks** — Chrysanthemum, willow, ring, and double bursts with sky flashes, twinkling stars, and shooting stars. Click or tap anywhere in the sky to launch a firework there.
- **Full & Days Spotlight Views** — Toggle between the 4-card clock and a circular daily progress ring.
- **Three Curated Sky Themes** — *Champagne* (midnight gold), *Aurora*, and *Rose*.
- **Synthesized Firework Sound** — Optional Web Audio API launch and burst effects (muted by default, press `M` to toggle).
- **Keyboard Shortcuts** — `Space` for a volley, `F` for a finale, `M` to toggle sound.
- **Accessible & Responsive** — Respects `prefers-reduced-motion` and works gracefully on desktop and mobile.

## Files

- `index.html` — Markup, controls, celebration card, and daily quote card
- `styles.css` — Themes, glassmorphic cards, animations, and responsive layout
- `script.js` — Wedding/Day 1+ date engine, 36 daily quotes, fireworks & starfield engine, Web Audio synthesizer, and persistence

## Deploy to GitHub Pages

1. Create a GitHub repository and push these files (`index.html`, `styles.css`, `script.js`, `README.md`) to the `main` branch.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch `main` and folder `/ (root)`, then click **Save**.
5. After about a minute, your site will be live at `https://<your-username>.github.io/<repo-name>/`.

## Optional Display Parameters

You can optionally pick a default sky theme or view mode via URL parameters:

```text
?theme=rose-twilight&view=days
```

Supported parameters: `theme` (`midnight-gold`, `aurora`, `rose-twilight`) and `view` (`full`, `days`).
