# Nadiapol — independent portfolio

A first, original portfolio concept. Warm editorial typography meets playful retro motion. The project deliberately does not reuse the references' source code, images, logos, fonts, or copy.

## Run

Requires Python 3. No packages or build step needed.

```sh
python3 -m http.server 4173 --bind 0.0.0.0
```

Open `http://localhost:4173`. This is a static website; deploy the root directory to any static hosting service.

## Customize

- `content.js`: profile, project descriptions, project categories, contact email. Set a project's `category` to `digital`, `identity` or `editorial`; both its card and dialog use that single value.
- `index.html`: page copy and section structure.
- `style.css`: design tokens, layouts, responsive rules and reduced-motion support.
- `app.js`: filters, project dialogs, menu, theme and contact interaction.

All project case studies are explicitly marked fictional concept work. The contact form is a transparent, non-sending demo until a real email is configured in `content.js`; configured contact opens the user's email client, not a backend submission.

Project cards are shareable links (`#project/ruang`, `#project/sela`, `#project/titik`). Direct loads and refresh restore the corresponding dialog; browser Back and Forward follow the selected study.

## Design references

- [Quang Dinh](https://www.quangdinh.im/): theatrical retro direction, expressive scale, scroll-led storytelling and playful movement.
- [Little Amps Coffee](https://littleampscoffee.com/): warm cream/brown palette, characterful serif, thin-rule editorial grids and approachable tone.

Our implementation uses an original composition, SVG illustrations and content, with native scrolling and no loading gate or autoplay audio. These are design observations, not claims about the references' internal implementation.

## Checks

```sh
node --check app.js
node --check content.js
```

There are no dependencies, third-party tracking scripts, external fonts, or remotely hosted design assets.
