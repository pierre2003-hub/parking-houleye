---
name: web-animation
description: Design and implement polished, precisely timed, accessible web animations with Anime.js. Use for interface motion, transitions, scroll-triggered effects, and animation performance work.
---

# Web animation

Use motion to clarify hierarchy, show cause and effect, give feedback, and make the application feel cohesive. Create expressive, polished animation when the brief calls for it, without sacrificing usability, accessibility, or performance. Prefer a few intentional, well-choreographed moments over constant movement.

## Inspect before animating

1. Inspect the framework, installed Anime.js package and exact version, bundler, existing animation utilities, design tokens, and component lifecycle patterns.
2. Read the official Anime.js documentation for the installed version before using its API. Anime.js major versions differ: do not mix examples, method names, easing names, or lifecycle behavior from different versions.
3. Identify the animation's purpose, trigger, target, start/end states, coordinate space, duration, easing, and behavior on interruption or reduced motion before implementation.
4. Reuse existing motion and design tokens. Do not add a competing animation library when Anime.js or the project's existing solution already covers the need.

## Motion design and timing

- Give every animation a purpose: communicate state change, guide attention, establish spatial continuity, or provide meaningful feedback. Keep critical information available without waiting for decorative motion to finish.
- Establish a hierarchy: animate the primary subject first, then supporting content. Use coordinated timing and restrained stagger; do not animate every visible element at once.
- Select duration and easing for the element's purpose, distance, and perceived weight. Use direct, responsive feedback for controls; use longer choreography only for non-blocking entrances or storytelling.
- Treat these as starting ranges, not mandatory values: small interaction feedback around 100–200 ms, common component transitions around 150–300 ms, and larger entrances around 250–600 ms. Measure in milliseconds, centralize the values, and adjust to the actual interface and user testing.
- Prefer easing that communicates intent: deceleration for elements arriving, acceleration for elements leaving, and a restrained in/out curve for reversible transitions. Reserve overshoot, spring, elastic, or bounce motion for cases where the product's tone supports it.
- Make motion feel connected to layout and interaction. Preserve a clear visual origin and direction, use a deliberate transform origin, and avoid arbitrary movement that makes content appear detached from its control.
- For a stagger with `n` targets, duration `D`, and start interval `S`, calculate the final start as `(n - 1) × S` and total sequence duration as `D + (n - 1) × S`. Use `S < D` for overlap and `S > D` for gaps. Recalculate when the target count changes; do not use a fixed delay list that breaks on other screen sizes.
- Account for sequencing and overlap explicitly. If a sequence contains an entrance, hold, and exit, document each interval and the total so delays do not accidentally compound.
- Keep timing calculations in one consistent unit (milliseconds for Anime.js durations/delays) and distances in a defined coordinate system. “Pixel-perfect” motion is not a physical millimeter measurement: browser pixels vary with device scale and viewport. Prefer CSS pixels or tokenized responsive units; use physical units only for print-specific work.

## Tokenize motion values

Use the application's motion tokens or create a small semantic set in its existing token system. Centralize durations, easing curves, stagger intervals, and reusable distances. Do not scatter one-off timing, distance, or easing values through components.

