# Free templates

Complete dashboards built with [jk-board](https://jk-ui.unoforge.com), React 19 and TanStack Start. Each folder is a standalone project with its own dependencies. See them all at [jk-ui.unoforge.com/templates](https://jk-ui.unoforge.com/templates).

| Template | Category | Charts |
| --- | --- | --- |
| [Axon Analytics](./axon-analytics) | Analytics | Recharts |
| [ShopFlow Commerce](./commerce-dashboard) | E-commerce | TanStack Charts |
| [Meridian CRM](./crm-dashboard) | Sales | TanStack Charts |
| [Kasa Sales](./kasa-sales) | Sales | TanStack Charts |
| [Lumen LMS](./lms-dashboard) | Education | TanStack Charts |
| [MailPulse Analytics](./mailpulse-analytics) | Marketing | TanStack Charts |
| [Dispatch Newsletter](./newsletter-analytics) | Marketing | TanStack Charts |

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
