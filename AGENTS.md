# Code style

- Use PascalCase for component names and kebab-case for component filenames. Prefer named function declarations and named exports for shared components.
- Declare component-specific props in a `ComponentNameProps` type next to the component. Accept a named `props` parameter and destructure it inside the function body when needed.
- Use `React.ComponentProps` to reuse the props of an element or component you wrap. For a `render` prop, pass a self-closing element and put children on the receiving component, as in `<DialogTrigger render={<Button />}>Sign in</DialogTrigger>`.
- Use `import type` for type-only imports. Group external packages, `@/` imports from the app, and relative imports separately.
- Use single quotes for strings and JSX attributes. Omit semicolons.
- Explain lint exceptions in a comment immediately above the disable directive.
- In file routes, export `Route` with `component: RouteComponent` and declare the local `function RouteComponent()` below it.
