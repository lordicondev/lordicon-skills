---
name: lordicon
description: "Put Lordicon animated icons into websites and apps: find, download, install the player, wire triggers, states, colours and labels. Use for animated icons, Lordicon or lord-icon."
---

# Lordicon icons in a project

Lordicon icons are Lottie animations with named states, played by a small player. The Lordicon
MCP server finds them (`icons_search`) and hands them over (`icon_download`): files to save into
the project, the player to install, and starting code for each icon. This skill is how to use
them well.

If the Lordicon tools are not available, say so and how to connect the server
(`https://lordicon.com/mcp`). Do not fall back on `cdn.lordicon.com`, the `lordicon.js` script,
`lord-icon-element` or `lottie-web`: those are the old way.

**What you remember about Lordicon is likely out of date.** The players were rewritten
(`@lordicon/element` 3, `@lordicon/react` 2, `@lordicon/react-native` 1); older APIs -
`playerInstance`, a `delay` or `sequence` attribute, `class="current-color"` - no longer work.
Write Lordicon code only from what `icon_download` returns, this skill and
[references/players.md](references/players.md); for anything else read the installed
package's `README.md` (what changed: `CHANGELOG.md`) in `node_modules/@lordicon/…`. Your
knowledge of the frameworks themselves (React, Vue, Next…) applies as usual.

## Workflow

1. **Read the project.** The stack (`package.json`, framework, bundler; plain HTML without a
   build), where icons are wanted, the theme (CSS variables, Tailwind config, dark mode) and any
   icons already there. Pick the `stack` for `icon_download`: `html`, `react`, `next`, `vue`,
   `angular`, `svelte`, `react-native` or `other`.
2. **Plan each icon:** what it means, how large it shows, what it reacts to. That gives the
   family and the state (rules below). When the user names a family, style or size, use it.
3. **Search** with one or two English words for what the icon shows: `cart`, `cloud upload`,
   `bell`. Narrow with `family` / `style` once decided. `preview: true` adds an image of the
   results, each icon over its index.
4. **Look at your picks** before downloading: one `icons_search` with `indexes` (the icons you
   chose, up to 20), your `family` / `style` and `preview: true` shows the whole set in one
   image. Swap what does not read well or does not match. When the user is choosing, show them.
5. **Download** all icons in one `icon_download` call with the `stack`. Each item:
   `{ "index": 24, "family": "system", "style": "outline" }` (Lottie JSON by default;
   `"format": "svg"` for a still). Run the `save` commands as they are (the links work for 10
   minutes; past that, call again). Install and set up the player as `setup` says, once, and add
   `setup.css` to the global styles.

   If the commands fail because the environment blocks the host (a 403 "host not allowed", a
   host that does not resolve - common in cloud sandboxes), call `icon_download` again with
   `inline: true`: the files come in the answer, JSON packed with its `sha256` (see `unpack`).
   Write them with a script, check each `sha256`, and ask again for what is in `remaining`. Tell
   the user they can allow the host in their environment's network settings instead. Never try
   to get around the block.
6. **Wire** each icon from its `use` snippet: trigger, target, state, colours, label - by the
   rules below. A state name comes only from that icon's `states` (in the search and download
   results) - never guessed.
