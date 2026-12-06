import { useState } from "react";
import type { Selection } from "react-aria-components";
import { Button } from "#/components/jk/button";
import {
	Menu,
	MenuContent,
	MenuIcon,
	MenuItem,
	MenuLabel,
	MenuSection,
	MenuSeparator,
} from "#/components/jk/menu";
import { type Workspace, workspaces } from "#/data/crm";
import { useTheme } from "#/hooks/use-theme";
import { cx } from "#/lib/utils";

function WorkspaceTile({
	workspace,
	size = "md",
}: {
	workspace: Workspace;
	size?: "md" | "lg";
}) {
	return (
		<span
			aria-hidden="true"
			className={cx(
				"grid shrink-0 place-items-center rounded-ui font-medium text-primary-foreground shadow-xs",
				size === "lg" ? "size-9 text-sm" : "size-7 text-xs",
				workspace.tone,
			)}
		>
			{workspace.name[0]}
		</span>
	);
}

/** Classes communes : hauteur confortable, icone Lucide attenuee. */
const itemClass = "min-h-10 gap-3 rounded-lg px-2.5";

/**
 * Selecteur de workspace : un `Menu` React Aria, donc navigable au clavier et
 * annonce correctement.
 *   - Les workspaces sont une section a selection unique (`menuitemradio`) ;
 *     l'indicateur natif est remplace par la coche ronde de la maquette.
 *   - « Appearance » est un item qui bascule clair / sombre sans fermer le
 *     menu ; la pilule soleil / lune n'en est que l'indicateur visuel.
 */
export function WorkspaceSwitcher() {
	const [selected, setSelected] = useState<Selection>(
		new Set([workspaces[0].id]),
	);
	const activeId = [...(selected as Set<string>)][0];
	const active = workspaces.find((w) => w.id === activeId) ?? workspaces[0];
	const { theme, setTheme } = useTheme();
	const nextTheme = theme === "dark" ? "light" : "dark";

	return (
		<div className="flex items-center gap-2">
			<div className="flex items-center flex-1 gap-2">
				<span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
				<span
					aria-hidden="true"
					className="iconify ph--star-of-david size-4"
				/>
			</span>
			<span className="text-sm font-medium tracking-tight text-title-foreground truncate">
				{active.name}
			</span>
			</div>
			<Menu>
				<Button
					variant="ghost"
					aria-label={`Workspace: ${active.name}. Open workspace menu`}
					className="h-auto justify-start gap-3 rounded-ui px-2 py-2 hover:bg-(--overlay-light)"
				>
					<span
						aria-hidden="true"
						className="iconify ph--caret-up-down size-4 text-muted-foreground"
					/>
				</Button>

				<MenuContent popover={{ placement: "bottom start" }} className="w-72">
					<MenuSection
						aria-label="Workspaces"
						selectionMode="single"
						disallowEmptySelection
						selectedKeys={selected}
						onSelectionChange={setSelected}
					>
						{workspaces.map((w) => (
							<MenuItem
								key={w.id}
								id={w.id}
								textValue={w.name}
								className={cx(
									itemClass,
									"min-h-11 [&>[data-slot=selection-indicator]]:hidden",
								)}
							>
								{({ isSelected }) => (
									<span className="col-span-full flex w-full items-center gap-3">
										<WorkspaceTile workspace={w} />
										<MenuLabel className="flex-1 text-title-foreground">
											{w.name}
										</MenuLabel>
										{isSelected && (
											<span
												aria-hidden="true"
												className="grid size-5 place-items-center rounded-full bg-primary text-primary-foreground"
											>
												<span className="iconify ph--check size-3" />
											</span>
										)}
									</span>
								)}
							</MenuItem>
						))}
					</MenuSection>
					<MenuItem
						textValue="Create workspace"
						className="mx-1 mt-1 mb-1.5 min-h-9 justify-center gap-2 rounded-lg ring-1 ring-border"
					>
						<span className="col-span-full flex w-full items-center justify-center gap-2">
							<span
								aria-hidden="true"
								className="iconify ph--plus size-4 text-muted-foreground"
							/>
							<MenuLabel className="flex-none">Create workspace</MenuLabel>
						</span>
					</MenuItem>

					<MenuSeparator />

					<MenuItem textValue="Settings" className={itemClass}>
						<MenuIcon aria-hidden="true">
							<span className="iconify ph--gear-six" />
						</MenuIcon>
						<MenuLabel>Settings</MenuLabel>
					</MenuItem>
					<MenuItem textValue="Invite members" className={itemClass}>
						<MenuIcon aria-hidden="true">
							<span className="iconify ph--user-plus" />
						</MenuIcon>
						<MenuLabel>Invite members</MenuLabel>
					</MenuItem>
					<MenuItem
						textValue="Appearance"
						aria-label={`Appearance: ${theme}. Switch to ${nextTheme}`}
						shouldCloseOnSelect={false}
						onAction={() => setTheme(nextTheme)}
						className={itemClass}
					>
						<span className="col-span-full flex w-full items-center gap-3">
							<span aria-hidden="true" className="flex text-muted-foreground">
								<span className="iconify ph--sparkle" />
							</span>
							<MenuLabel>Appearance</MenuLabel>
							<span
								aria-hidden="true"
								className="ms-auto flex gap-0.5 rounded-lg bg-muted p-0.5"
							>
								{(["light", "dark"] as const).map((mode) => (
									<span
										key={mode}
										className={cx(
											"grid h-6 w-8 place-items-center rounded-md text-muted-foreground transition-[background-color,color] duration-150 ease-(--ease-out)",
											theme === mode && "bg-card text-title-foreground shadow-xs",
										)}
									>
										<span
											className={cx(
												"iconify size-3.5",
												mode === "light" ? "ph--sun" : "ph--moon",
											)}
										/>
									</span>
								))}
							</span>
						</span>
					</MenuItem>
					<MenuItem textValue="Log out" className={itemClass}>
						<MenuIcon aria-hidden="true">
							<span className="iconify ph--sign-out" />
						</MenuIcon>
						<MenuLabel>Log out</MenuLabel>
					</MenuItem>
				</MenuContent>
			</Menu>
		</div>
	);
}
