<!-- From the Lordicon animation lead. The rules in SKILL.md are a short form of these. -->

# Lordicon Best Practices

## 1. Icon selection and visual consistency

- Use icons from the same family and style within related groups of elements to maintain visual consistency throughout the experience.
- Maintain consistent stroke width, color palette, visual weight, size, and animation behavior.
- Match the icon to its intended meaning. For example, use a camera icon rather than a file icon when illustrating a photography-related feature.
- Use the same icon for the same action or concept throughout the project. Avoid assigning conflicting meanings to identical icons.
- Choose the appropriate icon family based on its intended purpose, display size, and visual complexity:
  - **System:** The most versatile icon family, suitable for both functional and decorative purposes. Its clean, minimal design ensures clarity across a wide range of sizes and use cases, including navigation, buttons, menus, dashboards, forms, feature cards, landing pages, and presentations. For a more decorative appearance, combine System icons with visual elements such as circular backgrounds, rounded containers, subtle gradients, or other decorative shapes.
  - **Wired:** A more detailed and expressive icon family, best suited for feature sections, landing pages, onboarding experiences, presentations, and larger illustrative elements.
  - **Doodle:** A playful and expressive icon family, best suited for informal, creative, and personality-driven experiences, storytelling, and decorative illustrations.
- Avoid using Wired and Doodle icons at small sizes, particularly in navigation, buttons, menus, and compact UI elements. Their visual complexity may reduce readability and recognizability.
- When in doubt, choose the System family.
- Different icon families may coexist when they serve clearly different purposes, such as System icons for navigation and Wired icons for feature illustrations. Avoid mixing families within the same group of elements.

## 2. Websites and mobile applications

- Prefer animations triggered by user interaction over continuously playing animations.
- On desktop, use hover-triggered animations for interactive elements such as buttons, cards, and navigation items.
- On mobile devices, use tap-triggered animations, a one-time animation when entering the viewport, occasional subtle loops, or static icons.
- When an icon belongs to an interactive card or button, trigger its animation through interaction with the entire parent component rather than just the icon itself.
- Play entrance animations once when the element first appears, unless repeated playback serves a specific purpose.
- To animate an icon's disappearance, play its available `in-reveal` animation in reverse, from the last frame to the first.
- Never loop `in-reveal` or morph animations using forward-only playback. When repeated playback is required, use a boomerang approach. For example, play the animation from the first frame to the last when the cursor enters an interactive element, and reverse it from the last frame to the first when the cursor leaves.
- When using a `loop-cycle` animation state, play it independently. Do not combine it with entrance, hover, or other animation states of the same icon.
- Use animation states and transitions to communicate meaningful changes, such as:
  - Successful form submission.
  - Adding an item to favorites.
  - Opening or closing a menu.
  - Switching between active and inactive states.
  - Loading, processing, or completing an operation.
