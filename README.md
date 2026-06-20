# Rally — Table Tennis Booking

Rally is a responsive web app for finding table-tennis training partners and booking a
table at a club. Players register, get matched with partners at their level, pick a venue
and table, choose a date and time, and confirm a session. Clubs can also list themselves on
the platform so players can select them during registration.

Built as a front-end prototype: **React (via in-browser Babel)** with no build step and
**localStorage** for persistence. Currently seeded with sample players and clubs (Nairobi,
Kenya) — in production those start empty and fill in through registration.

## Features

- **Onboarding** — welcome screen + 4-step player registration (name, city & home club,
  level & style, experience & availability) with a review step.
- **Find a partner** — filterable grid of players (by level, club, availability).
- **Partner profile** — stats, bio, home club, and a booking call-to-action.
- **Booking** — checkout-style flow: pick venue & table, date, time, and duration with a
  live booking summary and price.
- **Confirmation** — booking summary, total, add-to-calendar, and "my bookings".
- **My bookings** — upcoming sessions with cancel; empty state for new users.
- **Clubs** — directory of clubs in your city, plus **List your club** so new clubs can
  register and immediately appear in player registration and filters.
- **Responsive** — top navigation on desktop, bottom tab bar on mobile; layouts reflow from
  multi-column to single column.

## How to run

No build step and no dependencies to install. Because the app loads `.jsx` files over
`fetch`, open it through a local web server (not `file://`):

```bash
# from the project folder, pick one:
python3 -m http.server 8000
# or
npx serve .
```

Then open <http://localhost:8000/Rally.html> in your browser.

> Opening `Rally.html` directly by double-click may fail because browsers block local file
> requests for the `.jsx` modules. Use a local server as above.

## File layout

```
Rally.html            Host page — loads React, Babel, and the scripts below; mounts <App/>
data.jsx              Domain data + helpers (cities, clubs, players, club registry, KES formatting)
web-ui.jsx            Design system: tokens, icons, buttons, cards, avatars, dropdowns, form fields
web-onboarding.jsx    Welcome, player registration wizard, and club registration
web-screens.jsx       Pages: Find a partner, Profile, Booking, Confirm, My bookings
web-app.jsx           App shell: top nav, mobile tab bar, routing, persistence, Clubs page
```

### How it fits together

Each `.jsx` file is transpiled in the browser by Babel and attaches its exports to `window`
(e.g. `Object.assign(window, { ... })`), so later scripts can use earlier ones. Load order in
`Rally.html` matters: `data → web-ui → web-onboarding → web-screens → web-app`.

State (current player, bookings, filters, registered clubs) is saved to `localStorage` under
the keys `rally_web_v1` and `rally_clubs_v1`, so a refresh keeps your place.

## Tech notes

- React 18 (UMD) + `@babel/standalone` — no bundler, no `node_modules`.
- Display font **Schibsted Grotesk** (Google Fonts); body uses the system UI font.
- This is a design prototype: there is no backend; "registrations" and "bookings" live only
  in the browser.

## License

Add a license of your choice (e.g. MIT) before making the repository public.
