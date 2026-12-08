# ShopFlow Commerce

One-page e-commerce overview: KPI sparklines, a revenue chart, sales channels, top products and recent orders.

![ShopFlow Commerce](./screenshot.webp)

[Live demo](https://jk-shopflow.vercel.app)

## Get started

Download this template only, without cloning the whole repository:

```bash
npx degit Johnkat-Mj/jk-board/templates/commerce-dashboard my-app
cd my-app
bun install
bun run dev
```

Then open <http://localhost:3505>. No [Bun](https://bun.sh)? Use `npm install` and `npm run dev`.

## What's inside

- **KPI sparklines**: the key figures, with their trend.
- **Revenue overview**: a bar chart with a period switch.
- **Sales channels**: where the revenue comes from.
- **Top products and recent orders**: best sellers and the latest sales.
- **Light and dark**, responsive, keyboard accessible.

Built with React 19, TanStack Start, [jk-board](https://jk-board.unoforge.com) (React Aria + Tailwind CSS v4), TanStack Charts, Motion. Icons: Hugeicons, Phosphor and Solar.

## Structure

```
src/
  routes/index.tsx           the page
  components/molecules/      charts, products and orders
  components/atoms/          KPI card, sidebar item, container
  components/layout/         sidebar and header
  components/data/           the sample data
  components/jk/             jk-board components
  styles/default-colors.css  the color tokens, light and dark
```

## Make it yours

- **Data**: replace the sample data in `src/components/data/` with your own.
- **Colors**: edit the tokens in `src/styles/default-colors.css`.
- **Components**: the files in `src/components/jk/` are yours to edit. Their documentation is on [the jk-board site](https://jk-board.unoforge.com/components/button).

## Scripts

| Command | |
| --- | --- |
| `bun run dev` | start the dev server |
| `bun run build` | build for production |
| `bun run preview` | preview the build |
| `bun run check` | lint and check formatting (Biome) |

## License

[MIT](https://github.com/Johnkat-Mj/jk-board/blob/main/LICENSE)
