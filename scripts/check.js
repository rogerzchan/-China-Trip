// Sanity check for the trip data. Run from the repo root: node scripts/check.js
// Loads every data file, then checks that every place id used in a schedule,
// "also" list or highlights exists in that city's places, and that days are in order.
const fs = require("fs");
const path = require("path");

global.window = {};
const dataDir = path.join(__dirname, "..", "js", "data");
for (const f of fs.readdirSync(dataDir).filter((f) => f.endsWith(".js")).sort((a, b) => (a === "trip.js" ? -1 : b === "trip.js" ? 1 : 0))) {
  require(path.join(dataDir, f));
}

let problems = 0;
const bad = (msg) => { problems++; console.log("✗ " + msg); };

for (const [id, c] of Object.entries(window.TRIP.cities || {})) {
  const places = c.places || {};
  let prevDate = "";
  for (const d of c.days || []) {
    if (d.date <= prevDate) bad(`${id} day ${d.n}: date ${d.date} is not after ${prevDate}`);
    prevDate = d.date;
    for (const h of d.highlights || []) if (!places[h]) bad(`${id} day ${d.n}: highlight "${h}" is not in places`);
    for (const s of d.schedule || []) {
      if (s.place && !places[s.place]) bad(`${id} day ${d.n} ${s.t}: place "${s.place}" is not in places`);
      for (const a of s.also || []) if (!places[a]) bad(`${id} day ${d.n} ${s.t}: also "${a}" is not in places`);
    }
  }
}

// Booking numbers must never be in this public repo
const secretish = /\b(?:BGF\d+|\d{12,})\b/;
for (const f of fs.readdirSync(dataDir)) {
  const text = fs.readFileSync(path.join(dataDir, f), "utf8");
  if (secretish.test(text)) bad(`${f}: looks like it contains a booking number`);
}

console.log(problems ? `${problems} problem(s)` : "✓ All good");
process.exit(problems ? 1 : 0);
