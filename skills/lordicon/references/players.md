# Lordicon players

Which package to use, and what each one takes. The full references are the packages' READMEs
(on npm, and in `node_modules/<package>/README.md` once installed - read them for anything not
here).

| Package                  | For                                                                    |
| ------------------------ | ---------------------------------------------------------------------- |
| `@lordicon/element`      | The web: `<lord-icon>`, any framework or none. The default.            |
| `@lordicon/react`        | React and Next.js (React 19; on React 18 `@lordicon/react@1`).          |
| `@lordicon/react-native` | React Native and Expo (iOS, Android, react-native-web).                |
| `@lordicon/web`          | Playing an icon from JavaScript without an element (a canvas of your own, a custom player). Rarely needed in an app. |
| `@lordicon/runtime`      | The engine under the players - for player authors only. Never for an app. |

## `@lordicon/element`

```sh
npm install @lordicon/element
```

```js
import { defineElement } from '@lordicon/element';
defineElement(); // once, in the browser; on a server it does nothing
```

Without a build: `<script type="module" src="https://cdn.jsdelivr.net/npm/@lordicon/element@3"></script>`
(it defines the element itself; `@3` keeps the major version).

```html
<lord-icon src="/icons/lock.json" trigger="hover"></lord-icon>
```

| Attribute       | Value                                                                           |
| --------------- | ------------------------------------------------------------------------------- |
| `src`           | URL of the icon's Lottie JSON (or the `icon` property with the data).           |
| `trigger`       | What plays it (below).                                                          |
| `state`         | Which of the icon's animations - a name the icon lists in its `states`; without it, the default. `*` all of them. |
| `target`        | A plain CSS selector of the ancestor the trigger follows: `.card`, `button` - not `closest(...)`. The property takes an element. |
| `colors`        | `primary:#ff5a36,secondary:red`                                                 |
| `stroke`        | `light`, `regular`, `bold` (icons that have it: Wired, not System).             |
| `speed`         | Playback speed, `1` by default.                                                 |
| `current-color` | The icon takes `color` from the page, like text.                                |
| `intro`         | A state played once when the icon comes into view, before the trigger.          |
| `loading`       | `lazy` (when in view), `interaction` (on pointer, click or focus), `delay:500`. |
| `motion`        | `always`: animate even when the viewer asked for less motion.                   |

`intro`, `loading` and `motion` are read when the icon loads.

**Triggers.** A name with options in parentheses; the first option may go without its name
(`loop(1000)` = `loop(delay=1000)`).

| Trigger         | Plays                                                                   | First option |
| --------------- | ----------------------------------------------------------------------- | ------------ |
| `hover`         | once, when the pointer enters the target or keyboard focus lands on it  |              |
| `click`         | once per click                                                          |              |
| `in`            | once, when half of the icon has scrolled into view                      | `delay`      |
| `loop`          | over and over                                                           | `delay`      |
| `loop-on-hover` | over and over while the pointer is on the target                        | `delay`      |
| `morph`         | to the second look on pointer enter, back on leave                      | `ratio`      |
| `boomerang`     | there and straight back on pointer enter                                | `ratio`      |
| `follow`        | in step with an attribute on the target, `aria-pressed` by default      | `attr`       |
| `sequence`      | a script: `sequence(play in-reveal, wait 500, play hover-jump)`         | `steps`      |

**`follow`** reacts to the attribute's value:

- `"true"` / `"false"`: a `morph-*` state morphs there and back; another state plays once when
  the value turns true.
- a number: an entrance (the `state`) when it leaves zero, a nudge (the default state) when it
  goes up, nothing when it goes down - for counts and badges.
- a map: `follow(data-stage, busy=loop-cycle, done=morph-check)` - a `loop-*` state loops while
  the value holds and finishes its round, a `morph-*` state goes there and back, another plays
  once.

