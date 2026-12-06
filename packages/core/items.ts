// Genere par scripts/migrate-from-legacy.ts, puis maintenu a la main.

import type { JkRegistry } from "@jk-board/registry-core";
import { define } from "./define.ts";

export const coreItems: JkRegistry["items"] = [
	// `styles/tokens.css` est livre en plus de l'ancien jeu de fichiers : il porte le
	// bloc `:root` et le `@theme inline` que l'installation demandait jusqu'ici de
	// recopier a la main dans le CSS principal. Le consommateur n'a plus qu'a
	// l'importer, ce qui supprime la principale source d'erreur du setup.
	define({
		name: "base",
		title: "JK-BOARD utilities",
		description:
			"Complete JK-BOARD foundation. Adds only the JK-BOARD tokens that shadcn init does not provide out of the box — extended colors, radii, gray scale, aliases, @layer base rules — plus utilities and the shared stylesheets. Standard shadcn variables remain owned by shadcn init.",
		type: "registry:style",
		files: [
			"styles/tokens.css",
			"styles/base.css",
			"styles/form.css",
			"styles/ui.css",
			"styles/utils.css",
			"lib/utils.ts",
		],
		targets: [
			"styles/jk-board/tokens.css",
			"styles/jk-board/base.css",
			"styles/jk-board/form.css",
			"styles/jk-board/ui.css",
			"styles/jk-board/utils.css",
			"lib/utils.ts",
		],
		fileTypes: [
			"registry:file",
			"registry:file",
			"registry:file",
			"registry:file",
			"registry:file",
			"registry:lib",
		],
		dependencies: [
			"@iconify-json/ph",
			"@iconify/tailwind4",
			"cn",
			"react-aria-components@^1.23.0",
			"tailwind-variants",
			"tw-animate-css",
		],
		cssVars: {
			light: {
				"title-foreground": "hsl(240 6% 10%)",
				"subtitle-foreground": "hsl(240 4% 16%)",
				"surface-background": "hsl(0 0% 98%)",
				"border-strong": "hsl(240 5% 84%)",
				"border-card": "var(--border)",
				subtle: "var(--muted)",
				overlay: "var(--popover)",
				"ui-input-focus-outline": "var(--primary)",
				"ui-input-place-holder": "var(--muted-foreground)",
				"ui-input-invalid-outline": "var(--destructive)",
				"ring-background": "var(--ring)",
				"ring-offset-color": "var(--background)",
				"focus-ring": "color-mix(in oklab, var(--ring) 30%, transparent)",
				"ui-radius": "8px",
				"card-radius": "8px",
				"gray-50": "oklch(98.5% 0 0)",
				"gray-100": "oklch(97% 0 0)",
				"gray-200": "oklch(92.2% 0 0)",
				"gray-300": "oklch(87% 0 0)",
				"gray-400": "oklch(70.8% 0 0)",
				"gray-500": "oklch(55.6% 0 0)",
				"gray-600": "oklch(43.9% 0 0)",
				"gray-700": "oklch(37.1% 0 0)",
				"gray-800": "oklch(26.9% 0 0)",
				"gray-900": "oklch(20.5% 0 0)",
				"gray-950": "oklch(14.5% 0 0)",
			},
			dark: {
				"title-foreground": "hsl(0 0% 100%)",
				"subtitle-foreground": "hsl(240 5% 96%)",
				"surface-background":
					"color-mix(in oklab, var(--muted) 70%, transparent)",
				"border-strong": "hsl(240 5% 26%)",
				"border-card": "hsl(240 4% 16%)",
			},
			theme: {
				"color-subtle": "var(--subtle)",
				"color-overlay": "var(--overlay)",
				"color-border-card": "var(--border-card)",
				"color-surface-background": "var(--surface-background)",
				"color-dark": "var(--background)",
				"radius-ui": "var(--ui-radius)",
				"radius-card": "var(--card-radius)",
				"radius-checkbox": "var(--checkbox-radius)",
				"radius-dropdown-item": "var(--popover-inner-radius, 0px)",
			},
		},
		css: {
			"@layer base": {
				"*": {
					"text-rendering": "optimizeLegibility",
					"scrollbar-width": "thin",
					"scrollbar-color": "var(--border-strong) transparent",
				},
				html: {
					"font-variation-settings": "normal",
					height: "100%",
					"-webkit-font-smoothing": "antialiased",
					"-moz-osx-font-smoothing": "grayscale",
					"-webkit-tap-highlight-color": "transparent",
					"scroll-behavior": "smooth",
				},
				"::-webkit-scrollbar": { width: "4px" },
				"::-webkit-scrollbar-track": { background: "transparent" },
				"::-webkit-scrollbar-thumb": {
					background: "var(--border-strong)",
					"border-radius": "4px",
				},
			},
			"@utility touch-target": {
				position: "relative",
				"&::before": {
					content: '""',
					position: "absolute",
					display: "block",
					top: "50%",
					left: "50%",
					transform: "translate(-50%, -50%)",
					width: "100%",
					height: "100%",
					"min-height": "44px",
					"min-width": "44px",
					"z-index": "9999",
				},
			},
		},
	}),
	define({
		name: "use-mobile",
		title: "useIsMobile",
		description:
			"Hook returning true below the mobile breakpoint. Used by the sidebar.",
		type: "registry:hook",
		files: ["hooks/use-mobile.ts"],
	}),
	define({
		name: "use-media-query",
		title: "useMediaQuery",
		description: "Hook subscribing to a CSS media query.",
		type: "registry:hook",
		files: ["hooks/use-media-query.ts"],
	}),
];