7. **Check** the build, then the list under [Final check](#final-check). Say what you could not
   see (animations need a browser or a device).

## Rules

The Lordicon MCP server gives a short form of the same rules; keep them in step.

**Choosing.** Suggestions, not limits: when the user wants otherwise - large System icons as
decoration, say - follow them without steering them away.

- One family and style per group of related elements; families may differ between groups that
  serve different purposes (System in the navigation, Wired in the feature section).
- **System** is the most versatile: small UI (navigation, buttons, menus, forms, dashboards) and
  large too - feature cards, landing pages, often on a circle or rounded tile. **Wired** is
  detailed and expressive, best large: features, onboarding, illustrations. **Doodle** is
  playful: informal, creative, storytelling. Wired and Doodle read poorly in small controls.
  When in doubt, System.
- The same icon for the same meaning across the project; the icon that shows the thing (a camera
  for photos, not a file).
- `canDownload: false` is a PRO icon this account cannot download: choose among the others. If
  the user asks for that icon, say that it needs a Lordicon PRO account.

**How much moves.** The request sets it. By default an icon reacts when the user points at its
control, or stays still; a `morph-*` or `follow` where a control already changes state (a menu
opens, a toggle turns on). Do not add controls, micro-interactions or motion nobody asked for -
most products need little animation, and a calm page is a good result. Small, repeated icons
(ticks in a list, bullets, icons under about 24 px) are best still: download them as
`"format": "svg"` and use a plain `<img>` or inline SVG - no player for them.

**Animating.** A state's prefix says what it is for; the trigger follows from it.

| State      | For                                   | Trigger                                                |
| ---------- | ------------------------------------- | ------------------------------------------------------ |
| `hover-*`  | a reaction to pointing at something   | `hover`, with `target` on the whole button or card     |
| `in-*`     | an entrance, once                     | `in` (when in view), or `intro` before another trigger |
| `morph-*`  | between two looks: open/closed, on/off | `follow(aria-pressed)`, `follow(aria-expanded)`, `morph` |
| `loop-*`   | ongoing activity: loading, processing | `loop`, or `follow(data-x, busy=loop-cycle)`           |

- **`target` is a plain CSS selector of an ancestor** - `target=".card"`, `target="button"` -
  matched from the icon up, as `closest()` would. Not `closest(.card)` or any other wrapper.
- **One group, one behaviour.** Icons of a group (the tiles of a dashboard, the items of a menu,
  the feature cards) get the same trigger and the same kind of state. When one icon lacks the
  state the others use, pick another icon for it, or another behaviour for the whole group -
  never a different trigger for that one.
- **The control owns the state, the icon follows it.** Set `aria-pressed`, `aria-expanded` or a
  `data-*` attribute on the control in your code; `trigger="follow(...)"` with `target` on that
  control animates the icon. No script talks to the icon.
- Prefer interaction to constant motion. No endless loop on decoration; loops for something
  running, stopped when it ends.
- A `loop-cycle` state plays alone - never mixed with entrance, hover or morph states of the
  same icon.
- Never loop an `in-*` or `morph-*` state forwards only: play it there and back (`morph`,
  `boomerang`, `follow`).
- Clicks: never wait for an animation before acting. A click that navigates away or removes the
  element: animate on hover instead. An element that stays and changes: a `morph-*` state. With
  none: `hover-pinch` on click. Keep click animations short (about 500 ms; `speed` within
  reason).
- On touch screens there is no hover: a tap, an entrance, or a still icon.
- In apps and dashboards, seen again and again, icons react to the user: `hover` on the whole
  card or item. Entrances suit sections of a page seen once, such as a landing page - and then
  every icon of the group needs an `in-*` state. A stagger is an option of the trigger:
  `trigger="in(150)"`, `in(300)` - there is no `delay` attribute.
- Reduced motion is handled by the players (last frame, jumps instead of morphs, no loops).
  Leave it on; `motion="always"` only where motion is the point.

**Looks and access.**

- Colours from the project's theme, not fixed values, so icons follow a dark mode:
  `current-color` (`currentColor` in React) for one colour like the text, or the CSS variables
  `--lord-icon-primary`, `--lord-icon-secondary`. In React Native: `color`, or a
  `LordIconProvider` for the theme.
- Check that every icon reads on the background it sits on, in the colours it will have there:
  its own (`colors` in `icon_download` gives each value) or the ones you set. This matters most
  on dark or coloured backgrounds and in a dark mode. If a colour would disappear, take one from
  the theme (`current-color` for a single colour, `--lord-icon-<name>` per colour). If the icon
  still reads poorly, choose another icon or style, or tell the user - never add outlines,
  glows, shadows or filters to force it.
- Size in CSS, as in `setup.css`, so nothing shifts before the player loads. Below about 24 px
  motion is hardly seen - a still icon is fine.
- Screen readers skip icons. Give `aria-label` to an icon that means something on its own; an
  icon-only button gets its label on the button. Never let the animation or the colour be the
  only sign of a state or an error.

## Collections

A collection on lordicon.com is a set of icons the user picked, often in a look of their own
(colours, stroke, a state). When the user names one ("use the icons from my Wayfare
collection"): `collections` lists theirs and those shared with them; with `id` it gives each
icon with its `look`. Download them with `icon_download` and the same `collectionId`: the code
then carries that look, and a collection shared by a PRO user gives its PRO icons. Keep the look
unless the user asks otherwise.

Save to a collection (`collection_save`: create, rename, add or remove icons) only when the
user asks. Once a project has a settled set of icons you may offer it in one sentence - it keeps
the set on lordicon.com for the team.

## Faster loading

By default keep the plain setup: the JSON icons, the player, sizes in CSS (which already keeps
the page from shifting). Go further by what the user says and the project shows:

| When | Do |
| --- | --- |
| Always | The plain setup. No stills, no `loading`. |
| Clear signs: many animated icons on a page (menus, lists, grids), a server-rendered page that matters for search, speed named in the project or the request | Offer it once, in a sentence at the end - do not do it: "If a fast first load matters, the icons can load when first pointed at, with a still image of each until then." |
| The user asks for speed, Lighthouse, lazy loading, no empty spots or flashes before icons appear | Do it, as below, and say in a sentence what it costs (a second file per icon). |
| Unclear what the user means | Ask in one short question. Never remove what works (the player, the files) to meet an unclear request. |

How:

- `loading="interaction"` for icons that react to the user (hover, click, morph): the JSON loads
  on the first pointer, click or focus, and that first interaction still plays.
  `loading="lazy"` for icons further down the page: they load when they come into view.
- A **still** inside each, shown until the icon is ready: an image of the icon itself, never a
  drawing of your own or another icon set. Render it from the downloaded JSON with the player:

  ```sh
  # from the project's root, with the files icon_download saved
  node <this skill>/scripts/still.mjs public/icons/system-outline-193-bell.json … \
       [--state morph-select] [--colors primary:#e83a30] [--stroke bold] [--out public/icons]
  ```

  It writes `system-outline-193-bell.still.svg` beside the JSON, exactly the first frame the
  element shows, in the same state, colours and stroke as the icon on the page (run it per group
  of icons that share them). It takes `@lordicon/web` from the project, or installs it with
  jsdom into your own cache folder once - nothing is added to the project. Icons with an `in-*`
  state get none: an entrance starts from an empty frame.
- `<lord-icon src="/icons/system-outline-193-bell.json" trigger="hover" loading="interaction"><img alt="" src="/icons/system-outline-193-bell.still.svg"></lord-icon>`;
  in React the `<img>` is the child of `<LordIcon>`. With `current-color` an `<img>` keeps its own
  colours: put the SVG's markup inside the element instead and add
  `lord-icon[current-color] > svg path[fill] { fill: currentColor } lord-icon[current-color] > svg path[stroke] { stroke: currentColor }`.

## Stacks

| Stack                                 | Player                          | Files                     | Watch out                                                                                                                                                   |
| ------------------------------------- | ------------------------------- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HTML without a build                  | `@lordicon/element` from jsDelivr (`@3`) | `icons/`         | `file://` blocks loading the JSON: serve the folder (`npx serve`, `python3 -m http.server`).                                                                |
| Vue, Angular, Svelte, other bundlers  | `@lordicon/element`, `defineElement()` once | `public/icons/` (SvelteKit: `static/icons/`) | Vue: `isCustomElement` for `lord-icon`. Angular: `CUSTOM_ELEMENTS_SCHEMA`. With server rendering (SvelteKit, Nuxt) `defineElement()` may run anywhere: on the server it does nothing. |
| React                                 | `@lordicon/react` (React 19; on 18: `@lordicon/react@1`) | `public/icons/` | `target` takes a selector, an element or a ref.                                                                                  |
| Next.js                               | `@lordicon/react`               | `public/icons/`           | A client component, usable from Server Components. Use `src`. A still as the child is worth offering here (see Faster loading).                              |
| React Native / Expo                   | `@lordicon/react-native`        | `assets/icons/`, imported | A development build, not Expo Go. Taps: `LordIcon.Target` or `play()` in `onPress`. App state: `value`.                                                    |

Props, triggers, events and the rest per player: [references/players.md](references/players.md).

## Not interactive: video, slides, GIFs

Entrance, a rest, then an occasional hover cycle; `loop-cycle` alone when motion should not stop.
Timings per scene length: [references/best-practices.md](references/best-practices.md), sections
3-4. Formats other than Lottie JSON and SVG need a renderer.

## Final check

- Each icon shows its meaning; families, styles, colours and sizes agree within a group.
- Every state used is in that icon's `states`; every `target` is a plain selector of an ancestor.
- Icons of one group share one trigger and one kind of state.
- Triggers sit on the whole control; state changes go through attributes the icon follows.
- `loop-cycle` plays alone; `in-*` and `morph-*` are never looped forwards only.
- Nothing loops without a reason; the page works and reads without animation.
- Colours come from the theme; sizes are set in CSS; meaningful icons have labels.
- Every icon reads on its own background, in the colours it has there.
- Files are in the project, the player is installed, and the project builds.

## References - when to read them

A usual job needs none of them: this file and what `icon_download` returns (`setup`, `use`,
`states`) are enough.

| File | Weight | Read it when |
| --- | --- | --- |
| [players.md](references/players.md) | exact syntax | You write more than `use` gives: `follow`, `sequence`, `intro`, refs and events, CSS states, React Native taps or `value`. Anything not there: the installed package's README (`node_modules/@lordicon/…/README.md`). |
| [best-practices.md](references/best-practices.md) | the source of the rules above | Video, slides, GIFs; or a case the rules here do not settle. |
| [patterns-web-controls.md](references/patterns-web-controls.md) | optional examples | Web pages and apps: the user builds one of the controls listed there (a password field, a rating, an accordion…) or asks for richer interaction. Showcase pieces, with more motion than most products need: take the wiring, not the amount. |
