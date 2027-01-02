# RDS Buildtech – design rules

Keep these when adding or changing UI. Tokens live in `app/globals.css`.

## Shape (radius)
- **Anything you click is a full pill** (`rounded-full`): buttons, nav links, menu button, tags, icon circles.
- **Containers are rounded rectangles**: photo frames/cards use `--radius-card` (28px); inner tiles 16–22px; form inputs 12px, 44px tall.
- **Rule of thumb: an element inside a rounded container must not have a sharper corner than its parent** (a pill bar must hold pill buttons).
- Use the shared classes (`.pill`, `.btn-dark`, `.media`) instead of one-off radii.

## Colour
bg `#f4f3f0` · sand `#ecebe7` · ink `#0f0e0b` · panel `#1d1912` (dark cards) · muted `#636363` · accent `#a37418` (icons, focus ring) · accent-dark `#7a5510` (small text, tags) · accent-light `#f0c86f` / accent-pale `#f9de98` (gold on dark) · WhatsApp `#14833f`.
Black and gold are sampled from the logo. **Bright gold goes on black only**; on light backgrounds use accent-dark. The main button is gold on dark surfaces and black on light ones.
Small gold touches on light pages: the arrow circle in the black main button, the arrows on service cards, the star and the testimonial progress bar. Headings stay black.
Dark buttons turn accent on hover. Use accent sparingly.

## Type
Headings: Bodoni Moda (serif, italic for the emphasised word). Body/UI: Inter.
Sizes: page title max 60px, section heading (`.h2`) max 46px, sub-heading 24–34px. Keep headings at or below these.

## Buttons
One height: 44px on phones, 40px from `md` up. Buttons fit their label and are never stretched across a card (full width only on phones). Use `.pill` (`PillLink`) for the one main action, and `.btn` with `.btn-dark`, `.btn-line`, `.btn-accent` or `.btn-wa` for the rest. On a white card use `.btn-accent` for the phone button, not `.btn-line`. In side cards, stack the quote, phone and WhatsApp buttons at the width of the widest one.

## Layout & spacing
- Content width: `.wrap` = `max-w-8xl` (88rem / 1408px), side padding `clamp(18px, 4vw, 48px)`.
- Section vertical padding: `py-[clamp(52px,6vw,88px)]`. Alternate `bg-bg`, `bg-sand`, `bg-white` for rhythm.
- Anchor offset: `scroll-margin-top: 84px` on link targets (floating navbar). Do not use `scroll-padding-top` on `html`; it breaks scroll-to-top on page changes.

