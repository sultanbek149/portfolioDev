# PULSE — Social Media Marketing Agency (website)

A modern, single-page marketing site for an SMM agency. Bold poster typography,
a bright coral accent, playful colour-pop case cards, a dark services band,
animated stat counters and scroll reveals. Fully responsive, no build step.

**Animation:** powered by **GSAP + ScrollTrigger** (loaded from the free CDN —
GSAP and all its plugins are 100% free). The site degrades gracefully: if GSAP
can't load, or the visitor prefers reduced motion, everything is shown statically
and the counters jump to their final values.

> Design note: this site was built **inspired by** the layout style of a reference
> agency site, but every brand, name, headline, statistic, testimonial and graphic
> here is original/placeholder. Swap in your own before going live.

## Files
| File | What it is |
|------|------------|
| `index.html` | Page markup & content |
| `styles.css` | All styling, theme variables, animations, responsive rules |
| `script.js`  | GSAP hero intro, floating-card motion + parallax, scroll reveals, counters, hide-on-scroll nav (+ vanilla nav/menu) |

## Run it locally
No dependencies. Either open `index.html` directly, or serve it:

```bash
# from this folder
python -m http.server 8123
# then open http://127.0.0.1:8123
```

## Make it yours
Everything is plain HTML/CSS — quick things to change:

- **Brand name / logo** — search `pulse` / `PULSE` in `index.html` (nav + footer `.logo`).
- **Colours** — edit the CSS variables at the top of `styles.css`:
  `--accent` (main coral), plus card pops `--lime --violet --cyan --pink --yellow`.
- **Fonts** — the `<link>` in `index.html` loads *Bricolage Grotesque* (display) +
  *Hanken Grotesk* (body). Change there and in the `--display` / `--body` variables.
- **Copy** — hero headline, services, work cases, process, reviews and footer are
  all literal text in `index.html`.
- **Stats** — the numbers animate from the `data-count` / `data-suffix` attributes
  on each `.stat__num`.
- **Case images** — cards use CSS-generated artwork (`.case__art--*`). To use real
  photos, drop an `<img>` inside `.case__art` and remove the gradient background.
- **Contact** — replace `hello@pulse.social` and the phone number in the CTA + footer.

## Sections
Nav · Hero (floating cards) · Trusted-by marquee · Results stats · Services (dark) ·
Selected work · Process · Reviews (dark) · CTA · Footer.
