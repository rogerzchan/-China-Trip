# Asia Trip itinerary site

A phone-friendly itinerary for the Dec 2026 trip: Taiwan → Shanghai → Foshan / Fuzhou → Guangzhou + Shenzhen.

Plain HTML, CSS and JavaScript with no build step, so it works on GitHub Pages as is.

## What's on it

- **Home:** the route, all flights, and what's still unbooked.
- **Each city:** a strip of days plus an **Info** page (hotel, getting around, what was cut, what's still to decide).
- **Each day** has two tabs:
  - **Overview:** where we're going (tap a place for photos and links), the day at a glance, tips.
  - **Schedule:** hour by hour, with MRT lines, walking and car steps, and buttons for **Directions** (Google Maps transit), **Uber**, **Show driver** (big Chinese name and address for a taxi) and **Photos**.
- Tick items off as you go (saved on your phone). On a trip day the site opens to today and highlights what's happening now.

## Adding photos

See [`photos/README.md`](photos/README.md). Name a file after the place id, like `photos/taiwan/elephant-1.jpg`, and it appears automatically.

## Editing the plan

All the content lives in `js/data/`:

- `trip.js`: the route, flights, gaps
- `taiwan.js`: hotel, places, and each day's schedule

## Viewing it

- **Locally:** open `index.html` in a browser.
- **On your phones:** GitHub Pages (Settings → Pages → Deploy from branch → `main` / root). On a free GitHub plan, Pages only works for public repos.

No booking numbers, PINs or ticket numbers go in this repo.
