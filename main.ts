// The Lantern Archive — make.fun "best escape room game" entry builder.
// Node 22+: run `node main.ts` from the repository root.
// Copies the playable game and screenshots into out/ and writes out/dossier.json.
// NOTE: vendor/makefun-game.ts from the official kit must be copied in unchanged
// and buildDossier used here before submitting (see README "Submission status").
import { cpSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = import.meta.dirname;
const out = join(root, "out");
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const dossier = {
  title: "The Lantern Archive",
  tagline: "One moonlit room, three locks, a clue hiding in plain sight — and a cat.",
  genre: "escape room",
  play: "game/index.html",
  screenshots: [
    "screenshots/01-room.png",
    "screenshots/02-keypad.png",
    "screenshots/03-inventory.png",
    "screenshots/04-escaped.png",
  ],
  features: [
    "Single-frame illustrated room: moon window, stopped clock, painting, desk, cabinet, dial door",
    "Lock 1: keypad drawer — code hidden in plain sight on the stopped clock (7:24)",
    "Lock 2: brass-key cabinet holding the moon crank",
    "Lock 3: symbol dials set to the painting's order (moon, star, waves)",
    "Inventory, lock counter, timer, escalating hints, WebAudio sound, win screen",
    "Offline, no network requests, keyboard + mouse, original art and names",
  ],
  controls: "Click objects to investigate; H for hint; Esc closes panels.",
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log("Wrote out/game, out/screenshots, out/dossier.json");
