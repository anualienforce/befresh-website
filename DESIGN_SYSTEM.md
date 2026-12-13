# Design system

The site reuses the Pomario Technologies app's look (`lib/core/theme/app_theme.dart` in the app repo).

## Tokens

All tokens are CSS variables in `app/globals.css`.

| Token | Value | Use |
| --- | --- | --- |
| `--blue` / `--blue-press` | `#023CA3` / `#012A75` | Brand, hero and device bands, primary buttons |
| `--green` / `--green-soft` | `#558928` / `#B9D99A` | Small accents, scroll-progress line, check marks |
| `--bg` / `--card` | `#F6F7F9` / `#FFFFFF` | Page and surface backgrounds |
| `--ink`, `--ink-2`, `--ink-3` | `#0F172A`, `#4B5563`, `#8A91A0` | Text levels |
| `--line` | `#E2E8F0` | Borders |

Fonts: IBM Plex Sans (same as the apps) for text, IBM Plex Mono for figures and small data labels (`.mono`). Radii are small (6px buttons, 10px cards).

## Structure

- `app/`: routes (`/`, `/pricing`, `/contact`) and global styles.
- `components/`: shared pieces (`Navbar`, `Footer`, `PhoneFrame`, `LaptopFrame`, `ScreenCrop`, `Reveal`, `Tilt`, `icons`).
- `components/sections/`: one component and one CSS module per home-page section.
- `components/pricing/`: the seat price cards (prices come live from the server).
- `components/checkout/`: the checkout flow of `/checkout` (sign in or app ticket, add or renew seats, Razorpay).
- `lib/`: Firebase sign-in, the Cloud Functions client, price maths and the Razorpay window.
- `config/site.ts`: name, contact details and navigation. Prices are not here: they live in Firestore (`appConfig/pricing`) and the site reads them from the server.
- `config/firebase.ts`: the public Firebase web settings and the Cloud Functions address.
- `config/story.ts`: the scroll story (chapters, which screen each device shows, photos).
- `public/screens/`: real screenshots (`android-*` 1080x2202, `desktop-*` 1580x889, WebP).
- `public/photos/`: stock photos from Pexels (free licence, no attribution required; the footer credits Pexels anyway).

## Story screens

In `config/story.ts`, `laptopScreens[i]` and `phoneScreens[i]` belong to chapter `i`, and one `active` index drives both devices, so the laptop and the phone always show the same feature. When adding or changing a chapter, capture the Android and Windows screen of that feature in the same session so their data matches, and prefer screens that do not depend on account data (forms, pickers, calculators).

## Device frames

`PhoneFrame` (thin-bezel Android with punch-hole camera and side buttons) and `LaptopFrame` (thin bezel, webcam, base) are drawn in CSS, with all sizes in `cqw` so they scale with their width. Both take a `screens` array and an `active` index and crossfade between screenshots, so the story section can change what each device shows. They are built in CSS rather than taken from mockup images, so there is no licence question and they stay sharp at any size.

## Rules for keeping it from looking AI-made

Based on common "AI slop" checklists. Keep these when adding to the site:

- No small uppercase label above a heading, and no italic or coloured word inside a headline.
- No numbered "Step 1, 2, 3" blocks, equal icon-and-heading card grids, or bento tiles.
- No gradients, glows, blobs, pill buttons or very round corners. Flat colour, small radii.
- No em dashes in copy. Write concrete sentences using the app's own terms (Landed Calculator, Cold Storage, Supplier Ledger), not claims like "seamless" or "all-in-one".
- Use real screenshots only. Vary layout shape and spacing between sections.
- Motion has a job: entrances that differ by element (rise, slide, draw a rule), scroll-linked effects where supported, and every animation switches off under `prefers-reduced-motion`.
- Keep motion calm and slow: small distances, long eased transitions, nothing that bobs, bounces or loops loudly. Playful extras (a sailing ship on animated waves, count-up prices) were tried and removed because they made the site feel childish.
- Motion building blocks: `Reveal` (rise or slide in on first view), `RiseTitle` (headline words rise out of a mask), `Tilt` (leans a few degrees toward the mouse), `TintedPhoto` (a photo blended into a blue band, very slowly pushing in).
- Never animate an element's own `clip-path` or size to zero before it is revealed: browsers then treat it as off-screen, so lazy images never load and intersection observers never fire.
- Photos in the story are served unoptimized and eager (they are already sized WebP files) so they are ready before you scroll to them.

## Conventions

- One CSS module per component; shared utilities (`.container`, `.section`, `.btn`, `.mono`) live in `globals.css`.
- Icons are inline SVGs in `components/icons.tsx`.
- `/checkout` is open to everyone ("Buy now" on `/pricing`): sign in with email, password and the emailed code, no sign-up. The Windows app instead opens it with `#u=<uid>&k=<one-time ticket>`, swapped for a login once. Seats are granted by the server after Razorpay confirms the payment; this site never decides that.
