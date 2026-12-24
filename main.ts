// Neon Harbor — Open World Courier. Entry point (Node 22).
// The playable game is the static file game/index.html (no network, no deps).
// This program verifies the submission bundle is complete and prints a manifest.
import { existsSync, statSync } from "node:fs";
const required = ["game/index.html","screenshots/shot1.png","screenshots/shot2.png","screenshots/shot3.png","screenshots/shot4.png","README.md","LICENSE","dossier.json"];
let ok = true;
for (const f of required) {
  const present = existsSync(f);
  console.log((present ? "OK  " : "MISS") + " " + f + (present ? " (" + statSync(f).size + " bytes)" : ""));
  if (!present) ok = false;
}
console.log(ok ? "Neon Harbor bundle complete. Open game/index.html in desktop Chrome to play." : "Bundle incomplete.");
if (!ok) process.exit(1);
