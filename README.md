# The Deep-Sea Post Office

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/chouuu12/deep-sea-post-office-spot-the-difference/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/chouuu12/deep-sea-post-office-spot-the-difference/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

An original spot-the-difference game built for the
[make.fun competition "Make the best spot the difference game"](https://make.fun/c/best-spot-the-difference-game-20261216-0400).

Fathoms below the surface post, the Deep-Sea Post Office sorts the ocean's
mail. Every delivery is drawn twice — the original and the copy — and the
copies never quite agree. Work five deliveries, from Octavia the octopus's
Sorting Reef to Ambrose the anglerfish's Night Post vault, and ring every
difference before the mail boat leaves.

## How to play

- **Click** a difference in either picture; found differences get a green
  ring and tick in both pictures, and the counter at the top tracks how
  many are still to find.
- **Keyboard:** arrow keys move the brass ring, `Tab` switches picture,
  `Enter` marks, `H` asks a jellyfish clerk for a hint, `M` toggles sound,
  `P` pauses, `R` restarts the level, `Esc` returns to the title.
- Scoring: +100 per difference (streaks earn more), −25 for a wrong guess,
  −50 for a hint (three per level), plus a speed bonus for beating par.
  Finish the route to earn your post-office rank, up to
  *Postmaster First Class*.

## The five deliveries

1. **The Sorting Reef** — 5 differences around Octavia's office hut.
2. **The Turtle Express** — 6 differences in Tomas the turtle's cargo.
3. **The Jellyfish Sorting Hall** — 6 misfiled parcels among the clerks.
4. **The Whale Parcel Ferry** — 7 differences in Wanda's heavy freight.
5. **The Anglerfish Night Post** — 7 differences in the stamp vault.

## Running it

The game is plain static files under `game/` — no build step, no network,
no external assets. Every creature and prop is drawn procedurally on a
canvas, and every sound is synthesised with WebAudio.

```sh
node serve.ts        # then open http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser.

`main.ts` (Node 22, standard library only) hands the entry in: it copies
`game/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library in
`vendor/makefun-game.ts`.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — the page; loads `game/src/main.js`
- `game/src/main.js` — game state, HUD, input, screens
- `game/src/scenes.js` — the five deliveries and their differences
- `game/src/draw.js` — procedural painters for every creature and prop
- `game/src/audio.js` — synthesised WebAudio chimes and bubble ambience
- `screenshots/` — real 1280×720 renders of the game
- `main.ts`, `serve.ts` — hand-in program and local server

Licensed under the MIT License; see `LICENSE`.
