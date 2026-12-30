---
name: react-bests-practices
description: Apply senior React engineering practices for component design, state, rendering performance, data fetching, lazy loading, accessibility, and testing. Use when building, reviewing, or refactoring React applications.
---

# React best practices

Build React features that are correct, maintainable, accessible, and measured for performance. Follow the official React documentation and the conventions of the project's installed React version and framework. Do not treat optimization patterns as mandatory boilerplate.

## Start with the project

Before changing code:

1. Inspect the React version, framework/router, rendering mode, compiler configuration, data-fetching and state libraries, TypeScript settings, tests, and existing component conventions.
2. Read the relevant official React documentation and the installed libraries' documentation when behavior or APIs are version-dependent.
3. Trace the relevant user interaction and data flow from entry point to rendered UI. Prefer a small change that fits established patterns over introducing another abstraction or dependency.
4. Preserve server/client boundaries, routing, data ownership, and existing loading/error behavior.

## Components and composition

- Keep components focused on a clear responsibility. Split a component when it improves comprehension, reuse, testing, or independent behavior; avoid splitting every markup fragment into a component.
- Prefer composition and explicit props to deep inheritance, boolean-prop overload, or components that hide unrelated behavior.
- Keep render logic pure: for the same props, state, and context, rendering should produce the same output. Do not mutate props, state, or external values during render.
- Keep component and custom Hook names descriptive. Extract reusable behavior into custom Hooks only when it represents a coherent stateful behavior, not merely to move lines elsewhere.
- Use stable, meaningful keys for elements in lists. Use data identifiers rather than array indexes when items can be reordered, inserted, or removed. Never generate keys randomly during render.
- Treat **Atomic Design** (atoms, molecules, organisms, templates, pages) as an optional naming and organization model, not a React requirement. Apply it only when it helps the team's design system and navigation. Do not force every component into a layer or create abstractions for one-off markup.

## State and effects

- Store the minimum state needed to represent the UI. Derive values from props and state during render rather than duplicating them in state.
- Keep state close to the components that own it; lift it only to the nearest common owner when multiple components truly need to coordinate.
- Avoid redundant and contradictory state. Use a single source of truth for each piece of data and model complex transitions explicitly when that improves correctness.
- Use Effects to synchronize with external systems (for example, subscriptions, browser APIs, or imperative widgets), not to calculate values that can be derived during render or to orchestrate ordinary component data flow.
- Make Effects safe across setup/cleanup cycles. Declare correct dependencies, clean up subscriptions and timers, and prevent stale asynchronous results from updating current UI.
- Follow the Rules of Hooks: call Hooks at the top level of React components or custom Hooks, in the same order on every render. Never call them conditionally, in loops, or in ordinary functions.
- Prefer event handlers for work caused by a user action. Do not move event-specific logic into an Effect merely because state changed.

## Memoization and rendering performance

Memoization is an optimization, not a correctness mechanism. First make rendering and state ownership clear; then profile a representative interaction if performance is a concern.

- Use `memo` when a component re-renders often with unchanged props and the skipped render is measurably useful. It is an optimization only; the component must remain correct when it re-renders.
- Use `useMemo` for a measured expensive calculation or when a stable value is needed by a memoized child or Hook dependency. Do not memoize cheap calculations or every object and array by default.
- Use `useCallback` when function identity matters to a memoized child or to a Hook dependency. Do not wrap every handler automatically.
- Remember that memoization depends on identity and dependencies. Newly created objects, arrays, and functions can defeat shallow prop comparisons; custom comparators can hide meaningful changes and introduce stale behavior.
- Do not use memoization to compensate for state placed too high, unnecessarily broad context updates, or an inefficient algorithm. Fix the source of unnecessary work first.
- Check whether the project enables React Compiler and follow its current documentation. Do not assume it is enabled or mix manual memoization patterns into compiler-managed code without a reason.
- Use the React Profiler or the project's established profiling tools to verify that an optimization improves the relevant user experience.

## Data fetching and avoiding N+1