## Navbar
Floating white pill, 60px tall, max 1408px wide. Logo left (48px seal plus the name in the hero's serif), links centre, phone + "Get a free quote" right. **Collaboration is the main service**: it is first in every services list and leads the Services mega menu as the large black card; the other four sit beside it with a photo each. It has no separate link in the bar. Mobile: smaller pill with a round menu button.

## Motion
Minimal: fade-up on scroll (`data-reveal`), hover colour changes. One moving strip only: the client logos on the home page (pauses on hover, still with reduced motion). No parallax or smooth-scroll libraries.

## CTAs
One primary action everywhere: **Get a free quote** (on the home page, **Fill the Enquiry Form**, as in the client's document). Home goes to `/#contact`, service pages to their own `#quote` form (service pre-selected), other pages to `/contact/#quote`. Clicking any of these opens the lead popup (`LeadPopup`, same fields as the home form), which changes to a thank-you message once submitted (only after `/api/leads` has saved it; an error keeps the form filled in and shows the phone number); the links stay as a fallback to the full form on the page. WhatsApp buttons use white text; the green is a deep one so the white stays readable (4.8:1).

## Content that must stay honest
- `samplesOnly` in `content/data.js` shows the "representative images" note. Set it to false only when real RDS project photos are in.
- **Home page copy** is in `content/home.js`, word for word from the client's document. Fit the design to it; do not reword it.
- **Construction page copy** is in `content/construction.js`, also word for word from the client's document. The figures under “Why choose our construction services” are sample numbers (except the years); replace them with real ones before launch.
- **Interior design, renovation, builder collaboration and grey structure page copy** is written directly in each `page.jsx` (`service/interior-design`, `service/renovation-services`, `service/builder-collaboration`, `service/grey-structure-services`), also word for word; the owner prefers text in the page, not in a separate file. The interior page shows dummy numbers (owner’s choice for now): replace them with real ones before launch. The renovation and collaboration numbers are commented out until the figures are in. Testimonials carry names: confirm they are real clients who agreed. Every service card needs a photo.
- `clients` stays empty until there are real ones with permission; until then the home page shows made-up marks labelled "Sample logo". Never use a real company's logo unless it is a client.
- `testimonials` came with the client's document, without names. Confirm they are from real clients before launch. Add names or stars only when a client gave them.

## Home hero
White card with black text, the name in gold (deep on white, bright over the sky), and the house photo (blue sky up to the top edge, fading into the white on the left), and an oversized "RDS Buildtech" passing behind the roof (from 1280px up; flat above the text below that). The house is cut out with `.hero-roof`; changing the photo means redrawing that clip-path. The name is the one oversized piece of type on the page; the heading limits above still apply everywhere else.

## Home numbers
Slim white stripe between Services and Projects, written in `app/(site)/page.jsx`: a heading, then four figures in a row with thin dividers, 2 x 2 on phones and tablets. Keep it plain: no photos, no cards (owner’s choice). Only figures the site can back up go here, no sample numbers.

## City pages
Delhi is the home page. The list of cities is in `content/cities.js`.
- **Noida** (`/construction-company-in-noida/`) has its own design, and its copy is word for word from the client's document, written in its `page.jsx`. Collaboration comes first in its services, unlike in the document (owner’s choice). Fit the design to the text and add nothing to it (owner’s choice), so there is no city switch in its hero. Projects (150+) and clients (120+) are dummy numbers (owner’s choice for now), matching the interior design and construction pages: replace them everywhere before launch. Testimonials carry names: confirm they are real clients who agreed.
- **Gurgaon** (`/construction-company-in-gurgaon/`) follows the same rules with a different layout: its own design, the client's text word for word in its `page.jsx` (not in a data file, owner’s choice), Collaboration first, the same dummy figures, no city switch, named testimonials to confirm.

Visitors change city with "Locations" in the navbar and mobile menu, the footer, or the switch in the home hero (`CitySwitch`). These are plain links: no automatic redirect. Write each city's copy separately (do not swap the name in one text), and never claim a local office or project that does not exist.

## Admin (`/admin/`)
Two pages: Dashboard (summary) and Leads (the full list). `AdminShell.jsx` holds the sidebar, top bar, profile menu and the leads both pages share. Both need a login (`/admin/login/`); the ID and password are `ADMIN_ID` and `ADMIN_PASSWORD` in the environment, never in the database. Public pages live in `app/(site)/` and use `SiteShell`; the admin has its own sidebar (`components/admin/Sidebar.jsx`). It lists features only (add a line to `sections` for a new one); lead statuses are a dropdown above the table, and `Stats.jsx` shows the same four totals on both pages. Do not add pages for other content unless asked. Never show made-up leads as real ones.

## Folders
- `app/`: pages (`(site)` public, `admin` panel) and the API (`api`).
- `components/`: `layout` (navbar, footer, page frame), `sections` (page blocks), `forms`, `ui` (small shared pieces), `admin`.
- `content/`: website text and data. `models/`: database models. `lib/`: server helpers and the lead status list.

## API and data
Route handlers in `app/api/`, server code in `lib/`, the lead's fields and rules in `models/Lead.js` (Mongoose). `proxy.js` (Next 16's name for middleware) is the one place that checks the admin login, for both `/admin/` and `/api/`. `POST /api/leads/` is public (the website form); `GET /api/leads/` and `PATCH` or `DELETE /api/leads/:id/` need a login; `POST /api/login/` and `/api/logout/` manage it. MongoDB holds the leads only. Set the values from `.env.example` in `.env.local` and on the host. It holds customer details, so keep the address secret and back the database up. The site needs a host that runs Node; a plain static host cannot run the API.
