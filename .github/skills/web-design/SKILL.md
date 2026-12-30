---
name: web-design
description: Design and implement polished, responsive, accessible web interfaces using Flowbite components, tokenized CSS, and UX best practices. Use for web UI design, page implementation, component styling, visual refreshes, and design-system work.
---

# Web design

Create clear, usable web interfaces that fit the product, its users, and the existing codebase. This skill applies to landing pages, dashboards, forms, navigation, product pages, and reusable UI components.

## Before designing or coding

1. Inspect the existing framework, installed Flowbite package and version, design tokens, component conventions, assets, and responsive patterns. Read the framework's local documentation when its APIs or conventions may differ from common usage.
2. Identify the page's primary audience, goal, main action, and essential content. Reuse existing product language and behavior; do not invent functionality to fill space.
3. Choose one visual direction that serves the product and brief. Do not combine every style listed below in one interface. If the brief is unclear, favor a restrained, legible design consistent with the existing product.
4. Prefer existing components and tokens. Make only the smallest coherent changes needed, and keep components focused and reusable.

## Flowbite components

- Prefer the installed Flowbite component library and its documented components for common interface patterns, such as buttons, forms, cards, navigation, alerts, dropdowns, and modals. Check the installed version and use its actual framework-specific API; do not assume Flowbite React, Flowbite Vue, or Flowbite Svelte is installed.
- Use Flowbite's theme or supported customization mechanism to apply the product's design tokens. Avoid fighting component defaults with duplicated CSS or broad, fragile selectors.
- Keep semantic HTML, keyboard behavior, focus handling, and accessible names intact when adapting components. For custom interactions, provide the same interaction states and accessibility behavior as the equivalent Flowbite component.
- Use custom components only when Flowbite has no suitable pattern or the product needs meaningfully different behavior. Do not add a dependency if the project already has an adequate component.

## Visual directions

Select one primary direction and use it consistently across typography, color, shapes, imagery, and motion. These are adaptable treatments, not reasons to compromise usability:

- **Vector / illustrative:** crisp geometric forms, clear outlines, and a small set of purposeful colors. Use lightweight SVG or CSS illustration where appropriate; keep decorative detail away from essential content.
- **Pop art:** bold contrast, graphic shapes, and expressive accents. Reserve saturated colors and halftone-like textures for emphasis, not long text or every surface.
- **Futuristic:** precise grids, restrained glow, and high-contrast accent colors. Keep controls familiar and information easy to scan; avoid effects that weaken text contrast.
- **3D:** use depth, lighting, and perspective sparingly to clarify hierarchy. Prefer optimized assets and graceful fallbacks; do not make a 3D effect necessary to understand or use the page.
- **Bohemian:** use organic forms, warm natural tones, and tactile imagery with a clear typographic hierarchy. Keep composition intentional and navigation predictable.
- **Glassmorphism:** use translucent surfaces only when the background still provides adequate contrast. Supply an opaque or reduced-transparency fallback and respect reduced-motion preferences.

Use the visual direction requested by the user, while preserving the product's identity and accessibility. If a project specifies a monochromatic or otherwise limited palette, treat that as a constraint on the chosen direction. Use Unsplash for photographic assets when the project brief calls for photography; do not substitute unrelated stock imagery for meaningful product content.

## Design tokens: required for all CSS

All authored CSS values that define presentation must come from design tokens. Do not introduce one-off literal colors, font sizes, spacing, radii, shadows, borders, animation timings, or layout breakpoints in component stylesheets. Define or extend semantic tokens centrally, then reference them with CSS custom properties or the project's existing token/theme mechanism. This rule applies to CSS, CSS modules, styled components, and CSS-in-JS.

Define tokens for the values the design actually uses, including:

- Semantic color roles: page and surface backgrounds, text, muted text, borders, primary and secondary actions, focus, and status feedback.
- Typography: font families, sizes, line heights, and weights.
- Spacing and layout: spacing scale, content widths, and any project-supported responsive breakpoints.
- Components and effects: radii, border widths, shadows, focus rings, and transition durations/easings.

Prefer semantic names such as `--color-surface`, `--color-text-muted`, `--space-4`, `--radius-card`, and `--shadow-overlay` over names tied to a single screen or a raw color. Reuse existing tokens before adding new ones. If a needed value has no token, add a reusable token at the appropriate scope rather than embedding a literal in the component.

Example:

```css
:root {
  --color-surface: #fff;
  --color-text: #171717;
  --color-text-muted: #525252;
  --color-border: #d4d4d4;
  --color-accent: #262626;
  --space-2: 0.5rem;
  --space-4: 1rem;
  --radius-card: 0.75rem;
  --shadow-card: 0 1px 3px rgb(0 0 0 / 0.12);
  --text-body: 1rem;
  --line-height-body: 1.5;
}

.card {
  padding: var(--space-4);
  color: var(--color-text);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
  font-size: var(--text-body);
  line-height: var(--line-height-body);
}
```

The literals above belong in the central token definitions; component rules consume tokens only. Avoid adding arbitrary values through utility-class escape syntax. When using Tailwind or Flowbite, map the same semantic tokens into the supported theme/configuration and use the mapped utilities.

## Essential web UX principles

- **Clarity first:** establish a visible hierarchy, concise labels, readable typography, and one obvious primary action per relevant view. Keep related information together and remove decorative or redundant content.
- **Consistency:** reuse the product's navigation, terminology, spacing scale, component behavior, and visual patterns. Make links, buttons, and non-interactive content visually distinct.
- **Feedback and states:** design default, hover, focus-visible, active, disabled, loading, success, and error states where relevant. Confirm meaningful actions, explain errors in context, preserve user input, and prevent accidental repeated submissions.
- **Forms:** use persistent labels, appropriate input types, helpful constraints, clear required/optional status, inline validation, and actionable error text. Do not rely on placeholder text, color, or icons alone to communicate meaning.
- **Accessibility:** use semantic landmarks and headings in order; ensure keyboard access and visible focus; provide accessible names and text alternatives; maintain sufficient text and control contrast; do not use color as the only signal. Respect reduced-motion settings.
- **Responsive behavior:** design mobile and large screens deliberately. Use flexible layouts, content-driven wrapping, and touch-friendly controls; avoid horizontal overflow, clipped content, and hover-only interactions. Test representative viewport sizes.
- **Performance and resilience:** optimize images and fonts, avoid unnecessary motion and heavy effects, and ensure the interface remains understandable when images, animation, or advanced rendering are unavailable.

## Implementation and verification

- Build atomic, single-purpose components and compose them into page sections. Keep content, behavior, and presentation easy to change without duplicating markup.
- Preserve existing routing, application state, localization, and project conventions. Do not add a new framework or design system for a visual change.
- Validate the result with the smallest relevant existing checks, and inspect the rendered page at mobile and desktop sizes when browser tooling is available.
- Before finishing, check that the primary user task is discoverable, all interactive states are accounted for, no authored component CSS bypasses tokens, and there are no obvious responsive or accessibility regressions.

## Example request

For “Create a responsive sign-in page with a futuristic look,” inspect the project's Flowbite integration and tokens, then compose its documented form and button components. Use a restrained high-contrast palette and subtle tokenized effects, keep labels and validation clear, provide keyboard-visible focus and loading/error states, and verify narrow and wide layouts. Do not add glassmorphism, 3D, and pop-art styling unless the brief also asks for them.
