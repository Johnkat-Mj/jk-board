/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: the theme script must run before hydration to avoid a flash */
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import type { ReactNode } from "react";

import "../styles/globals.css";
import { SidebarProvider } from "#/components/jk/sidebar";
import { AppHeader } from "#/components/layout/app-header";
import { AppSidebar } from "#/components/layout/app-sidebar";

// The saved theme (light or dark), or the system one. Same logic as `useTheme`.
const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('theme');var t=(s==='light'||s==='dark')?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var r=document.documentElement;r.classList.add(t);r.style.colorScheme=t;}catch(e){}})();`;

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "Overview | Lumen" },
		],
		links: [{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" }],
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
					<div className="flex h-full">
						<AppSidebar />
						<div className="flex min-h-0 min-w-0 flex-1 flex-col px-2 pb-2 lg:ps-px">
							<AppHeader />
							{/* The page scrolls inside the sheet: the header and sidebar stay put. */}
							<main className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-[1.25rem] bg-background p-4 ring-1 ring-(--card-ring) sm:p-8">
								{children}
							</main>
						</div>
					</div>
				</SidebarProvider>
				<Scripts />
			</body>
		</html>
	);
}
