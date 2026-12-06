import { Link } from "@tanstack/react-router";
import { Button } from "#/components/jk/button";
import {
	Input,
	InputGroup,
	InputLeading,
	InputTrailing,
} from "#/components/jk/input";
import { Kbd } from "#/components/jk/keyboard";
import { navItems } from "#/data/sales";
import { UserMenu } from "./user-menu";

/** Le monogramme et le nom du produit, puis le module (« Sales »). */
function Brand() {
	return (
		<Link
			to="/"
			className="flex shrink-0 items-center gap-2.5 rounded-ui text-[0.9375rem] font-semibold text-title-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
		>
			<span
				aria-hidden="true"
				className="grid size-6.5 place-items-center rounded-[7px] bg-primary text-sm font-medium text-primary-foreground"
			>
				K
			</span>
			Kasa
			<span className="border-l border-border pl-2.5 font-normal text-muted-foreground">
				Sales
			</span>
		</Link>
	);
}

/** Les quatre vues de la page Ventes, en onglets plats dans la barre du haut. */
function SectionNav({ className }: { className?: string }) {
	return (
		<nav aria-label="Sections" className={className}>
			<ul className="flex gap-1">
				{navItems.map((item) => (
					<li key={item.to}>
						<Link
							to={item.to}
							activeOptions={{ exact: true }}
							className="inline-flex h-8 items-center rounded-ui px-3 text-sm font-medium whitespace-nowrap text-muted-foreground outline-none transition-colors duration-150 ease-(--ease-out) hover:bg-muted hover:text-title-foreground focus-visible:ring-2 focus-visible:ring-ring data-[status=active]:bg-muted data-[status=active]:text-title-foreground"
						>
							{item.label}
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
}

/**
 * Barre du haut, collee en haut de page : marque, sections, recherche,
 * notifications, avatar. Tous les controles de droite font 32px. Sous 768px la
 * navigation passe sur une seconde ligne qui defile horizontalement.
 */
export function AppHeader() {
	return (
		<header className="sticky top-0 z-20 border-b border-border bg-background">
			<div className="flex h-15 items-center gap-2 px-4 sm:px-6">
				<Brand />
				<SectionNav className="ms-4 hidden md:block" />
				<span className="flex-1" />
				<search className="hidden w-56 lg:block">
					<InputGroup size="sm" className="rounded-full bg-muted">
						<InputLeading absolute>
							<span
								aria-hidden="true"
								className="iconify tabler--search size-4 text-muted-foreground"
							/>
						</InputLeading>
						<Input
							variant="unstyled"
							size="sm"
							placeholder="Search"
							aria-label="Search"
							className="ps-9 pe-12"
						/>
						<InputTrailing absolute>
							<Kbd size="sm">⌘K</Kbd>
						</InputTrailing>
					</InputGroup>
				</search>
				<Button
					variant="ghost"
					size="icon-xs"
					radius="full"
					aria-label="Search"
					className="size-8 text-muted-foreground lg:hidden"
				>
					<span aria-hidden="true" className="iconify tabler--search size-4" />
				</Button>
				<Button
					variant="ghost"
					size="icon-xs"
					radius="full"
					aria-label="Notifications, 2 unread"
					className="relative size-8 text-muted-foreground"
				>
					<span aria-hidden="true" className="iconify tabler--bell size-4" />
					<span
						aria-hidden="true"
						className="absolute -top-0.5 -right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-destructive px-1 text-[0.625rem] leading-none text-destructive-foreground tabular-nums ring-2 ring-background"
					>
						2
					</span>
				</Button>
				<UserMenu />
			</div>
			<SectionNav className="overflow-x-auto px-3 pb-2 md:hidden" />
		</header>
	);
}
