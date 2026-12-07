import type { ReactNode } from "react";
import { Sidebar } from "@/blocks/application/sidebar/11/sidebar";
import { SidebarProvider, SidebarToggler } from "@/components/jk/sidebar";

const MainContent = ({ children }: { children: ReactNode }) => {
	return (
		<main className="md:pl-64 flex-1 flex flex-col h-full relative overflow-hidden bg-background">
			<header className="h-14 bg-background border-b border-border-strong/60 flex items-center justify-between px-6 sticky top-0 z-10">
				<div className="flex items-center gap-4">
					<div className="flex md:hidden border-r border-border pr-2 -ml-2">
						<SidebarToggler>
							<span aria-hidden="true" className="iconify ph--door-open" />
						</SidebarToggler>
					</div>
				</div>
				<div className="flex items-center gap-1" />
			</header>
			<div className="flex-1 overflow-y-auto p-8">{children}</div>
		</main>
	);
};

export const DemoSidebar = () => {
	return (
		<SidebarProvider>
			<Sidebar />
			<MainContent>
				<h1 className="text-lg font-medium text-title-foreground">Dashboard</h1>
			</MainContent>
		</SidebarProvider>
	);
};
