# Examples: icons in common web controls

**Optional.** Read this only when the user builds one of the controls below or asks for richer
interaction. These are showcase pieces from
[UI Components by Lordicon](https://components.lordicon.com/), made to show what the icons can
do - with more motion than most products need. Take the wiring for the control at hand, not the
amount of animation, and do not add controls or effects the user did not ask for.

The one idea worth taking everywhere: **the control's state lives in the DOM (usually ARIA), a
trigger watches it and animates the icon - neither knows about the other.**

```html
<button type="button" class="toggle" aria-label="Show password" aria-pressed="false">
    <lord-icon src="icons/eye.json" state="morph-close" trigger="follow(aria-pressed)"
               target=".toggle" aria-hidden="true"></lord-icon>
</button>
```

```js
toggle.addEventListener('click', () => {
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    toggle.setAttribute('aria-pressed', String(show)); // the icon follows on its own
});
```

What every demo does with its icons: `current-color` (the icon takes the text colour, so it
follows the theme), `target` on the whole control, `aria-hidden="true"` where the control has its
own label, and `loading="interaction"` for icons that wait for the control to be touched (they
load when the pointer, a click or focus arrives, and still play that first interaction).

In React the same: the state goes into `aria-pressed` / `aria-expanded` / `data-*` on the
element, `trigger="follow(...)"` on the icon.

## The demos

Icon `237 star` is the icon with index 237 in the library: get it with `icon_download`
(`index: 237`, `family: "system"`, `style: "outline"`). Each demo page:
`https://components.lordicon.com/demos/<slug>/`; its notes (triggers, what to know before
adapting): `https://raw.githubusercontent.com/lordicondev/ui-components/standalone/<slug>/README.md`.

| Demo (slug)          | Control                                                        | Icons and states                                                    | Triggers                                                              |
| -------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `accordion`          | headings that open sections; chevron morphs                   | 33 chevron-down `morph-direction`                                   | `follow(aria-expanded)`                                               |
| `add-new-card`       | dashed tile to add an item; plus turns on hover               | 48 plus `hover-rotation`                                            | `hover`                                                               |
| `add-to-cart`        | add-to-cart button that confirms, heart that fills            | 139 shopping-basket `morph-add`, 20 heart `morph-select`            | `follow(data-added)`, `follow(aria-pressed)`                          |
| `alert`              | messages in four types; icon plays as the alert appears       | per type                                                            | `click`, `hover`                                                      |
| `button-progress`    | download / upload button: loops while busy, then a check      | 199 download / 200 upload `loop-cycle` + `morph-check`, 24 check-circle `in-reveal` | `follow(data-stage, busy=loop-cycle, done=morph-check)`, `follow(data-shown)` |
| `categories-section` | scrolling rows of category chips; chip icon plays on point    | per chip                                                            | `hover`                                                               |
| `checkbox-list`      | options to tick; box morphs into a tick                       | 4490 check-box-empty, 4489 check-circle-empty, 4478 radio-button `morph-select` | `follow(data-checked)`                                   |
| `command-menu`       | search palette; icons react to mouse and arrow keys           | 38 cross / 25 cross-circle `in-reveal`                              | `follow(data-active)`, `follow(data-focused)`, `follow(data-clearable)` |
| `dropdown-menu`      | grouped actions from a button                                 | per item                                                            | `follow(data-active)`, `hover`                                        |
| `icon-button`        | bookmark button without a label; fills when pressed           | 400 bookmark `morph-select`                                         | `follow(aria-pressed)`                                                |
| `input-form`         | message composer with an upward menu and search               | 38 cross `in-reveal`                                                | `follow(data-focused)`, `follow(data-clearable)`, `hover`             |
| `loading-list`       | steps of a running task: spinner → tick or cross              | 4021 spinner-circle `loop-rotation-half`, 24 check-circle `morph-tick`, 25 cross-circle `morph-cross` | `follow(data-status, active=…, done=…, failed=…)` |
| `mega-menu`          | header menu opening a wide panel of links                     | 33 chevron-down `morph-direction`                                   | `follow(aria-expanded)`, `hover`                                      |
| `notification-menu`  | bell with recent notifications; rings when one arrives        | 193 bell (count), 20 heart / 199 download in rows `hover`          | `follow(data-count)`, `hover`                                         |
| `pagination`         | page navigation; highlight slides to the page                 | 2753 arrow-left `hover-slide`                                       | `click`                                                               |
| `password-field`     | password input with show/hide and errors                      | 94 lock, 69 eye `morph-close`, 260 warning-circle `in-reveal`       | `follow(aria-pressed)`, `follow(data-focused)`, `follow(data-raised)` |
| `pricing`            | plan cards; icon plays on card hover                          | 3150 puzzle-piece, 489 rocket, 314 avatars-group                    | `hover`, `target=".plan"` (the card)                                 |
| `rating`             | five stars: light up on hover, fill on choice                 | 237 star `morph-select`                                             | a custom trigger on `data-chosen` / `data-lit`                        |
| `search-bar`         | search field with a clear button                              | 19 magnifier, 38 cross `in-reveal`                                  | `follow(data-focused)`, `follow(data-clearable)`                      |
| `sidebar-navigation` | side menu; current page highlighted                           | 39 cog `hover-mechanic`, …                                          | `hover`, `follow(data-focused)`                                       |
| `simple-button`      | "Call us" button; phone rings on point                        | 140 phone                                                           | `hover`, `target=".button"`                                          |
| `star-button`        | star with a counter; fills when pressed                       | 237 star `morph-select`                                             | `follow(aria-pressed)`                                                |
| `title-with-icon`    | heading with icons between its words, playing in turn         | per word                                                            | `sequence(wait …, play, wait …)`                                      |
| `toolbar`            | tools and list styles; icons morph into place when picked     | 762 brush-alt `morph-change`, 35 pencil `morph-select`, …           | `follow(aria-pressed)`, `follow(data-selected)`, `click`              |

## Taking a demo

Every demo is a standalone Vite project:

```sh
npx giget@latest gh:lordicondev/ui-components/<slug>#standalone <slug>
```

Usually it is better to take the pattern - the markup, the attribute the icon follows, the
trigger - into the user's own code than to copy a whole demo. Get the icons through
`icon_download`, so they come in the user's account and colours.
