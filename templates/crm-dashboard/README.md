# Meridian CRM

One-page sales overview: key figures, revenue against last year, lead sources and deal growth, with a side rail for top accounts and activity.

![Meridian CRM](./screenshot.webp)

[Live demo](https://jk-crm-dashboard.vercel.app)

## Get started

Download this template only, without cloning the whole repository:

```bash
npx degit Johnkat-Mj/jk-board/templates/crm-dashboard my-app
cd my-app
bun install
bun run dev
```

Then open <http://localhost:3506>. No [Bun](https://bun.sh)? Use `npm install` and `npm run dev`.

## What's inside

- **Revenue overview**: this year against last year, month by month.
- **Side rail**: revenue won, top accounts and recent activity.
- **Workspace switcher**: a keyboard-friendly menu, with the appearance setting inside.
- **Light and dark**, responsive, keyboard accessible.

Built with React 19, TanStack Start, [jk-board](https://jk-board.unoforge.com) (React Aria + Tailwind CSS v4), TanStack Charts. Icons: Phosphor.

## Structure

```
src/
  routes/index.tsx           the page
  components/dashboard/      KPI card, panel, charts and side rail
  components/layout/         sidebar, header, workspace switcher
  data/crm.ts                the sample data
  components/jk/             jk-board components
  styles/default-colors.css  the color tokens, light and dark
```

## Make it yours

- **Data**: replace the sample data in `src/data/crm.ts` with your own.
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