An N+1 problem occurs when loading a collection causes one initial request plus a separate request for each item (or parent record). Address it at the data boundary where possible:

- Prefer a server endpoint/query that returns the needed related data in a batch, join, or aggregation instead of fetching each item's details independently.
- For GraphQL or similar resolver-based systems, use batching/deduplication (for example, a DataLoader-style pattern) at the request boundary and preserve authorization and per-request isolation.
- On the client, use the project's router, server framework, or established query/cache library for request deduplication, caching, invalidation, and loading/error states when available. Do not introduce a second data-fetching system without a clear need.
- Fetch independent resources concurrently when appropriate; do not serialize unrelated requests in a loop. Batching is preferable to unbounded fan-out: `Promise.all` over hundreds of per-item requests is not a substitute for a batch endpoint or concurrency limit.
- Avoid request waterfalls by identifying data dependencies early and loading independent data in parallel or at the route/server boundary. Keep pagination and query limits appropriate for the interface.
- When fetching manually in an Effect is appropriate, handle cleanup, stale responses, errors, and loading states explicitly. Do not silently convert failures into successful empty data.
- Verify request counts and payload sizes in tests, logs, or network tooling for collection views that could trigger N+1 behavior.

## Code splitting and lazy loading

- Use `lazy` for substantial components that are not needed for the initial view, such as a deferred route, editor, or rarely opened dialog. Declare lazy component imports at module scope, not inside a component render.
- Place a meaningful `Suspense` fallback at the boundary that matches the loading experience. Keep the fallback useful and layout-stable; avoid blank screens for long waits.
- Ensure rejected module loads have a recoverable error path, typically through the framework's route error handling or an Error Boundary. Suspense handles the pending state, not the error state.
- Split at meaningful route or feature boundaries. Do not lazy-load tiny components or create excessive chunks that add network overhead.
- Follow the framework's guidance for SSR, hydration, and preloading; a client-side `lazy` boundary alone does not guarantee a good server-rendered experience.

Example:

```tsx
import { lazy, Suspense } from "react";

const ReportsPage = lazy(() => import("./ReportsPage"));

export function ReportsRoute() {
  return (
    <Suspense fallback={<p role="status">Loading reports…</p>}>
      <ReportsPage />
    </Suspense>
  );
}
```

Use the project's localized loading text and existing status component in production.

## Accessibility, resilience, and security

- Prefer semantic HTML and native controls. Ensure keyboard operation, visible focus, meaningful labels, correct heading structure, and accessible loading and error feedback.
- Use appropriate state and status semantics; do not communicate important information by color or animation alone.
- Handle empty, loading, success, and error states deliberately. Keep user input when requests fail where practical, and make recovery actions clear.
- Respect reduced-motion preferences and avoid layout shifts during loading.
- Render untrusted content as text. Avoid injecting HTML; if rich HTML is a genuine requirement, use the project's reviewed sanitization mechanism.
- Keep secrets and privileged authorization on the server. Client-side checks are not a security boundary.

## Testing and verification

- Add or update focused tests for user-visible behavior and important state transitions. Prefer testing through accessible roles and user interactions rather than component internals.
- Cover relevant loading, empty, error, and success states, as well as keyboard interaction where applicable.
- For fetching and N+1-sensitive views, verify batching/concurrency behavior and error handling without coupling tests to incidental implementation details.
- Run the smallest relevant test, lint, type-check, or build command already provided by the project.
- For performance changes, compare a representative before/after profile or request trace; do not claim a performance improvement based only on added memoization or lazy imports.

## Official React references

Consult the current documentation for the installed React version:

- [Thinking in React](https://react.dev/learn/thinking-in-react)
- [Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure)
- [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
- [Rules of Hooks](https://react.dev/reference/rules)
- [memo](https://react.dev/reference/react/memo)
- [useMemo](https://react.dev/reference/react/useMemo)
- [useCallback](https://react.dev/reference/react/useCallback)
- [lazy](https://react.dev/reference/react/lazy)
- [Suspense](https://react.dev/reference/react/Suspense)
- [React Compiler](https://react.dev/learn/react-compiler)
