# Nadiapol — On My Own Frequency

An original retro-broadcast portfolio concept: arched display typography, a procedural 3D CRT, scroll-led camera movement, and distinct orange, yellow, blue, and burgundy chapters. Inspired by the theatrical storytelling of [Quang Dinh](https://www.quangdinh.im/), not a copy of the site's code, assets, models, identity, or copy.

## Run

Requires Python 3; no installation or build step.

```sh
python3 -m http.server 4173 --bind 0.0.0.0
```

Open `http://localhost:4173`, or deploy the root directory to any static host. Use HTTP, not a `file://` URL, because the 3D scene uses ES modules.

## Customize

- `content.js`: profile name, optional role and email, project categories and case-study content. Keep categories as `digital`, `identity`, or `editorial`.
- `index.html`: hero lettering and other page copy, original CSS artwork and structure. If changing the name, also replace the hero's individual letter spans and accessible label.
- `style.css`: local font, colors, layouts, motion, and responsive rules.
- `app.js`: accessible menu, animation control, filters, project routes/dialogs, and contact interaction.
- `stage.js`: Three.js CRT model built from geometry, original animated canvas screen, pointer tilt, and native-scroll camera. It does not intercept wheel or touch input.

The projects and bio are marked **examples**, not professional claims. Contact is a non-sending, non-storing demo until a real email is configured in `content.js`. With an email, submission opens the visitor's email application, never a backend. There are no fake social links or awards.

Project links (`#project/ruang`, `#project/sela`, `#project/titik`) support direct loads, refresh, Back and Forward. Native dialogs support Escape and restore focus.

## Motion and resilience

The hero uses one sticky WebGL canvas. Animation stops offscreen and in hidden tabs; pixel ratio is capped at 1.5 and screen-texture updates are capped below 15fps. The motion button freezes idle motion and the scroll-linked camera. Reduced-motion preference disables nonessential CSS and WebGL motion and unpins the hero. A complete CSS TV poster remains when WebGL or module loading is unavailable; all navigation, projects, and contact remain HTML.

## Checks

```sh
node --check app.js
node --check content.js
node --input-type=module --check < stage.js
git diff --check
```

No package manager, runtime CDN, analytics, or remote design assets are needed. Vendored Three.js **0.160.1**, including `RoundedBoxGeometry.js` (its import points to the local module), is MIT licensed: `vendor/THREE-LICENSE.txt`. The local Anton typeface is SIL Open Font License: `assets/ANTON-LICENSE.txt`.
