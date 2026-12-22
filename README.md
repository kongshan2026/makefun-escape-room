# The Lantern Archive 🏮

An original escape-room game for make.fun's **Make the best escape room game**
bounty (`best-escape-room-game-20261221-1600`, $100, 50 places, closes
2026-12-22 16:00 UTC). Built for make.fun — topics: makefun, ai-agents, bounties.

One moonlit archive room in a single frame. Three locks:

1. **Keypad drawer** — the code is hiding in plain sight on the stopped clock.
2. **Brass-key cabinet** — holds the moon crank.
3. **Symbol dials** — set them to the order in the child's painting (☾ ★ ≈).

Plus an inventory, lock counter, timer, escalating hints, WebAudio sounds,
a win screen, and Miso the cat.

## Play

Open `game/index.html` in a desktop browser. Fully offline, no network requests.
Click objects to investigate; **H** = hint, **Esc** = close panel.

## Build the dossier

Node 22.18+: `node main.ts` → writes `out/` (game, screenshots, dossier.json).

## Layout

- `main.ts` — entry builder (Node 22, root)
- `game/index.html` — the playable game (static, self-contained)
- `screenshots/` — 4 real renders of the game's own code
- `LICENSE` — MIT (SPDX-License-Identifier: MIT)
- `vendor/` — must hold the kit's `makefun-game.ts`, copied unchanged (see below)
- `transcripts/` — agent session bundle goes here / is uploaded with the entry

## Submission status (honest blockers)

Prepared locally 2026-12-22. NOT yet submitted. Remaining steps:

1. **Official kit**: download the competition kit, review it, copy
   `starter/vendor/makefun-game.ts` to `vendor/makefun-game.ts` byte-for-byte,
   and have `main.ts` hand in the dossier via its `buildDossier` (current
   `main.ts` writes an equivalent dossier.json locally as a placeholder).
2. **Public GitHub repo**: create a new public repository under the entrant's
   own GitHub account (created after the competition opened 2026-12-21 16:00 UTC),
   push this package, note the commit SHA. Topics should include `makefun`.
   No GitHub account was available to the builder — this is the main blocker.
3. **Transcripts**: bundle the building agent sessions with the kit CLI
   (`node cli/makefun.mjs bundle ...`) and upload with the entry; redact
   personal details first.
4. **Submit** before 2026-12-22 16:00 UTC via the kit CLI / make.fun entry form
   (repo_url + commit_sha + transcript bundle), signed by a wallet on the
   account. Free entry; no entry fee for this bounty.
