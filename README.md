# IISER Kolkata website prototype

A high-fidelity redesign of the IISER Kolkata public site. This is a static prototype, not the official website. Figures come from public institute documents. Photography is representative stock.

The visual language follows the [Students’ Affairs site](https://sa.iiserkol.ac.in/): navy header, gold marks, and an orange Apply button. Headlines use Poppins and body text uses Inter.

## Pages

| File | Contents |
| --- | --- |
| `index.html` | Home |
| `about.html` | Institute story, leadership, campus |
| `academics.html` | BS–MS, MS, Integrated PhD, PhD |
| `research.html` | Departments, centres, facilities, faculty explorer |
| `design-system.html` | Colour, type, components, sitemap |

## Preview

From this folder:

```powershell
python -m http.server 8765
```

Then open [http://127.0.0.1:8765/](http://127.0.0.1:8765/).

## Edit

Page sources live in `src/`. Shared header, footer, and meta tags live in `partials/`. The HTML files at the project root are generated.

```powershell
python build.py
```

Colours are set in `static/css/tokens.css`. Layout and components are in `static/css/`. Interaction is in `static/js/main.js`. `templates/base.html` is the Django shell for a later production build.

The home page has a go-to-top button in the bottom-right corner. It appears after scrolling and is not on the other pages.

## Handoff

`DESIGN.md` covers the information architecture, the public sources for the figures, the design tokens, and how the CSS and JavaScript are organised.
