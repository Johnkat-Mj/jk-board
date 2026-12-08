# Free templates

Dashboards built with [jk-board](https://jk-board.unoforge.com), React 19 and TanStack Start. Each folder is a standalone project with its own dependencies. See them all at [jk-board.unoforge.com/templates](https://jk-board.unoforge.com/templates).

| Template | Category | Charts | Live demo |
| --- | --- | --- | --- |
| [Axon Analytics](./axon-analytics) | Analytics | Recharts | [jk-axon.vercel.app](https://jk-axon.vercel.app) |
| [ShopFlow Commerce](./commerce-dashboard) | E-commerce | TanStack Charts | [jk-shopflow.vercel.app](https://jk-shopflow.vercel.app) |
| [Meridian CRM](./crm-dashboard) | Sales | TanStack Charts | [jk-crm-dashboard.vercel.app](https://jk-crm-dashboard.vercel.app) |
| [Kasa Sales](./kasa-sales) | Sales | TanStack Charts | [jk-kasa-sales.vercel.app](https://jk-kasa-sales.vercel.app) |
| [Lumen LMS](./lms-dashboard) | Education | TanStack Charts | [jk-lms-dashboard.vercel.app](https://jk-lms-dashboard.vercel.app) |
| [MailPulse Analytics](./mailpulse-analytics) | Marketing | TanStack Charts | [jk-mailpulse-analytics.vercel.app](https://jk-mailpulse-analytics.vercel.app) |
| [Dispatch Newsletter](./newsletter-analytics) | Marketing | TanStack Charts | [jk-newsletter-analytics.vercel.app](https://jk-newsletter-analytics.vercel.app) |

## Get one template

[degit](https://github.com/Rich-Harris/degit) downloads a single folder, without the rest of the repository or its git history:

```bash
npx degit Johnkat-Mj/jk-board/templates/<template> my-app
cd my-app
bun install
bun run dev
```

Replace `<template>` with a folder name, for example `kasa-sales`.

With git only:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/Johnkat-Mj/jk-board.git jk-board
cd jk-board
git sparse-checkout set templates/kasa-sales
```

## Conventions

- `src/components/jk/` holds jk-board components. In this repository, fix them in `packages/ui` first, then copy the change here.
- `src/styles/default-colors.css` holds the colors of the template.
- jk-board components use Phosphor icons, so keep the `ph` prefix in the `@iconify/tailwind4` plugin.
