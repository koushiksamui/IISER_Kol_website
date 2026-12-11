# IISER Kolkata website redesign — prototype handoff

This folder is a high-fidelity MVP of a future IISER Kolkata website. It is not the official site. Open `index.html` after running `python build.py`.

Pages:

- `index.html` — home
- `about.html` — institute story
- `academics.html` — BS–MS, MS, Integrated PhD, PhD
- `research.html` — departments, centres, facilities, output, faculty explorer
- `design-system.html` — colour, type, components, sitemap

Edit files in `src/` and `partials/`, then run `python build.py`. The files at the project root are generated.

## Why the information architecture changed

The live site (`iiserkol.ac.in/web/`) leads with modules: Students, Facilities, About Us, Academic, Research, NIRF. The homepage then repeats notices, quick links, more links, and external portals. A prospective student, a parent, a collaborator, and a faculty candidate all land in the same dense list.

The prototype leads with tasks:

1. About — what the institute is
2. Academic — which degree
3. Research — which question
4. Students — life, fees, conduct, placement, alumni
5. Facilities — hostels, care, library, auditorium
6. Admissions — apply and recruitment
7. News — stories, events, the short notice list
8. Contact — visit, help desk, RTI

NIRF, annual reports, the Act, and RTI stay in the footer. They are public duties. They are not the identity of the homepage.

External systems stay external: `apply.iiserkol.ac.in`, `academic.iiserkol.ac.in`, `calendar.iiserkol.ac.in`, Samarth, the intranet, and the help desk. The marketing site should explain them, not pretend to be them.

## Facts used on the pages

Figures are taken from public institute documents, not invented for the layout.

- Faculty 128, patents filed 48, international MoUs 7, national MoUs 20, NIRF rank 61, new 2025–26 programmes, centre heads: Director’s Report, 12th Convocation, 24 June 2025.
- Students 1,791 (1,050 BS–MS + 70 two-year PG + 69 six-year PG + 602 PhD), 165 sponsored projects, 39 funding agencies, patent counts for 2024: NIRF 2026 data submission.
- BS–MS shape (common year, three pre-majors, major, research year) and the four centres: the Director’s message on the official site.
- Centre descriptions: the public pages of CESSI, CAFM, and CCES.

Events marked **Sample** are interface demonstrations. National Science Day is a real annual observance; the 28 February date is the national day, not a published 2027 campus schedule.

Photography is representative stock, with alt text that says so. Faculty use monograms. Do not replace those with random portraits.

## Design system

Tokens live only in `static/css/tokens.css`.

| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#1C2733` | Body text |
| `--navy-900` | `#0A2647` | Header, primary buttons, footer |
| `--paper` | `#F4F6F9` | Page background |
| `--white` | `#FFFFFF` | Cards |
| `--brass` / `--canopy` | `#B8862A` | Eyebrows and marks |
| `--brass-2` | `#D4A537` | Gold fill, current-page mark |
| `--clay` / `--orange-500` | `#E8721E` | Apply button, focus ring, go-to-top hover |
| `--muted` | `#5B6672` | Secondary text |
| `--radius` | `20px` | Cards |
| `--header-h` | `78px` | Sticky header and anchor offset |

The palette follows the Students’ Affairs site (navy, gold, orange). The header is a solid navy bar on every page, including home.

Type:

- **Poppins** for headlines and large numbers.
- **Inter** for UI and body.
- **IBM Plex Mono** for eyebrows, dates, and labels.

Buttons: `btn-fill` (navy), `btn-paper` (on photographs), `btn-line`, `btn-ghost` (on dark), `btn-brass` (gold fill, navy text), `btn-text`. The header Apply control is orange. The home page has a go-to-top button, bottom right, shown after scrolling.

Cards share `.card`, `.media` (16:10), `.card-body`. Faculty and leaders use a horizontal row with a monogram `.avatar`. Do not introduce a second card radius.

Layout widths: `--max` 1180px for reading, `--wide` 1320px for the header and heroes. Breakpoints: 720px (tablet grid) and 1100px (desktop navigation). Below 1100px the same menu becomes a full-screen list. There is one navigation DOM, not a separate mobile menu to keep in sync.

Text size (A− / A / A+) sets `data-text` on `<html>` and is remembered in `localStorage` under `iiser-text`.

## CSS architecture

| File | Owns |
| --- | --- |
| `tokens.css` | Custom properties only |
| `base.css` | Reset, type, buttons, skip link, focus, reduced motion |
| `components.css` | Header, mega menu, search, hero, cards, stats, footer, lightbox |
| `pages.css` | Page heroes, programme blocks, department grid, gallery, design-system extras |

Do not add a fifth global stylesheet for a single page. A Django app may add `{% block extra_css %}` for a truly local widget.