For example, define values centrally (in the project's existing CSS and/or typed token module):

```css
:root {
  --motion-duration-feedback: 160ms;
  --motion-duration-enter: 320ms;
  --motion-stagger-list: 40ms;
  --motion-distance-enter: 0.75rem;
  --motion-easing-enter: cubic-bezier(0.16, 1, 0.3, 1);
}
```

```ts
export const motionTokens = {
  duration: {
    feedback: 160,
    enter: 320,
  },
  stagger: {
    list: 40,
  },
  distance: {
    enter: "0.75rem",
  },
  easing: {
    enter: "out(3)",
  },
} as const;
```

The snippets illustrate token placement, not values to copy into every project. Keep CSS and JavaScript token values in sync using the project's established source of truth. If Anime.js requires a number or a different easing format, use the installed version's documented format and convert or expose the shared token through an existing helper; do not pass an unsupported CSS value or duplicate constants silently.

## Anime.js implementation

- Use Anime.js for the animation engine and follow the installed major version's documented API. Keep Anime.js-specific orchestration in a focused helper or component rather than spreading timeline details through unrelated UI.
- Target elements through framework refs or explicit element references when possible. If selectors are used, scope them to the owning component and ensure they cannot unintentionally select duplicate or unrelated elements.
- Animate compositor-friendly properties such as `transform` and `opacity` by default. Animate layout-affecting properties (for example, dimensions or positional layout) only when necessary; measure the effect on layout and rendering.
- Define clear initial and final states, and ensure the final state remains correct if an animation is skipped, cancelled, interrupted, or the user navigates away.
- Handle repeated triggers, overlapping animations, and stale targets deliberately. Cancel, replace, or finish a previous animation using the API documented for the installed version.
- In React or another component framework, initialize animations only after elements exist, avoid DOM mutation during render, and clean up timers, observers, and Anime.js instances during teardown. Use the framework's established lifecycle pattern; do not assume Anime.js API or cleanup names from another version.
- Use scroll-triggered animation sparingly. Prefer the installed version's documented scroll integration or existing project utilities; avoid adding per-element scroll listeners and disconnect observers on teardown.
- Avoid animating layout properties on large lists, huge SVG trees, or many simultaneous targets without profiling. Avoid infinite loops for decoration; stop or pause them when hidden or offscreen, and provide a user control when motion persists or could distract.

Version-specific example (Anime.js v4 API only):

```ts
import { animate } from "animejs";
import { motionTokens } from "./motion-tokens";

animate(".hero-title", {
  opacity: [0, 1],
  translateY: [motionTokens.distance.enter, 0],
  duration: motionTokens.duration.enter,
  ease: motionTokens.easing.enter,
});
```

Use this example only if the project has Anime.js v4 and the installed documentation confirms these options. For other versions, translate the intent to that version's documented API rather than copying the syntax.

## Accessibility and UX

- Respect `prefers-reduced-motion`. Provide a meaningful reduced-motion path in both CSS and JavaScript-triggered animations; do not assume disabling CSS transitions also disables Anime.js.
- For reduced motion, remove nonessential travel, parallax, zoom, and looping effects. Preserve state feedback and content visibility; a simple opacity change or immediate final state may be more appropriate.
- Do not make information, navigation, focus, or task completion depend on animation. Ensure controls remain usable while motion is in progress.
- Avoid flashes, rapid repeated movement, large unexpected zooms, and parallax that can cause discomfort. Provide pause/stop controls for persistent nonessential motion.
- Maintain readable contrast and stable layout during entrances. Do not hide essential content indefinitely behind a failed, delayed, or skipped animation.
- Motion must not replace conventional hover, focus-visible, active, disabled, loading, success, and error states. Keep keyboard behavior and semantic markup intact.

## Performance and measurement

- Keep animations short and targeted. Prefer `transform` and `opacity`; changes that trigger layout or paint should be an intentional, measured choice.
- Do not apply `will-change` broadly or permanently. Add it only for a measured case and remove it when the animation ends if the implementation requires it.
- Avoid JavaScript work on every frame unless the effect genuinely needs it. Prefer Anime.js's documented engine and browser-composited properties over hand-written animation loops.
- Test on representative devices and viewport sizes, including lower-powered hardware when available. Check for dropped frames, layout shifts, long main-thread tasks, and excessive simultaneous animations.
- Verify the measured timing and sequence, not just that an animation appears. Confirm interruptions, repeated activation, route changes, reduced motion, and the final visual state.

## Verification checklist

- Does the motion have a clear UX purpose and match the product's visual direction?
- Are duration, easing, distance, stagger, and sequence totals explicit and tokenized?
- Is the installed Anime.js version used consistently?
- Are targets scoped, lifecycle cleanup handled, and interrupted animations safe?
- Does reduced-motion mode remove nonessential motion without hiding content or feedback?
- Are layout cost, responsiveness, keyboard use, and final states verified?

## References

Use the official Anime.js documentation matching the installed package version:

- [Anime.js documentation](https://animejs.com/documentation/)
- [Anime.js repository](https://github.com/juliangarnier/anime)
- [MDN: `prefers-reduced-motion`](https://developer.mozilla.org/docs/Web/CSS/@media/prefers-reduced-motion)
- [MDN: High performance animations](https://developer.mozilla.org/docs/Web/Performance/Guides/CSS_JavaScript_animation_performance)
