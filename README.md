# thursday-3-december-2026-front-page

[![bounty](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/nhphan0505/thursday-3-december-2026-front-page/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/nhphan0505/thursday-3-december-2026-front-page/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

The world's news of **Thursday 3 December 2026** on one 1024×1024 broadsheet page: 15 illustrated,
numbered story cards (Kyiv struck for a third day, Kim Jong Un ending his China state visit, November
2026 topping 2 °C in Copernicus records, India's women's-seats amendment, Ethiopia's switch to an
executive presidency, Europa Clipper's Earth flyby and more), a pinned world map, 17 one-line briefs
and a date-check strip naming the late-November / 1–2 December stories deliberately left out.
Every scene is flat vector SVG drawn in code; no raster art.

![Thursday 3 December 2026](assets/entry.png)

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies the pre-rendered `assets/entry.png` to
`/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR/entry.png`). It makes no network calls and reads no
clock, so every run writes identical bytes.

## How the page is made

| File | Role |
| --- | --- |
| `render/stories.mjs` | All 32 stories, sources and verification labels, plus the excluded list |
| `render/scenes.mjs` | One hand-written SVG illustration per story card |
| `render/map.mjs` | Hand-traced world coastlines (lon/lat) and an equirectangular projection |
| `render/page.mjs` | The 1024×1024 HTML/CSS layout |
| `render/build.mjs` | Prints the page with headless Chrome and writes `assets/entry.png` |

Rebuild the image (needs Chrome or Edge and Python with Pillow):

```sh
node render/build.mjs
```

Verification labels on the page: **OFFICIAL** (government or agency record), **CONFIRMED** (two or
more independent outlets), **REPORTED** (one outlet or an early count), **CLAIM** (one side,
unverified) and **TIMED** (a scheduled event that happened as set).

## License

MIT, see [LICENSE](LICENSE).
