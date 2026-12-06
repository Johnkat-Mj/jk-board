"use client";

import { createContext, use } from "react";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import {
	ProgressList as RACProgressList,
	ProgressListItem as RACProgressListItem,
	ProgressListItemContent as RACProgressListItemContent,
	type ProgressListItemProps as RACProgressListItemProps,
	type ProgressListProps as RACProgressListProps,
} from "react-aria-components/ProgressList";
import { cx } from "@/lib/utils";

type Orientation = "horizontal" | "vertical";

const OrientationContext = createContext<Orientation>("horizontal");

const CheckMark = () => (
	<svg
		aria-hidden="true"
		viewBox="0 0 256 256"
		fill="currentColor"
		className="size-3.5"
	>
		<path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" />
	</svg>
);

export interface ProgressListProps<T> extends RACProgressListProps<T> {
	/** Etapes cote a cote (defaut) ou empilees, avec leur description. */
	orientation?: Orientation;
}

/**
 * Montre ou en est l'utilisateur dans un processus a etapes. Ce n'est pas
 * interactif : pour naviguer entre les etapes, utiliser un Wizard.
 */
export function ProgressList<T extends object>({
	orientation = "horizontal",
	className,
	...props
}: ProgressListProps<T>) {
	return (
		<OrientationContext value={orientation}>
			<RACProgressList
				{...props}
				data-slot="progress-list"
				data-orientation={orientation}
				className={cx(
					"m-0 flex max-w-full list-none p-0 text-sm text-(--control-text)",
					orientation === "vertical" ? "flex-col" : "flex-row",
					className,
				)}
			/>
		</OrientationContext>
	);
}

export interface ProgressListItemProps
	extends Omit<RACProgressListItemProps, "children"> {
	children?: React.ReactNode;
	/** Texte secondaire sous le libelle. */
	description?: React.ReactNode;
}

/** Le rond numerote : coche si l'etape est faite, plein si c'est l'etape courante. */
export function StepMarker({
	isCurrent,
	isCompleted,
	stepNumber,
	className,
}: {
	isCurrent: boolean;
	isCompleted: boolean;
	stepNumber: number;
	className?: string;
}) {
	return (
		<span
			aria-hidden="true"
			className={cx(
				"relative z-1 flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tabular-nums transition-colors duration-(--duration-fast)",
				isCompleted
					? "border-transparent bg-primary text-primary-foreground"
					: isCurrent
						? "border-primary bg-background text-primary ring-4 ring-primary/15"
						: "border-border bg-background text-muted-foreground",
				"forced-color-adjust-none forced-colors:border-[ButtonBorder]",
				className,
			)}
		>
			{isCompleted ? <CheckMark /> : stepNumber}
		</span>
	);
}

/**
 * Les traits de liaison : chaque etape dessine sa moitie de trait vers ses
 * voisines, colore quand les deux etapes sont faites ou courantes.
 */
export const stepConnector = {
	horizontal: [
		"before:col-start-1 before:row-start-1 before:h-0.5 before:rounded-full before:bg-border [:first-child>&]:before:invisible",
		"after:col-start-3 after:row-start-1 after:h-0.5 after:rounded-full after:bg-border [:last-child>&]:after:invisible",
		"[:is([data-current],[data-completed])+[data-completed]>&]:before:bg-primary [:is([data-current],[data-completed])+[data-current]>&]:before:bg-primary",
		"[[data-completed]:has(+:is([data-current],[data-completed]))>&]:after:bg-primary",
	],
};

export function ProgressListItem({
	children,
	description,
	className,
	...props
}: ProgressListItemProps) {
	const orientation = use(OrientationContext);
	return (
		<RACProgressListItem
			{...props}
			data-slot="progress-list-item"
			className={composeRenderProps(className, (className) =>
				cx(
					"group/step",
					orientation === "horizontal" ? "min-w-20 flex-1" : "relative",
					className,
				),
			)}
		>
			{({ isCurrent, isCompleted, stepNumber }) =>
				orientation === "horizontal" ? (
					<RACProgressListItemContent
						className={cx(
							"grid grid-cols-[1fr_auto_1fr] items-center gap-x-2 gap-y-2 text-center",
							stepConnector.horizontal,
						)}
					>
						<StepMarker
							isCurrent={isCurrent}
							isCompleted={isCompleted}
							stepNumber={stepNumber}
							className="col-start-2 row-start-1"
						/>
						<span className="col-span-full row-start-2 px-1">
							<span
								className={cx(
									"block",
									isCurrent || isCompleted
										? "font-medium text-title-foreground"
										: "text-muted-foreground",
								)}
							>
								{children}
							</span>
							{description && (
								<span className="block text-xs text-muted-foreground">
									{description}
								</span>
							)}
						</span>
					</RACProgressListItemContent>
				) : (
					<RACProgressListItemContent
						className={cx(
							"relative grid grid-cols-[auto_1fr] gap-x-3 pb-6 group-last/step:pb-0",
							// Trait vertical sous le rond, jusqu'a l'etape suivante.
							"before:absolute before:start-[calc(0.875rem-1px)] before:top-8 before:bottom-1 before:w-0.5 before:rounded-full before:bg-border group-last/step:before:hidden",
							isCompleted && "before:bg-primary",
						)}
					>
						<StepMarker
							isCurrent={isCurrent}
							isCompleted={isCompleted}
							stepNumber={stepNumber}
						/>
						<span className="pt-1">
							<span
								className={cx(
									"block",
									isCurrent || isCompleted
										? "font-medium text-title-foreground"
										: "text-muted-foreground",
								)}
							>
								{children}
							</span>
							{description && (
								<span className="mt-0.5 block text-sm text-muted-foreground">
									{description}
								</span>
							)}
						</span>
					</RACProgressListItemContent>
				)
			}
		</RACProgressListItem>
	);
}
