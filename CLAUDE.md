# Asia Trip site: instructions for Claude

This repo is the phone itinerary for Roger's Dec 20, 2026 to Jan 6, 2027 trip with Helen, Kody and Cindy:
Taiwan → Shanghai → family split (Foshan / Fuzhou) → Guangzhou.

- Live site: https://rogerzchan.github.io/-China-Trip/ (GitHub Pages, deploys from `main` in about a minute)
- **This repo is PUBLIC.** Read the privacy rules below before every commit.
- Roger usually messages from his phone while travelling, often by voice, so expect typos and short requests.
  Work out what he means from the plan, act on it, and keep replies short.

## Privacy rules (public repo)

Never put any of these in the repo, even in commit messages:
booking or reference numbers, ticket or voucher numbers, PINs, door codes, surnames, emails,
personal phone numbers, passport details. Hotel and restaurant phone numbers are fine.
First names only (Roger, Helen, Kody, Cindy). `node scripts/check.js` flags obvious booking numbers.
Bookings and references live in Roger's private Google Doc, not here.

## How the site works

Plain HTML, CSS and JS, no build step.

| File | What's in it |
|---|---|
| `js/data/trip.js` | Route, all flights, trip-wide gaps |
| `js/data/taiwan.js`, `shanghai.js`, `foshan.js`, `guangzhou.js` | One city each: `hotel`, `flights`, `essentials`, `cut`, `decide`, `places`, `days` |
| `js/data/checklist.js` | The ✅ Checklist tab (packing and prep) |
| `js/data/camera.js` | The 📷 Camera tab (Kodak PixPro FZ55 presets, How do I, Settings) |
| `js/app.js` | Rendering and routing. Rarely needs changes |
| `css/style.css` | Styles |
| `photos/<city>/<place-id>-1.jpg` … `-4.jpg` | Place photos, picked up automatically by file name |
| `docs/` | The Yingxi Fenglin day trip PDF and its page images |

**Places** (`places.<id>`): `name`, `zh`, `emoji`, `blurb`, `maps` (search text), optional `address`, `ll: [lat, lng]`.

**Schedule items** (`days[].schedule[]`):
- `t` start time, optional `end`
- `title`, or `meal` + `area` for a meal
- `place`: a place id, plus optional `also: [ids]`
- `note`: a short "what it is" line, then any practical tip, kept under about 30 words
- `go`: transport steps, as `{ line: "BL", text: "..." }`, `{ walk: "..." }` or `{ taxi: "..." }`
- `food`: a dropdown list of `{ name, zh, what, maps }`. `foodLabel` and `foodIcon` rename it, and it's also used for brand and mall lists
- `optional: true`, `link: { label, href }`

Each day also has `title`, `vibe`, `highlights` (place ids) and `tips`.

## Workflow for every change

1. Edit the data file(s).
2. Update everything that refers to what moved: the day's `title`, `vibe`, `highlights` and `tips`, the city's `decide` and `cut` lists, other days that mention it, and `checklist.js` if it's a booking.
3. Check the route still makes geographic sense. Use the `ll` coordinates: no doubling back, sensible transfer times.
4. Run `node scripts/check.js` and fix anything it reports.
5. Commit with a clear message, push to `main`, and tell Roger to refresh the site.

## Style rules

- **No em dashes, and no hyphens used as dashes**, in anything Roger reads (site text, replies). Use commas, colons or full stops.
- Short and practical. Times as 24 hour `HH:MM`. Metro lines as line chips (`{ line: "8", text: "A → B, 2 stops" }`).
- Don't invent opening hours, prices or facts. If unsure, write "check on Amap" or "check Dianping".
- Mainland China: Amap and Didi (Google and Uber don't work well). Taiwan: Uber, taxis and Google Maps. Didi doesn't run in Taiwan.

## Current plan (Dec 20, 2026)

**Taiwan, Dec 22 to 25. Hotel: MAYERINN, Asia Plaza Tower, 5F lobby, across from Taipei Main Station.**
- Dec 22: land 05:40, Fuhang, Dihua, Chifeng, Ningxia night market
- Dec 23: Ximending → Songshan → 101 → Elephant Mountain sunset → Wufenpu → Raohe
- Dec 24: private driver (booked on Klook, 8 hours from 09:00, overtime NT$600/h in cash). Pickup at the Asia Plaza Tower street entrance, skip Yehliu. Shifen → Jiufen → drop off at the hotel → Blue line to Banqiao for Christmasland
- Dec 25: Ding Yuan, CKS, Din Tai Fung, then CI 503 at 16:35 to Shanghai

**Shanghai, Dec 25 to 29. Hotel: Century Asia Island Hotel, near East Nanjing Rd.**
- Dec 26: Tianzifang in the morning, Xintiandi, rest, Yu Garden in the evening 18:00 to 19:45, INS Land at night.
  The bazaar outside Yu Garden is free at night. The walled garden only reopens Fri to Sun nights in winter
  (豫享山林, 18:00 to 21:20, paid). Roger hasn't confirmed whether they'll pay for the garden.
- Dec 29: Roger + Helen fly HO 1867 to Guangzhou. Kody + Cindy fly to Fuzhou at 19:00

**Family time, Dec 29 to 31:** Roger + Helen in Foshan, Kody + Cindy in Fuzhou. Family organizes.

**Guangzhou, Jan 1 to 5. Hotel: The Protons, 78 Pazhou Ave (Jan 1 to 4).**
- Jan 1 is a public holiday (Jan 1 to 3 off). Wholesale malls are expected to be open, but check
- Jan 1: Roger + Helen arrive from Foshan, couple time 10:30 to 17:30 (open block with ideas: Shamian, Yongqingfang, Hongtu Hall). Then dinner with Kody + Cindy near Beijing Road, Dafo Temple, Pearl River cruise around 21:30 from Tianzi Pier. The SiS photoshoot was cancelled
- Jan 2: Kinbo → Huimei (3 hours each, nearby malls in dropdowns) → room → Beijing Road
- Jan 3: Taotaoju breakfast (Roger asked for it back) → Baiyun Leather Mall → Dongshankou → room → Tiyu Xilu
- Jan 4: check out, Yingxi Fenglin day trip, Party Pier, night at YOMA Space (Pazhou, 5 min from the hotel).
  If the forecast around Dec 29 shows rain on Jan 4 but not Jan 2, swap those two days
- Jan 5: CI 522 at 17:30 home

Open items are in each city's `decide` list and in `trip.js` `gaps`. Keep them current.

## Not in this repo

- Roger's private master Google Doc with bookings. Ask Roger if you need something from it.
- His designer shopping list (`finds/` on his Mac, not on GitHub).
