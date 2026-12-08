# Kasa Sales

Sales dashboard with four views under a top navigation bar: the quarter at a glance, the team, open deals and the forecast.

![Kasa Sales](./screenshot.webp)

[Live demo](https://jk-kasa-sales.vercel.app)

## Get started

Download this template only, without cloning the whole repository:

```bash
npx degit Johnkat-Mj/jk-board/templates/kasa-sales my-app
cd my-app
bun install
bun run dev
```

Then open <http://localhost:3515>. No [Bun](https://bun.sh)? Use `npm install` and `npm run dev`.

## What's inside

- **Overview**: signed revenue against the target, pipeline funnel, quota and regions.
- **Team**: team figures and a sortable table, one row per rep.
- **Deals**: open deals by status, with search and a sortable table.
- **Forecast**: target coverage and the forecast for each rep.
- **Light and dark**, responsive, keyboard accessible.

Built with React 19, TanStack Start, [jk-board](https://jk-board.unoforge.com) (React Aria + Tailwind CSS v4), TanStack Charts. Icons: Tabler and Phosphor.

## Structure

```
src/
  routes/                    index, team, deals, forecast
  components/sales/          charts, panels, tables
  components/layout/         top navigation and user menu
  data/sales.ts              the sample data
  components/jk/             jk-board components
  styles/default-colors.css  the color tokens, light and dark
```

## Make it yours

- **Data**: replace the sample data in `src/data/sales.ts` with your own.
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
