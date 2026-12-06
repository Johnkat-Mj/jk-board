/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: le script de theme doit s'executer avant l'hydratation pour eviter le flash */
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import type { ReactNode } from "react";

import "../styles/globals.css";
import { AppHeader } from "#/components/layout/app-header";

// Theme enregistre, sinon celui du systeme.
const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('theme');var t=(s==='light'||s==='dark')?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var r=document.documentElement;r.classList.add(t);r.style.colorScheme=t;}catch(e){}})();`;

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "Sales — Kasa" },
		],
		links: [{ rel: "icon", href: "/favicon.ico" }],
	}),
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
				<HeadContent />
			</head>
			<body className="min-h-dvh bg-surface-background font-sans text-foreground antialiased">
				<AppHeader />
				<main className="mx-auto max-w-330 px-4 pt-5 pb-12 sm:px-7 sm:pt-7">
					{children}
				</main>
				<Scripts />
			</body>
		</html>
	);
}
