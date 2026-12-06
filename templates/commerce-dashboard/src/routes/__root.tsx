/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: inline theme init script must run before hydration to prevent FOUC */
import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";

import appCss from "../styles/globals.css?url";
import { SidebarProvider } from "#/components/jk/sidebar";
import { DashSidebar } from "#/components/layout/dash-sidebar";
import { AppWrapper } from "#/components/layout/app-wrapper";
import { DashHeader } from "#/components/layout/dash-header";

const THEME_INIT_SCRIPT = `(function(){try{var stored=window.localStorage.getItem('theme');var mode=(stored==='light'||stored==='dark'||stored==='auto')?stored:'auto';var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=mode==='auto'?(prefersDark?'dark':'light'):mode;var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);if(mode==='auto'){root.removeAttribute('data-theme')}else{root.setAttribute('data-theme',mode)}root.style.colorScheme=resolved;}catch(e){}})();`;

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "ShopFlow — Commerce Dashboard",
			},
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com",
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous",
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap",
			},
			{
				rel: "stylesheet",
				href: appCss,
			},
		],
	}),
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning className="bg-background">
			<head>
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
				<HeadContent />
			</head>
			<body className="min-h-dvh bg-background text-foreground antialiased">
				<SidebarProvider>
					<DashSidebar />
					<AppWrapper>
						<DashHeader />
						{children}
					</AppWrapper>
				</SidebarProvider>
				<Scripts />
			</body>
		</html>
	);
}
