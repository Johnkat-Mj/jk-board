<a href="https://jk-board.unoforge.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/cover-dark.png">
    <img src="./.github/assets/cover-light.png" alt="jk-board: ship dashboards with AI that look handcrafted">
  </picture>
</a>

# jk-board

React components, blocks, themes and dashboard templates, built on [React Aria](https://react-aria.adobe.com/) and [Tailwind CSS v4](https://tailwindcss.com/). You install them with the [shadcn](https://ui.shadcn.com/) CLI: the source is copied into your project, and you own it.

[Documentation](https://jk-board.unoforge.com/docs/introduction) · [Components](https://jk-board.unoforge.com/components/button) · [Blocks](https://jk-board.unoforge.com/blocks) · [Themes](https://jk-board.unoforge.com/themes) · [Templates](https://jk-board.unoforge.com/templates) · [Support](#support)

## Quick start

Set up shadcn with the React Aria base, then register jk-board:

```bash
bunx shadcn@latest init --base aria
bunx shadcn@latest registry add @jk-board=https://jk-board.unoforge.com/r/{name}.json
bunx shadcn@latest add @jk-board/base
```

Add the jk-board styles to your main CSS file, as shown in the [installation guide](https://jk-board.unoforge.com/docs/installation). Then add what you need:

```bash
bunx shadcn@latest add @jk-board/button
```

```tsx
import { Button } from "@/components/jk/button"

export function Example() {
  return <Button>Save changes</Button>
}
```

## Templates

Free dashboards. Download only the one you want with [degit](https://github.com/Rich-Harris/degit), without cloning this repository:

```bash
npx degit Johnkat-Mj/jk-board/templates/kasa-sales my-app
cd my-app
bun install
bun run dev
```

<table>
<tr>
<td width="50%"><a href="./templates/commerce-dashboard"><img src="./templates/commerce-dashboard/screenshot.webp" alt="ShopFlow Commerce"></a><br><a href="./templates/commerce-dashboard"><b>ShopFlow Commerce</b></a> · E-commerce · <a href="https://jk-shopflow.vercel.app">Live demo</a></td>
<td width="50%"><a href="./templates/kasa-sales"><img src="./templates/kasa-sales/screenshot.webp" alt="Kasa Sales"></a><br><a href="./templates/kasa-sales"><b>Kasa Sales</b></a> · Sales · <a href="https://jk-kasa-sales.vercel.app">Live demo</a></td>
</tr>
<tr>
<td width="50%"><a href="./templates/crm-dashboard"><img src="./templates/crm-dashboard/screenshot.webp" alt="Meridian CRM"></a><br><a href="./templates/crm-dashboard"><b>Meridian CRM</b></a> · Sales · <a href="https://jk-crm-dashboard.vercel.app">Live demo</a></td>
<td width="50%"><a href="./templates/lms-dashboard"><img src="./templates/lms-dashboard/screenshot.webp" alt="Lumen LMS"></a><br><a href="./templates/lms-dashboard"><b>Lumen LMS</b></a> · Education · <a href="https://jk-lms-dashboard.vercel.app">Live demo</a></td>
</tr>
<tr>
<td width="50%"><a href="./templates/axon-analytics"><img src="./templates/axon-analytics/screenshot.webp" alt="Axon Analytics"></a><br><a href="./templates/axon-analytics"><b>Axon Analytics</b></a> · Analytics · <a href="https://jk-axon.vercel.app">Live demo</a></td>
<td width="50%"><a href="./templates/mailpulse-analytics"><img src="./templates/mailpulse-analytics/screenshot.webp" alt="MailPulse Analytics"></a><br><a href="./templates/mailpulse-analytics"><b>MailPulse Analytics</b></a> · Marketing · <a href="https://jk-mailpulse-analytics.vercel.app">Live demo</a></td>
</tr>
<tr>
<td width="50%"><a href="./templates/newsletter-analytics"><img src="./templates/newsletter-analytics/screenshot.webp" alt="Dispatch Newsletter"></a><br><a href="./templates/newsletter-analytics"><b>Dispatch Newsletter</b></a> · Marketing · <a href="https://jk-newsletter-analytics.vercel.app">Live demo</a></td>
</tr>
</table>

## Repository

| Folder | Content |
| --- | --- |
| `packages/ui` | components |
| `packages/blocks` | blocks |
| `packages/themes` | themes |
| `packages/core` | shared styles, hooks and utilities (the `base` item) |
| `packages/registry-core` | the registry engine: types, resolution, validation |
| `packages/mcp` | the MCP server for AI assistants |
| `apps/preview` | local preview, and the static registry build |
| `content`, `examples` | documentation pages and their demos |
| `templates` | free dashboard templates |

## Development

```bash
bun install
bun run --filter @jk-board/preview registry:build
bun run dev
```

The preview runs on <http://localhost:3100>. To add a component, a block or a documentation page, read [CONTRIBUTING.md](./CONTRIBUTING.md).

## Support

jk-board is free, MIT licensed and built in public by [Johnkat MJ](https://github.com/Johnkat-Mj). If it saves you time, you can support the work:

<a href="https://johnkat-mj.mychariow.shop/buy-me-a-coffee">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/support-dark.svg">
    <img src="./.github/assets/support-light.svg" alt="Buy me a coffee" height="40">
  </picture>
</a>

No budget? Star the repository, [report a bug](https://github.com/Johnkat-Mj/jk-board/issues/new) or [contribute](./CONTRIBUTING.md): it helps as much.

## License

[MIT](./LICENSE)
