# China and the World: Reform, Revolution, and Republican Crisis, 1881-1916

`EASC 160 - Spring 2026` final creative project in `game design` format.

This project is a browser-based narrative strategy game focused on China from 1881 to 1916. It is designed as a public-facing digital episode about how self-strengthening, imperial crisis, revolution, and the first crisis of the republic reshaped China's relationship with the world.

## Core Argument

The game argues that late Qing and Republican China cannot be reduced to either simple decline or inevitable national awakening. It was shaped through repeated attempts to balance coastal defense, state reform, fiscal survival, political legitimacy, and rising foreign pressure.

## What This Version Focuses On

- Timeframe: `1881-1916`
- Themes: reform, globalization, state-building, regional development, social pressure, and China in transnational context
- Platform: `game design`
- Narrative structure:
  - `Phase I (1881-1894)`: Self-strengthening and coastal modernization
  - `Phase II (1895-1911)`: Defeat, reform, and revolution
  - `Phase III (1912-1916)`: Republic, restoration, and the Beiyang fracture

## Public-Facing Components

- Main game: [index.html](./index.html)
- Historical timeline: [calendar.html](./calendar.html)
- Final paper (Chicago, RTF): [FINAL_PAPER_CHICAGO.rtf](./FINAL_PAPER_CHICAGO.rtf)
- Plain transcript file: [TRANSCRIPT.md](./TRANSCRIPT.md)
- Editable paper source: [ARTICLE.md](./ARTICLE.md)
- Works cited: [sources.html](./sources.html)

## Start

```bash
cd /Users/apple/Desktop/College/EASC160
python3 -m http.server 5173
```

Open:

- `http://localhost:5173/`
- `http://localhost:5173/calendar.html`
- `http://localhost:5173/TRANSCRIPT.md`
- `http://localhost:5173/ARTICLE.md`
- `http://localhost:5173/sources.html`

## Test

```bash
npm test
```

## Current Gameplay

- Each turn represents one year from `1881` to `1916`.
- Historical event density is concentrated around self-strengthening, treaty pressure, dynastic crisis, revolution, and the unstable first years of the republic.
- Each historical event triggers a dispatch-style overlay with:
  - a literature-based summary
  - immediate strategic priorities
  - gameplay impact summary
- The map includes Beijing, the national reserve base, and major coastal strategic regions.
- Facilities, troop transfer, rising regional threat, and crisis warnings create a playable narrative of late Qing and Republican state management.

## Manual Verification Checklist

- Opening the game begins in `1881`.
- Chapter transitions appear only for the three 1881-1916 phases.
- Historical dispatch overlays appear for `1881+` events and include summary, tasks, and impact text.
- The timeline page shows only `1881-1916` events.
- Header links open the timeline and works cited pages.

## Netlify Deployment

This repository includes a root-level `netlify.toml` so Netlify can deploy it as a static site with no build step.

- Base directory: leave blank
- Build command: leave blank
- Publish directory: `.`

The main map asset is stored in the project root as `qing-map-1820-clean.svg`, so the game can deploy cleanly without any subfolders.
