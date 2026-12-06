/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: le script de theme doit s'executer avant l'hydratation pour eviter le flash */
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import type { ReactNode } from "react";

import "../styles/globals.css";
import { SidebarProvider } from "#/components/jk/sidebar";
import { AppHeader } from "#/components/layout/app-header";
import { AppSidebar } from "#/components/layout/app-sidebar";

// Theme enregistre (light / dark), sinon celui du systeme. Meme logique que `useTheme`.
const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('theme');var t=(s==='light'||s==='dark')?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var r=document.documentElement;r.dataset.palette='trust';r.classList.add(t);r.style.colorScheme=t;}catch(e){}})();`;

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "Sales overview — Meridian" },
		],
		links: [{ rel: "icon", href: "/favicon.ico" }],
	}),
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: ReactNode }) {
	return (
		<html lang="en" data-palette="trust" suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
				<HeadContent />
			</head>
			<body className="min-h-dvh bg-surface-background font-sans text-foreground antialiased">
				<SidebarProvider>
					<AppSidebar />
					<div className="flex min-h-dvh flex-col lg:pl-64">
						<AppHeader />
						<main className="flex-1 px-4 pt-2 pb-8 sm:px-6">{children}</main>
					</div>
				</SidebarProvider>
				<Scripts />
			</body>
		</html>
	);
}
