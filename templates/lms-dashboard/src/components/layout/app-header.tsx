import { Button } from "#/components/jk/button";
import { SidebarToggler } from "#/components/jk/sidebar";
import { DayPlayer } from "./day-player";
import { UserMenu } from "./user-menu";

/** Top bar: the day as a player, then search, notifications and the account. */
export function AppHeader() {
	return (
		<header className="flex h-14 shrink-0 items-center gap-2 px-1 sm:gap-4 lg:ps-2">
			<SidebarToggler aria-label="Open sidebar" className="lg:hidden">
				<span
					aria-hidden="true"
					className="iconify hugeicons--sidebar-left size-5"
				/>
			</SidebarToggler>
			<DayPlayer />
			<div className="ms-auto flex shrink-0 items-center sm:gap-1">
				<Button
					variant="ghost"
					size="icon"
					className="size-9 max-[23rem]:hidden"
					aria-label="Search"
				>
					<span
						aria-hidden="true"
						className="iconify hugeicons--search-01 size-4.5"
					/>
				</Button>
				<Button
					variant="ghost"
					size="icon"
					className="size-9"
					aria-label="Notifications"
				>
					<span
						aria-hidden="true"
						className="iconify hugeicons--notification-02 size-4.5"
					/>
				</Button>
				<UserMenu />
			</div>
		</header>
	);
}
