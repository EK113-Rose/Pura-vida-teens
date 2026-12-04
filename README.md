# Pura-vida-teens
A place for teens to find a job and for adults to find help
**project by Frosya and Ellie**

PuraVidaTeens is a website where families in Ojochal, Costa Rica can book teens for babysitting, house sitting, cleaning, pet sitting, cooking and tutoring.

🌐 **Live site:** https://ek113-rose.github.io/Pura-vida-teens/

## How the website is built
- **Next.js** (App Router, TypeScript), exported as plain files (`output: 'export'`) so **GitHub Pages** can host it for free.
- `basePath` is `/Pura-vida-teens` (it must match the repo name exactly). Every image and background path includes it.
- **GitHub Actions** (`.github/workflows/deploy.yml`) builds the site on every push to `main`, **tests it**, and only publishes if every check passes.
- **Web3Forms** sends each booking to our team email. Subject: "New booking: [category]". A hidden spam trap blocks robots.

| Where | What it is |
|---|---|
| `content/teens.json` | **All categories, prices and teens.** Edit this to add a teen or change a price. |
| `app/page.tsx` | Home: search, services, how it works, our team |
| `app/categories/` | All services, and one page per service |
| `app/teens/` | Our team, and one profile page per teen |
| `app/book/` + `components/BookingForm.tsx` | The booking form |
| `app/style/` | Our style guide: colors, fonts and pieces |
| `app/globals.css` | Colors, fonts and layout for every page |
| `public/backgrounds/` | Our beach and jungle photos (WebP) |
| `lib/site.ts` | Web3Forms settings |
| `scripts/test-site.mjs` | The automatic test GitHub runs before publishing |

### What the automatic test checks
1. Every page and link opens (no 404s), on a phone (375px) and a laptop.
2. Every image and background photo loads.
3. No page has a JavaScript error.
4. Every service can be booked, with and without picking a teen, and the thank-you message appears. The email has the right subject and details. The empty form and spam robots are blocked, and a friendly message shows if sending fails.
5. The family's path works by tapping: Home → service → teen profile → booking → thanks → back home, plus every menu link.

## Our decisions
**Who and where**
- Families book teens from our team. Teen logins come in a later version.
- First names only: no last names, no photos of our faces, no exact ages, no phone numbers or home addresses.
- We cover Ojochal, Costa Rica. The site is in English.
- We both do all 6 services, after school and on weekends.

**Services and prices**
- Babysitting, Cleaning, Cooking, Tutoring, Pet sitting: from $10 (US dollars).
- House sitting: custom price.
- We agree the final price with each family by email before the job.

**Booking and paying**
- Booking form: category, teen (optional), date and time, name, email and message.
- After sending, families see "Thanks! We'll get back to you within 24 hours" and what happens next:
  1. We read the booking with a parent.
  2. We email them to confirm the time and price.
  3. We do the job, and they pay in cash.
- Bookings go to our team email, which a parent can see.
- **Payments coming soon.** No online payments yet. Families pay in cash after the job.
- We reply together from the team email, with a parent checking each booking, within 24 hours.

**Design**
- Menu: Home, Services, Our team, Book (at the bottom on phones, at the top on laptops).
- How it works: 1 Pick a service → 2 We reply by email → 3 Get things done. Plus "A parent knows about every job we take."
- Colors pulled from our beach and jungle photos: jungle greens, lagoon teal, sea mist and sand.
- Fonts: Fraunces (headings) and Figtree (text).
- Photos: beach for Home, booking, Babysitting, Cleaning and Cooking. Jungle for House sitting, Pet sitting, Tutoring and the team pages.

## Mockups
The design pictures are in this repo (`adult-home-and-search-LATEST.png`, `teen-flow-LATEST.png`, `screen-*.png`). The sketches and inspiration photos are in `assets/` and `Inspirations/`.
