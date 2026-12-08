# Lumen LMS

Instructor home for an online school: key figures, daily revenue, live sessions, course health, recent enrolments and the next payout.

![Lumen LMS](./screenshot.webp)

[Live demo](https://jk-lms-dashboard.vercel.app)

## Get started

Download this template only, without cloning the whole repository:

```bash
npx degit Johnkat-Mj/jk-board/templates/lms-dashboard my-app
cd my-app
bun install
bun run dev
```

Then open <http://localhost:3510>. No [Bun](https://bun.sh)? Use `npm install` and `npm run dev`.

## What's inside

- **Key figures and daily revenue**: the last 7 or 14 days, compared with the days before.
- **This week**: pick a day to see its live session.
- **Course health**: courses that need attention, flagged at a glance.
- **Next payout**: the amount on its way and when it lands.
- **Light and dark**, responsive, keyboard accessible.

Built with React 19, TanStack Start, [jk-board](https://jk-board.unoforge.com) (React Aria + Tailwind CSS v4), TanStack Charts. Icons: Hugeicons and Phosphor. Student avatars: [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (MIT).

## Structure

```
src/
  routes/index.tsx           the page
  components/dashboard/      one file per section, plus the card they share (panel.tsx)
  components/layout/         sidebar, top bar, page header and account menu
  hooks/use-theme.ts         light, dark or system theme
  data/lms.ts                the sample data
  components/jk/             jk-board components
  styles/default-colors.css  the color tokens, light and dark
```

## Make it yours

- **Data**: replace the sample data in `src/data/lms.ts` with your own.
- **Colors**: edit the tokens in `src/styles/default-colors.css`. `--cover-*` colors the course artwork.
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
