import { Button } from "#/components/jk/button";
import { Input, InputGroup, InputLeading } from "#/components/jk/input";
import { SidebarToggler } from "#/components/jk/sidebar";
import { UserMenu } from "./user-menu";

function Breadcrumb() {
	return (
		<nav aria-label="Breadcrumb" className="min-w-0">
			<ol className="flex items-center gap-1 text-sm font-medium">
				<li className="hidden items-center gap-1 text-muted-foreground/70 sm:flex">
					<span
						aria-hidden="true"
						className="iconify ph--squares-four-fill size-3.5"
					/>
					<a href="/" className="hover:text-foreground">
						Workspace
					</a>
					<span
						aria-hidden="true"
						className="iconify ph--caret-right size-3.5 text-muted-foreground"
					/>
				</li>
				<li>
					<span
						aria-current="page"
						className="truncate text-subtitle-foreground"
					>
						Analytics
					</span>
				</li>
			</ol>
		</nav>
	);
}

/**
 * Barre du haut, posee sur le fond de page, au-dessus du panneau. Tous les
 * controles de droite font 36px : `InputGroup size="md"` (h-9) et les boutons
 * `icon-sm` (size-9).
 */
export function AppHeader() {
	return (
		<header className="flex h-16 shrink-0 items-center justify-between gap-4 bg-surface-background px-4">
			<div className="flex min-w-0 items-center gap-2">
				<SidebarToggler aria-label="Open sidebar" className="md:hidden">
					<span
						aria-hidden="true"
						className="iconify ph--sidebar-simple size-4"
					/>
				</SidebarToggler>
				<Breadcrumb />
			</div>

			<div className="flex items-center gap-2">
				<search className="hidden w-40 md:block">
					<InputGroup size="md" className="bg-card">
						<InputLeading absolute>
							<span
								aria-hidden="true"
								className="iconify ph--magnifying-glass size-3.5 text-muted-foreground"
							/>
						</InputLeading>
						<Input
							variant="unstyled"
							placeholder="Search"
							aria-label="Search"
							className="ps-8"
						/>
					</InputGroup>
				</search>
				<Button
					variant="outline"
					size="icon-sm"
					aria-label="Search"
					className="md:hidden"
				>
					<span
						aria-hidden="true"
						className="iconify ph--magnifying-glass size-4"
					/>
				</Button>
				<Button variant="outline" size="icon-sm" aria-label="Notifications">
					<span aria-hidden="true" className="iconify ph--bell size-4" />
				</Button>
				<UserMenu />
			</div>
		</header>
	);
}