`[hidden] { display: none !important; }` is required because several cards set `display: grid`, which would otherwise override the HTML `hidden` attribute.

## JavaScript

`static/js/main.js` is one file, no framework, loaded with `defer`. Each feature exits quietly if its markup is absent.

| Behaviour | How |
| --- | --- |
| Header state | Home header is fixed and transparent. After 24px of scroll, or on inner pages, it becomes solid paper with a blur. |
| Scroll progress | A 2px scale on `.scroll-progress`. |
| Mega menu | Click or hover opens one panel. Escape and outside click close them. Buttons expose `aria-expanded`. |
| Mobile menu | Below 1100px, opening the menu fixes the header to the viewport and reveals the same list, with submenus as accordions. |
| Search | Overlay dialog. `/` opens it when focus is not in a field. Arrow keys move, Enter follows the active result. The index is the `SEARCH` array at the top of the file. Replace that array with a Django JSON endpoint later. |
| Hero | Crossfade, dots, previous, next, pause, swipe. Autoplay every 7s, paused on hover and when `prefers-reduced-motion` is set. |
| Counters | `[data-count]` animates once when 60% visible. The HTML already contains the final number if JavaScript does not run. |
| Programme tabs | `data-tabs`, roving `tabindex`, arrow keys. Panels use `hidden`. |
| Faculty explorer | `data-filter` plus optional `data-query`. Cards need `data-tags`. An empty state reads “No one in this view.” |
| Gallery | `data-gallery` opens the lightbox in the footer. Escape or the backdrop closes it. |
| Subnav | `data-subnav` watches section visibility and marks the current link. |
| Active section | `data-nav` on a nav item matches the filename (`about.html`, and so on). |

## Django

`templates/base.html` is the shell. Point Django’s template dirs at `templates/` and also allow includes from `partials/`, or copy `partials/` into `templates/partials/`.

```django
{# templates/pages/home.html #}
{% extends "base.html" %}
{% block title %}IISER Kolkata{% endblock %}
{% block body_class %}home{% endblock %}
{% block content %}
  {# Paste the <main> contents of index.html here. #}
{% endblock %}
```

Suggested models, when the prototype becomes a CMS:

- `Notice` — label, title, url, audience (academic, students, public)
- `Story` — date, title, summary, image, url
- `Event` — start, title, summary, is_sample (never render sample rows in production)
- `Programme` — slug, summary, admission note, career note
- `Department` — name, url, summary, colour token
- `Centre` — name, head, summary, url
- `Person` — name, role, tags, summary, photo
- `Statistic` — value, label, source, as_of

Render statistics from `Statistic`. Do not hard-code the next year’s numbers into the template.

Replace root-relative `static/...` links inside `partials/meta.html` and the footer script with `{% static %}`. The prototype partials stay plain HTML so `build.py` can assemble pages without Django.

Header and footer are the partials to include on every page. Cards are not partials yet: copy the `.card` markup, or extract `templates/partials/news_card.html` when the Story model exists. The class names are the API. Keep them.

## Accessibility

- Skip link, one `h1` per inner page, landmarks (`header`, `nav`, `main`, `footer`).
- Focus ring uses `--brass-2` and is visible on paper and on photographs.
- Buttons are at least 44px. The mobile nav links are larger.
- Carousel slides that are inactive are `aria-hidden`. A status line announces “Slide n of 3”.
- External links that matter include visually hidden “opens in a new tab” on the calls to action. Mega-menu externals use `rel="noopener noreferrer"`.
- `prefers-reduced-motion` stops the marquee, the hero drift, counters, and autoplay.
- Colour pairs used for text were chosen for body contrast: ink on paper, white on navy, navy on gold. Gold is for eyebrows and marks, not long paragraphs.
- The prototype does not claim a completed WCAG audit.

## Performance

- No framework, no icon font, no carousel library.
- Below-fold images use `loading="lazy"`. The first hero image does not.
- Fonts are requested with `display=swap` and a preconnect.
- Animations are opacity and transform only.
- When this moves to Django, serve images from the institute archive, with width and height, and cache the CSS as static files. Do not hotlink the Unsplash URLs used here.

## Responsive behaviour

- **Mobile (under 720px):** single column, two-up statistics, full-screen menu, hero type scaled with `clamp`.
- **Tablet (720–1099px):** two-column stories, news, and department cards. Navigation is still the full-screen menu so mega panels are not cramped.
- **Desktop (1100px and up):** horizontal nav, hover mega menu, six statistics, five portals, research bento with a feature that spans two rows.

## What this MVP deliberately does not do

- It does not rebuild every inventory URL. Students, facilities, NIRF, and governance link to the current official pages.
- It does not submit a visit form, because there is no receiver.
- It does not invent faculty, citation counts, or admission cut-offs.