- Keep animations associated with frequently repeated click interactions short, ideally within 500 ms. Decorative hover animations can typically last between 1.5 and 3 seconds.
- Prefer System icons for click-triggered interactions, as their animations are generally better suited to compact, responsive UI elements. Wired and Doodle icons are primarily intended for decorative and illustrative purposes and are generally less suitable for frequently repeated click interactions.
- Adjust the animation speed parameter within reasonable limits while preserving the natural character and readability of the animation. For example, shortening a 1-second System animation to 500 ms is reasonable, but compressing a 3-second animation into 500 ms is not. If an animation is too long for the intended interaction, select a more suitable icon or animation state instead.
- Never delay the execution of an action until its animation finishes. For buttons, cards, and other clickable elements that navigate to another page or cause the element to disappear, prefer hover-triggered animations over click-triggered animations, as users may not see the latter play. If the element remains visible after being clicked and changes its state, prefer an available morph animation to reflect that change. If no suitable morph animation is available, use the `hover-pinch` animation state, triggered by the click, to provide subtle visual feedback.
- For practical examples of animated UI components and micro-interactions, refer to [https://components.lordicon.com](https://components.lordicon.com).

## 3. Video and social media content

Adapt the animation sequence to the scene's duration and its role within the composition.

- **Short scenes (up to 2 seconds):** Use a single entrance animation.
- **Medium scenes (2–5 seconds):** Combine an entrance animation with a short pause and one hover animation cycle, if time permits.
- **Long scenes (over 5 seconds):** Play the entrance animation once, followed by occasional hover animation cycles separated by 1–2 seconds of inactivity.

Whenever possible, use the icon's built-in `in-reveal` animation. If the icon does not provide an entrance animation, use a subtle scale-and-opacity reveal with a gentle bounce, scaling from 0% to 110% before settling at 100%.

When an exit animation is required, play the icon's `in-reveal` animation in reverse.

Leave approximately one second between the entrance animation and the first hover animation, provided the scene duration allows it.

If continuous motion is more appropriate for the scene, consider using an available `loop-cycle` animation state instead of an entrance-and-hover sequence. The `loop-cycle` state is designed for standalone playback and must not be combined with `in-reveal`, hover, or other built-in animation states of the same icon.

Ensure that the icon remains recognizable during the animation and that its motion complements the timing of the surrounding content.

Avoid cutting an animation halfway through its movement unless intentionally transitioning to another scene.

## 4. Presentations, GIFs, and non-interactive content

- Use an entrance animation followed by occasional hover animation cycles when the icon is displayed for an extended or undefined period.
- Prefer subtle animation variants, such as `hover-pinch`, whenever available and appropriate.
- Introduce a resting period between animation cycles. Start with a 1–2 second delay, increasing it to 2–5 seconds for content that remains visible for longer periods.
- Avoid replaying the entrance animation in every cycle whenever the output format and playback environment allow it.
- If uninterrupted looping is desired, use an available `loop-cycle` animation state as an alternative to the entrance-and-hover sequence. Do not combine these approaches within the same icon's animation sequence.
- In formats that repeat the entire animation sequence, ensure the transition between the last and first frames feels natural.
- Avoid animating multiple icons simultaneously on the same slide unless their animations form a coordinated sequence.

## 5. Continuous looping animations

- Avoid continuous loops as the default animation behavior.
- Use uninterrupted loops primarily for elements that communicate ongoing activity, such as loaders, processing indicators, or active system states.
- When a seamless continuous loop is required, prioritize icons with a `loop-cycle` animation state, as these animations are specifically designed for continuous playback.
- **Always treat `loop-cycle` as a standalone animation state. Never combine it with `in-reveal`, hover, morph, or any other animation state of the same icon. Unlike entrance and hover animations, `loop-cycle` animations are not designed to transition between animation states.**
- Never loop `in-reveal` or morph animations without reversing playback. These animations have distinct starting and ending states. Use forward and reverse playback to create a seamless boomerang sequence when repetition is required.
- For animations originally designed for occasional playback, introduce a resting period between cycles.
- Stop or pause animations when they no longer serve a purpose.
- Remember that excessive repetitive motion can distract users, increase cognitive load, and negatively affect people with attention or motion sensitivity.

## 6. Accessibility

- Respect the user's reduced-motion preferences, including `prefers-reduced-motion` on the web.
- Provide a static alternative or simplified transition whenever motion is not essential.
- Do not rely exclusively on animation or color to communicate important information, system states, or errors.
- Ensure sufficient contrast between the icon and its background, with its own colours or the ones applied.
- Provide accessible labels for meaningful icons and icon-only buttons.

## 7. Customization and visual hierarchy

- Adapt icon colors to the project's existing brand guidelines and design tokens.
- Keep stroke widths and perceived visual weight consistent across related icons.
- Ensure icons remain recognizable at their final display size.
- Avoid placing highly detailed icons inside small buttons or navigation elements.
- Use larger, more expressive icons when illustrating features, benefits, or complex concepts.
- Consider the icon's display size when deciding whether to animate it. Larger decorative icons benefit from animation, while very small (less than 24px) functional icons can remain static, as their motion may be barely noticeable.
- In websites, application interfaces, and presentations, avoid excessive simultaneous animations that could distract users from the primary content or interaction. In video, social media, and motion graphics, multiple animated icons can be used simultaneously when they complement the composition and storytelling. Ultimately, the reviewer should evaluate the final result and decide what feels appropriate for the project.
- Use subtle staggered animations when presenting multiple related icons to guide the viewer's attention naturally.
- Avoid combining multiple competing animation effects on the same element.

## 8. Final validation

Before completing an implementation, verify that:

- The selected icons communicate the intended meaning.
- The icon families, styles, colors, and sizes are visually consistent.
- The animation behavior is appropriate for the target medium.
- The animations support rather than distract from the primary content.
- The selected animation states and file formats are available and supported.
- Any `loop-cycle` animation state is played independently, without being combined with other animation states of the same icon.
- Repeated `in-reveal` and morph animations use forward and reverse playback rather than forward-only loops.
- Output formats other than Lottie JSON and SVG are generated using appropriate rendering or conversion tools.
- The experience remains usable without animation.
- The implementation respects accessibility, performance, and licensing requirements.
