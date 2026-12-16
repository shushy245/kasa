# kasa - the design export

the finished mvp design, exported from claude's design canvas on 24 november 2026 (stage 6b) and again on 14 december 2026, after the canvas fix pass (stage 6c, canvas version 1797382953-54b9, same files as 1797249447-fced; see `docs/qa/prototype_qa.md` and `docs/qa/canvas-fix-plan.md`). the canvas is the source of truth for what screens show and say. a design change goes to the canvas first, then a re-export here, then code. sample values on every screen come from `docs/product/seed-story.md`. every file here is a byte copy of the canvas file, checked against the hash the canvas reports. `SHA256SUMS` lists them.

## what's here

- `system/` - the "kasa" design system: `tokens.json` (light and dark color, type, spacing, radius, motion), `README.md` (the laws, the feel, the voice, navigation, the seed cast). the laws are binding on every screen.
- `canvas/` - the "kasa mvp" canvas.
  - components: the files named in capitals (`Button.dc.html`, `RevealCard.dc.html` ...). screens import them with `<dc-import name="...">`. in code, each becomes one real component.
  - screens: `{number}-{name}.dc.html`, numbered as in bible §19 and `docs/product/mvp-screens-spec.md`. each takes a `theme` prop (light | dark). nine of them also take `show`, which picks one state for the paired panels.
  - `{n}-{name}.dark.dc.html` - the dark artboard, a two-line import of the screen with `theme="dark"`.
  - `{n}-{name}.he.dc.html` - one hebrew rtl artboard per page, proving the mirroring.
  - `11-p1` to `11-p6` - the six paired panels (bible §19, "paired rendering"), finder and household on one timeline.
  - `canvas.json` - the canvas layout: pages and artboards.
  - `image-slot.js` - the canvas's photo slots. design only, not for the app.
- `checks/` - `check.py` is the design master prompt's §7 check (text between tags). `props_check.py` checks copy passed as props and inside scripts, which `check.py` doesn't read. most copy here is passed as props, so `props_check.py` is the real check. carry both into the frontend lint.

## how to read a screen

each `.dc.html` is plain html with inline styles, `{{ }}` bindings, `<sc-if>` / `<sc-for>` blocks and a `data-props` script holding the props and their defaults. colors come from tokens through `c.*`. read the markup for layout and copy, the props for states.

## what the design is, and isn't

- it is the visual and copy reference for every [mvp] screen. behaviour comes from the bible and the screens spec. where the design and the bible disagree, the bible wins.
- copy on screens is english, with one hebrew artboard per page. hebrew copy for everything else is written per language at build (bible §14), never translated.
- photos are labelled slots. real photos come later.
- `docs/product/working-state.md` §4.11 lists only what has no place on a canvas: real data in place of seed values, and the real device's status bar.
- four components keep a bracketed default (the expander's is now empty) (`[the ping]`, `[the friend's line]` ...). every screen overrides it or keeps it hidden. `props_check.py` reports them; that's expected.
