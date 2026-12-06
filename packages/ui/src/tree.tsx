"use client";

import { Button } from "react-aria-components/Button";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import {
	Tree as RACTree,
	TreeItem as RACTreeItem,
	TreeItemContent as RACTreeItemContent,
	type TreeItemProps as RACTreeItemProps,
	type TreeProps as RACTreeProps,
} from "react-aria-components/Tree";
import {
	type DropIndicatorProps,
	DropIndicator as RACDropIndicator,
} from "react-aria-components/useDragAndDrop";
import { cx } from "@/lib/utils";
import { Checkbox } from "./checkbox";

/**
 * Une arborescence navigable au clavier : fleches haut/bas pour se deplacer,
 * droite/gauche pour deplier/replier. Selection, actions et glisser-deposer
 * sont geres par React Aria.
 */
export function Tree<T extends object>({
	className,
	...props
}: RACTreeProps<T>) {
	return (
		<RACTree
			{...props}
			data-slot="tree"
			className={composeRenderProps(className, (className) =>
				cx(
					"relative w-full overflow-auto rounded-(--radius-lg) border border-border bg-background p-1 text-sm outline-hidden",
					"data-focus-visible:ring-2 data-focus-visible:ring-ring/50",
					"data-drop-target:ring-2 data-drop-target:ring-primary",
					"data-empty:flex data-empty:min-h-24 data-empty:items-center data-empty:justify-center data-empty:text-muted-foreground",
					className,
				),
			)}
		/>
	);
}

export interface TreeItemProps<T = object>
	extends Omit<RACTreeItemProps<T>, "textValue" | "children"> {
	/** Le libelle de l'element. */
	title: React.ReactNode;
	/** Texte pour la recherche au clavier ; deduit de `title` s'il est une chaine. */
	textValue?: string;
	/** Icone avant le libelle. Peut dependre de l'etat (deplie ou non). */
	icon?:
		| React.ReactNode
		| ((state: { isExpanded: boolean }) => React.ReactNode);
	/** Contenu a droite de la ligne : badge, compteur, menu d'actions. */
	end?: React.ReactNode;
	/** Les elements enfants. */
	children?: React.ReactNode;
}

export function TreeItem<T extends object>({
	title,
	textValue,
	icon,
	end,
	className,
	children,
	...props
}: TreeItemProps<T>) {
	return (
		<RACTreeItem
			{...props}
			textValue={textValue ?? (typeof title === "string" ? title : "")}
			data-slot="tree-item"
			className={composeRenderProps(className, (className) =>
				cx(
					"group/item relative flex min-h-9 cursor-default items-center rounded-(--radius-ui) pe-2 text-(--control-text) outline-hidden select-none",
					"transition-colors duration-(--duration-fast)",
					"data-hovered:bg-(--item-hover) data-pressed:bg-(--item-hover)",
					"data-selected:bg-primary/8 data-selected:text-title-foreground",
					"data-focus-visible:outline-2 data-focus-visible:-outline-offset-2 data-focus-visible:outline-ring",
					"data-disabled:opacity-50 data-dragging:opacity-50",
					"data-drop-target:bg-primary/10 data-drop-target:outline-2 data-drop-target:-outline-offset-2 data-drop-target:outline-primary",
					className,
				),
			)}
		>
			<RACTreeItemContent>
				{({
					hasChildItems,
					isExpanded,
					selectionMode,
					selectionBehavior,
					allowsDragging,
				}) => (
					<div className="flex min-w-0 flex-1 items-center gap-1.5">
						{allowsDragging && (
							<Button
								slot="drag"
								className="flex size-6 shrink-0 cursor-grab items-center justify-center rounded-(--radius-sm) text-muted-foreground outline-hidden data-hovered:bg-(--overlay-light) data-focus-visible:ring-2 data-focus-visible:ring-ring"
							>
								<span
									aria-hidden="true"
									className="iconify ph--dots-six-vertical-bold size-4"
								/>
							</Button>
						)}
						{selectionMode !== "none" && selectionBehavior === "toggle" && (
							<Checkbox slot="selection" />
						)}
						{/* Indentation : un pas par niveau. */}
						<span
							aria-hidden="true"
							className="w-[calc((var(--tree-item-level)-1)*var(--spacing)*4)] shrink-0"
						/>
						{hasChildItems ? (
							<Button
								slot="chevron"
								className="flex size-6 shrink-0 items-center justify-center rounded-(--radius-sm) text-muted-foreground outline-hidden data-hovered:bg-(--overlay-light) data-focus-visible:ring-2 data-focus-visible:ring-ring"
							>
								<span
									aria-hidden="true"
									className={cx(
										"iconify ph--caret-right-bold size-3.5 transition-transform duration-(--duration-fast) ease-(--ease-out) rtl:rotate-180",
										isExpanded && "rotate-90 rtl:rotate-90",
									)}
								/>
							</Button>
						) : (
							<span aria-hidden="true" className="size-6 shrink-0" />
						)}
						{icon && (
							<span className="flex shrink-0 items-center text-muted-foreground [&>*]:size-4">
								{typeof icon === "function" ? icon({ isExpanded }) : icon}
							</span>
						)}
						<span className="min-w-0 flex-1 truncate">{title}</span>
						{end && (
							<span className="ms-auto flex shrink-0 items-center gap-1">
								{end}
							</span>
						)}
					</div>
				)}
			</RACTreeItemContent>
			{children}
		</RACTreeItem>
	);
}

/** Le trait qui montre ou l'element sera depose dans l'arbre. */
export function TreeDropIndicator({ className, ...props }: DropIndicatorProps) {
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
