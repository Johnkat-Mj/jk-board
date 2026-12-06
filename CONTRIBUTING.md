# Contributing

## Set up

```bash
bun install
bun run --filter @jk-board/preview registry:build
bun run dev
```

The preview runs on <http://localhost:3100>.

## Add a component

1. Create `packages/ui/src/<name>.tsx`. Import other files with the aliases users have in their project (`@/components/jk/button`, `@/lib/utils`): files ship exactly as written. No relative import may leave the package.

2. Add an entry to `packages/ui/items.ts`:

   ```ts
   define({
     name: "toggle",
     title: "Toggle",
     description: "A two-state button.",
     files: ["toggle.tsx"],
     dependencies: ["react-aria-components@^1.23.0"],
     registryDependencies: [ref("base")],
   }),
   ```

   Declare every npm package you import in `dependencies` (except `react` and `react-dom`), and every jk-board file in `registryDependencies`.

3. Run `bun run registry:validate`.

4. Rebuild the registry and check the result in the preview.

Never edit the generated JSON in `public/r/`: it is built from `items.ts`.

## Add a block

Same steps, in `packages/blocks/src/<category>/<name>.tsx` and `packages/blocks/items.ts`, with two differences:

- A block is installed as `components/<file name>`. Set `targets` if it belongs elsewhere.
- A block must render without props and export its component, as a named or a default export.

## Add a documentation page

Pages are MDX files in `content/`, and their demos live in `examples/`. Set `group` (sidebar group) and `order` (position in the group) in the front matter.

## Change a template

Each folder in `templates/` is a standalone project. See [templates/README.md](./templates/README.md).

## Before you open a pull request

CI runs these checks:

```bash
bun run registry:validate
bun run check
bun run typecheck
bun run --filter @jk-board/preview build
```

The documentation site lives in a separate repository.
