import { useState } from "react";
import { Button } from "#/components/jk/button";
import { Input, InputGroup, InputLeading } from "#/components/jk/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "#/components/jk/select";
import { SidebarToggler } from "#/components/jk/sidebar";
import { ToggleGroup, ToggleGroupItem } from "#/components/jk/toggle-group";
import { period } from "#/data/lms";

const ranges = [
	{ id: "7d", label: "Last 7 days" },
	{ id: "30d", label: "Last 30 days" },
	{ id: "90d", label: "Last 90 days" },
];

/** Bascule entre les cours publies et l'apercu des brouillons. */
function ViewToggle() {
	const [view, setView] = useState(new Set(["live"]));
	return (
		<ToggleGroup
			aria-label="Course view"
			size="sm"
			selectionMode="single"
			disallowEmptySelection
			selectedKeys={view}
			onSelectionChange={(keys) => setView(new Set([...keys].map(String)))}
			className="bg-muted ring-0"
		>
			<ToggleGroupItem
				id="live"
				className="px-3 data-selected:bg-card data-selected:shadow-xs"
			>
				<span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
				Live
			</ToggleGroupItem>
			<ToggleGroupItem
				id="preview"
				className="px-3 text-muted-foreground data-selected:bg-card data-selected:shadow-xs"
			>
				Preview
			</ToggleGroupItem>
		</ToggleGroup>
	);
}

/**
 * En-tete de page : titre et periode a gauche, controles a droite. Tous
 * les controles font 36px (toggle `sm` + 2px de piste, select h-9,
 * `InputGroup size="md"`, bouton `icon-sm`).
 */
export function AppHeader() {
	return (
		<header className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-border px-4 py-4 sm:px-8">
			<SidebarToggler aria-label="Open sidebar" className="lg:hidden">
				<span
					aria-hidden="true"
					className="iconify hugeicons--sidebar-left size-4.5"
				/>
			</SidebarToggler>
			<div className="flex min-w-0 items-baseline gap-3">
				<h1 className="text-xl font-semibold tracking-tight text-title-foreground">
					Home
				</h1>
				<p className="hidden truncate text-sm text-muted-foreground xl:block">
					{period.label} · {period.compare}
				</p>
			</div>

			<div className="ms-auto flex flex-wrap items-center gap-2">
				<ViewToggle />
				<Select
					aria-label="Period"
					defaultSelectedKey="30d"
					className="max-sm:hidden"
				>
					<SelectTrigger
						size="none"
						className="h-9 w-40 bg-card px-3 text-sm"
						prefix={
							<span
								aria-hidden="true"
								className="iconify hugeicons--calendar-03 flex size-4"
							/>
						}
					/>
					<SelectContent items={ranges} popover={{ placement: "bottom end" }}>
						{(item) => <SelectItem id={item.id}>{item.label}</SelectItem>}
					</SelectContent>
				</Select>
				<search className="w-52 max-md:hidden">
					<InputGroup size="md" className="bg-card">
						<InputLeading absolute>
							<span
								aria-hidden="true"
								className="iconify hugeicons--search-01 size-4 text-muted-foreground"
							/>
						</InputLeading>
						<Input
							variant="unstyled"
							placeholder="Search"
							aria-label="Search"
							className="ps-9"
						/>
					</InputGroup>
				</search>
				<Button
					variant="outline"
					size="icon-sm"
					aria-label="Notifications, 2 unread"
					className="relative bg-card"
				>
					<span
						aria-hidden="true"
						className="iconify hugeicons--notification-02 size-4.5"
					/>
					<span className="absolute top-2 right-2 size-2 rounded-full bg-primary ring-2 ring-card" />
				</Button>
			</div>
		</header>
	);
}
