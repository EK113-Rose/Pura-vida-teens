# Pura-vida-teens
A place for teens to find a job and for adults to find help
**project by Frosya and Ellie**

PuraVidaTeens is a website where families in Ojochal, Costa Rica can book our team for babysitting, house sitting, cleaning, pet sitting, cooking and tutoring.

## The website
It's plain HTML, CSS and JavaScript, so it runs on GitHub Pages with no build step.

| File | What it is |
|---|---|
| `index.html` | Home: search, popular services, how it works |
| `services.html` | Every service and its price |
| `team.html` | Our team (first names only) |
| `book.html` | The booking form |
| `styles.css` | Colors, fonts and layout for every page |
| `app.js` | Services, prices, bios and the booking form code |
| `images/` | The faded beach and forest photos |

**To change a price, a service or a bio,** edit the lists at the top of `app.js`.

**To connect the booking form to our team email,** paste our Web3Forms access key into `app.js` where it says `PASTE-YOUR-WEB3FORMS-ACCESS-KEY-HERE`. Until then, the form runs in test mode: it shows the thank-you message but doesn't send an email.

## Our decisions
**Who and where**
- For Demo Day, the website books our team (Frosya and Ellie). Teens signing up comes in a later version.
- First names only: no last names, no photos of our faces, no exact ages, no phone numbers or home addresses.
- We cover Ojochal, Costa Rica. The site is in English.
- We both do all 6 services, after school and on weekends.

**Services and prices**
- Babysitting, Cleaning, Cooking, Tutoring, Pet sitting: from $10 (US dollars).
- House sitting: custom price.
- We agree the final price with each family by email before the job.

**Booking and paying**
- Booking form: service, date and time, name, email and message.
- After sending, families see "Thanks! We'll get back to you within 24 hours" and what happens next:
  1. We read the booking with a parent.
  2. We email them to confirm the time and price.
  3. We do the job, and they pay in cash.
- Bookings are emailed to our team email (a parent can see it) through Web3Forms, with the subject "New booking: [service]". A hidden spam trap blocks robots.
- No online payments. Families pay in cash after the job.
- We reply together from the team email, with a parent checking each booking, within 24 hours.

**Design**
- Bottom menu: Home, Services, Our team, Book.
- How it works: 1 Pick a service → 2 We reply by email → 3 Get things done. Plus "A parent knows about every job we take."
- Colors: soft pastel blue, mint and light tan, with dark blue and dark green text.
- Photos: a faded beach behind Home, and a faded forest behind the cards and the form. We have permission to use them.
- Fonts (free Google Fonts): Lora for the logo, Libre Baskerville for services, Bitter for names, Inter for everything else.

## Mockups
The design pictures are in this repo: `adult-home-and-search-LATEST.png`, `teen-flow-LATEST.png` and the `screen-*.png` files. The sketches and inspiration photos are in `assets/` and `Inspirations/`.
