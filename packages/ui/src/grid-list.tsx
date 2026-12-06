"use client";

import { Button } from "react-aria-components/Button";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import {
	GridList as RACGridList,
	GridListHeader as RACGridListHeader,
	GridListItem as RACGridListItem,
	type GridListItemProps as RACGridListItemProps,
	type GridListProps as RACGridListProps,
	GridListSection as RACGridListSection,
	type GridListSectionProps as RACGridListSectionProps,
} from "react-aria-components/GridList";
import {
	type DropIndicatorProps,
	DropIndicator as RACDropIndicator,
} from "react-aria-components/useDragAndDrop";
import { cx } from "@/lib/utils";
import { Checkbox } from "./checkbox";

/**
 * Une liste interactive : chaque ligne peut contenir des boutons, liens ou
 * menus, atteignables au clavier (fleches pour les lignes, Tab pour leur
 * contenu). Selection, actions et glisser-deposer sont geres par React Aria.
 *
 * `layout="grid"` affiche les elements en cartes (fleches dans les deux sens).
 */
export function GridList<T extends object>({
	className,
	...props
}: RACGridListProps<T>) {
	return (
		<RACGridList
			{...props}
			data-slot="grid-list"
			className={composeRenderProps(className, (className, { layout }) =>
				cx(
					"group/grid-list relative w-full overflow-auto text-sm outline-hidden",
					layout === "grid"
						? "grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-3 p-0.5"
						: "flex flex-col rounded-(--radius-lg) border border-border bg-background",
					"data-focus-visible:ring-2 data-focus-visible:ring-ring/50",
					"data-drop-target:ring-2 data-drop-target:ring-primary data-drop-target:bg-primary/5",
					"data-empty:flex data-empty:min-h-24 data-empty:items-center data-empty:justify-center data-empty:text-muted-foreground",
					className,
				),
			)}
		/>
	);
}

export interface GridListItemProps<T = object>
	extends RACGridListItemProps<T> {}

export function GridListItem<T extends object>({
	className,
	children,
	...props
}: GridListItemProps<T>) {
	const textValue =
		props.textValue ?? (typeof children === "string" ? children : undefined);
	return (
		<RACGridListItem
			{...props}
			textValue={textValue}
			data-slot="grid-list-item"
			className={composeRenderProps(className, (className) =>
				cx(
					"group/item relative flex min-h-11 cursor-default items-center gap-3 px-3 py-2 text-(--control-text) outline-hidden select-none",
					"transition-colors duration-(--duration-fast)",
					// En liste : des lignes separees. En grille : des cartes.
					"group-data-[layout=stack]/grid-list:border-t group-data-[layout=stack]/grid-list:border-border group-data-[layout=stack]/grid-list:first:border-t-0",
					"group-data-[layout=stack]/grid-list:first:rounded-t-[inherit] group-data-[layout=stack]/grid-list:last:rounded-b-[inherit]",
					"group-data-[layout=grid]/grid-list:flex-col group-data-[layout=grid]/grid-list:items-stretch group-data-[layout=grid]/grid-list:rounded-(--radius-lg) group-data-[layout=grid]/grid-list:border group-data-[layout=grid]/grid-list:border-border group-data-[layout=grid]/grid-list:bg-background group-data-[layout=grid]/grid-list:p-3",
					"data-hovered:bg-(--item-hover) data-pressed:bg-(--item-hover)",
					"data-selected:bg-primary/8 data-selected:text-title-foreground group-data-[layout=grid]/grid-list:data-selected:border-primary/50",
					"data-focus-visible:outline-2 data-focus-visible:-outline-offset-2 data-focus-visible:outline-ring",
					"data-disabled:opacity-50",
					"data-dragging:opacity-50",
					"data-drop-target:bg-primary/10 data-drop-target:outline-2 data-drop-target:-outline-offset-2 data-drop-target:outline-primary",
					className,
				),
			)}
		>
			{composeRenderProps(
				children,
				(children, { selectionMode, selectionBehavior, allowsDragging }) => (
					<>
						{allowsDragging && (
							<Button
								slot="drag"
								className={cx(
									"-ms-1 flex size-6 shrink-0 cursor-grab items-center justify-center rounded-(--radius-sm) text-muted-foreground outline-hidden",
									"data-hovered:bg-(--overlay-light) data-pressed:cursor-grabbing data-focus-visible:ring-2 data-focus-visible:ring-ring",
									"group-data-[layout=grid]/grid-list:absolute group-data-[layout=grid]/grid-list:top-2 group-data-[layout=grid]/grid-list:right-2",
								)}
							>
								<span
									aria-hidden="true"
									className="iconify ph--dots-six-vertical-bold size-4"
								/>
							</Button>
						)}
						{selectionMode !== "none" && selectionBehavior === "toggle" && (
							<Checkbox
								slot="selection"
								className="group-data-[layout=grid]/grid-list:absolute group-data-[layout=grid]/grid-list:top-3 group-data-[layout=grid]/grid-list:left-3"
							/>
						)}
						{children}
					</>
				),
			)}
		</RACGridListItem>
	);
}

export function GridListSection<T extends object>({
	className,
	...props
}: RACGridListSectionProps<T>) {
	return (
		<RACGridListSection {...props} className={cx("flex flex-col", className)} />
	);
}

export function GridListHeader({
	className,
	...props
}: React.HTMLAttributes<HTMLElement>) {
	return (
		<RACGridListHeader
			{...props}
			className={cx(
				"sticky top-0 z-10 border-y border-border bg-(--section-bg,var(--color-muted)) px-3 py-1.5 text-xs font-medium text-muted-foreground first:border-t-0",
				className,
			)}
		/>
	);
}

/**
 * Le trait qui montre ou l'element sera depose. A rendre depuis
 * `renderDropIndicator` de `useDragAndDrop`.
 */
export function GridListDropIndicator({
	className,
	...props
}: DropIndicatorProps) {
	return (
		<RACDropIndicator
			{...props}
			className={composeRenderProps(className, (className) =>
				cx(
					"relative z-20 h-0 outline-hidden",
					"data-drop-target:before:absolute data-drop-target:before:inset-x-2 data-drop-target:before:-top-px data-drop-target:before:h-0.5 data-drop-target:before:rounded-full data-drop-target:before:bg-primary",
					className,
				),
			)}
		/>
	);
}

/** Petit texte secondaire sous le libelle d'une ligne. */
export function GridListDescription({
	className,
	...props
}: React.HTMLAttributes<HTMLSpanElement>) {
	return (
		<span
			{...props}
			className={cx("block truncate text-xs text-muted-foreground", className)}
		/>
	);
}
