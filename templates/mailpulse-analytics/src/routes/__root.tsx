/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: le script de theme doit s'executer avant l'hydratation pour eviter le flash */
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import type { ReactNode } from "react";

import "../styles/globals.css";
import { Card } from "#/components/jk/card";
import { SidebarProvider } from "#/components/jk/sidebar";
import { AppHeader } from "#/components/layout/app-header";
import { AppSidebar } from "#/components/layout/app-sidebar";

// Theme enregistre, sinon celui du systeme.
const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('theme');var t=(s==='light'||s==='dark')?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var r=document.documentElement;r.classList.add(t);r.style.colorScheme=t;}catch(e){}})();`;

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "Analytics — MailPulse" },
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
			<body className="h-dvh overflow-hidden bg-surface-background font-sans text-foreground antialiased">
				<SidebarProvider>
					<AppSidebar />
					{/* Le body ne defile pas : seul le panneau de contenu a un scroll. */}
					<div className="flex h-dvh flex-col md:pl-56">
						<AppHeader />
						<main className="min-h-0 flex-1 px-2 pb-2 sm:px-4 sm:pb-4 md:pl-0">
							<Card
								size="none"
								shadow={false}
								className="h-full overflow-y-auto overscroll-contain rounded-2xl"
							>
								{children}
							</Card>
						</main>
					</div>
				</SidebarProvider>
				<Scripts />
			</body>
		</html>
	);
}
