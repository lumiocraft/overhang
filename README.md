# Overhang

[![CI](https://github.com/lumiocraft/overhang/actions/workflows/ci.yml/badge.svg)](https://github.com/lumiocraft/overhang/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/release/lumiocraft/overhang?color=e8a333)](https://github.com/lumiocraft/overhang/releases/latest) [![License: MIT](https://img.shields.io/badge/license-MIT-e8a333.svg)](LICENSE)

A one-button stacking game. A block slides across the screen, you drop it on the tower, and whatever hangs over the edge is cut off. The tower gets narrower with every miss and the block gets faster. One file, works offline on desktop and phone, no ads, no account.

<p align="center"><img src="assets/start.png" alt="1. Start screen" width="240"> <img src="assets/play.png" alt="2. Gameplay" width="240"> <img src="assets/gameover.png" alt="3. Game over screen" width="240"></p>
<p align="center">1. Start screen &nbsp;&nbsp; 2. Stacking &nbsp;&nbsp; 3. Game over</p>

## Start here

1. Open https://lumiocraft.github.io/overhang/ in any browser. Nothing to install, no account, no ads.
2. Click, tap or press Space to drop the block. A drop within 5 px of the block below snaps into place; anything hanging over the edge is cut off.
3. When the run ends, press Space to start again. Your best score stays in this browser.

To play offline, download `Overhang-<version>.html` from [Releases](../../releases/latest) and open that file in any browser.

## Play

Download `Overhang-<version>.html` from [Releases](../../releases/latest) and open it in any modern browser, or open `index.html` from a clone.

- Tap, click or press Space / Enter to drop the block. Same key restarts.
- A drop within 5 px of the block below is **perfect**: it snaps into place and keeps its width.
- Three perfect drops in a row start to **regrow** your block, up to its starting width.
- A drop with no overlap ends the run. Your best score is saved in localStorage.

## Rules in numbers

Score: 1 point per block, perfect drops give 2 plus the combo (capped at 8). Speed starts at 210 px/s and rises 11 px/s per block up to 560 px/s. All of this lives in `src/core.js` and is covered by unit tests.

## About the screenshots

The images are real renders of the game in headless Chrome. The drops in them come from a scripted run through the real rules engine (`index.html#demo` and `#demo-over`), not a human playing. Animations (falling cut pieces, flash) are not visible in still images.

## Limits

- No sound, no leaderboards, one game mode.
- Timing uses `requestAnimationFrame`; on very slow devices the block may look choppy but the rules stay fair because movement uses elapsed time.
- Checked in headless Chrome and by Node unit tests. Not tested on every browser or phone.

## Develop

```
npm test
npm run build   # writes dist/overhang.html
```

MIT licensed. See NOTICE.md.

---

Made by Lumiocraft - https://github.com/lumiocraft