**`sequence`** steps: `play [state] [reverse | there | back | <from>-<to>]`, `show [state]
<frame | start | end | there>`, `wait <ms>`, `stop`. The script repeats unless it ends with
`stop`. `intro` takes `delay=300` and `after=.card` (wait for the card's own animation).

**Script.** `play({ state, reverse, from: 'start' })` (queued until ready; resolves `false` if
cut short), `pause()`, `stop()`, `seek('end' | 'start' | frame)`, `load()`, `readyPromise`,
`states`, `player`. Events: `ready`, `complete`, `error`, `state`, `trigger`.

**CSS.** `lord-icon:state(ready)` - also `waiting`, `loading`, `error`, `intro`, `playing`.
Colours: `--lord-icon-primary`, `--lord-icon-secondary`, …. Light DOM inside the element shows
until the icon is ready: a still of the icon, rendered with `scripts/still.mjs` (SKILL.md, Faster
loading) - with `loading` it stands in until the JSON loads. Before the script loads the element has no size:

```css
lord-icon { display: inline-block; width: 32px; height: 32px; }
lord-icon:not(:defined) > * { width: 100%; height: 100%; }
```

**Reduced motion:** one-shot animations show their last frame, morphs jump, loops and intros
stay still. **Screen readers** skip icons; `aria-label` for one that means something.

**Custom triggers:** subclass `BaseTrigger`, register with `defineElement({ triggers: { name: Class } })`.

**Frameworks:** Vue - `compilerOptions.isCustomElement: (tag) => tag === 'lord-icon'` (in
`vite.config` for `@vitejs/plugin-vue`); Angular - `CUSTOM_ELEMENTS_SCHEMA` in the components
that use it; Svelte / SvelteKit - `defineElement()` anywhere (on a server it does nothing); SvelteKit
serves files from `static/`, plain Vite from `public/`.

## `@lordicon/react`

```sh
npm install @lordicon/react
```

```tsx
import { LordIcon } from '@lordicon/react';

<LordIcon src="/icons/lock.json" trigger="hover" />;
```

A thin layer over `<lord-icon>`: the same triggers, states and options. Differences:

| Element                         | React                                      |
| ------------------------------- | ------------------------------------------ |
| `current-color`                 | `currentColor`                             |
| `colors="primary:#f00"`         | `colors={{ primary: '#f00' }}` (or the string) |
| `icon.target = element`         | `target` - a selector, an element or a ref |
| `icon.play()`, `icon.states`    | `ref.current.play()`, `ref.current.states` |
| `addEventListener('complete')`  | `onReady`, `onComplete`, `onError`, `onState`, `onTrigger` |

- `src` keeps the JSON out of the bundle; `icon` takes the data (keep the same object between
  renders).
- Size: 32 × 32 by default; set `width` / `height` in CSS, `className` or `style`; `1em` sizes
  it like the text around it.
- **State from React:** React owns it, the button carries it, the icon follows -
  `<button aria-pressed={on}><LordIcon trigger="follow" target="button" state="morph-heart" … /></button>`.
  Disclosures and menus: `trigger="follow(aria-expanded)"` (Radix, shadcn/ui, Headless UI and
  React Aria set these attributes already).
- **Server rendering (Next.js):** the package is `'use client'`, so Server Components can render
  it; prefer `src`. Children show until the icon is ready - a still of the icon, rendered with
  `scripts/still.mjs`, in the same size: `<LordIcon src="/icons/lock.json" trigger="hover"><img alt="" src="/icons/lock.still.svg" /></LordIcon>`.
  Give both a size in CSS (the rule above).

## `@lordicon/react-native`

```sh
npx expo install @lordicon/react-native   # Expo
npm install @lordicon/react-native        # bare React Native; then cd ios && pod install
```

React Native 0.82+ with the New Architecture, React 19. **Expo needs a development build**
(`npx expo run:ios`, `run:android` or EAS), not Expo Go.

```tsx
import { LordIcon } from '@lordicon/react-native';
import lock from './assets/icons/lock.json';

<LordIcon icon={lock} trigger="in" size={48} />;
```

| The icon should…                                      | Use                                              |
| ----------------------------------------------------- | ------------------------------------------------ |
| animate on its own: enter, loop, a script             | `trigger`: `in`, `loop`, `sequence`; or `intro`  |
| react to a tap of any button                          | the ref: `icon.current?.play()` in `onPress`     |
| react to tap, hover or focus in a button of your own  | `LordIcon.Target` as that button, and a `trigger` |
| show app state: selected tab, on/off, busy, a count   | `value`                                          |

- A touch belongs to the button: `hover` plays nothing without a `LordIcon.Target` around the
  icon. On touch, `hover` plays once on a tap, `morph` there and back.
- `value`: boolean + `morph-*` → second look while true; boolean + `loop-*` → loops while true;
  a number → plays when it goes up; a string → states by value with
  `trigger="follow(busy=loop-cycle, done=morph-check)"`.
- Colours: `colors={{ primary: … }}`, `color` (the whole icon in one colour), `stroke`;
  `LordIconProvider` for a theme (`useColorScheme()`).
- Tabs: `useTabFocus(navigation)` as the `value` of a `morph-select` icon in `tabBarIcon`.
  Recycled lists: `recyclingKey={item.id}`.
- Accessibility: `accessibilityLabel` makes it an image with that label; reduced motion is
  respected.
- Web (react-native-web): Vite / webpack copy the engine files; Expo web needs
  `"postinstall": "lordicon-assets public/lordicon"` and `<LordIconProvider assets="/lordicon/">`.
- Not yet: `loading`, SSR, CSS. Coming from `@lordicon/react`: `icon={json}` for `src`,
  `LordIcon.Target` / `value` for `target` / `follow`, `color` for `currentColor`.

## `@lordicon/web`

```js
import { Player } from '@lordicon/web';

const player = new Player(container, data); // data: the Lottie JSON
container.addEventListener('pointerenter', () => player.play());
```

States, colours, stroke, playback and events from JavaScript, without an element. Use it only
when `<lord-icon>` does not fit (a canvas pipeline, a player of your own).
