"use client";

import { composeRenderProps } from "react-aria-components/composeRenderProps";
import {
	Wizard as RACWizard,
	WizardPanel as RACWizardPanel,
	WizardPanels as RACWizardPanels,
	WizardStep as RACWizardStep,
	WizardStepList as RACWizardStepList,
	type WizardStepProps as RACWizardStepProps,
	type WizardPanelProps,
	type WizardPanelsProps,
	type WizardProps,
	type WizardStepListProps,
} from "react-aria-components/Wizard";
import { cx } from "@/lib/utils";
import { Button, type ButtonProps } from "./button";
import { StepMarker } from "./progress-list";

/**
 * Un processus a etapes ou chaque etape est un panneau. Les boutons
 * `slot="previous"` et `slot="next"` (voir WizardButtons) avancent et
 * reculent, en sautant les etapes desactivees ; la liste des etapes permet
 * de revenir a une etape faite.
 */
export function Wizard({ className, ...props }: WizardProps) {
	return (
		<RACWizard
			{...props}
			data-slot="wizard"
			className={composeRenderProps(className, (className) =>
				cx("flex w-full max-w-full flex-col gap-6 text-sm", className),
			)}
		/>
	);
}

export function WizardStepList<T extends object>({
	className,
	...props
}: WizardStepListProps<T>) {
	return (
		<RACWizardStepList
			{...props}
			className={composeRenderProps(className, (className) =>
				cx("flex", className),
			)}
		/>
	);
}

export interface WizardStepProps extends Omit<RACWizardStepProps, "children"> {
	children?: React.ReactNode;
	description?: React.ReactNode;
}

export function WizardStep({
	children,
	description,
	className,
	...props
}: WizardStepProps) {
	return (
		<RACWizardStep
			{...props}
			className={composeRenderProps(className, (className) =>
				cx(
					"group/step grid min-w-20 flex-1 cursor-default grid-cols-[1fr_auto_1fr] items-center gap-x-2 gap-y-2 text-center outline-hidden",
					// Chaque etape dessine sa moitie de trait vers ses voisines.
					"before:col-start-1 before:row-start-1 before:h-0.5 before:rounded-full before:bg-border first:before:invisible",
					"after:col-start-3 after:row-start-1 after:h-0.5 after:rounded-full after:bg-border last:after:invisible",
					"[:is([data-selected],[data-completed])+&:is([data-selected],[data-completed])]:before:bg-primary",
					"[&[data-completed]:has(+:is([data-selected],[data-completed]))]:after:bg-primary",
					"data-disabled:cursor-not-allowed",
					className,
				),
			)}
		>
			{({
				isSelected,
				isCompleted,
				isFocusVisible,
				isHovered,
				isDisabled,
				stepNumber,
			}) => (
				<>
					<StepMarker
						isCurrent={isSelected}
						isCompleted={isCompleted}
						stepNumber={stepNumber}
						className={cx(
							"col-start-2 row-start-1",
							isFocusVisible && "outline-2 outline-offset-2 outline-ring",
							isHovered && !isDisabled && !isSelected && "border-primary/60",
						)}
					/>
					<span className="col-span-full row-start-2 min-w-0 px-1">
						<span
							className={cx(
								"block truncate",
								isSelected
									? "font-semibold text-title-foreground"
									: isCompleted
										? "font-medium text-title-foreground"
										: "text-muted-foreground",
								isHovered && !isDisabled && "underline underline-offset-4",
							)}
						>
							{children}
						</span>
						{description && (
							<span className="block truncate text-xs text-muted-foreground">
								{description}
							</span>
						)}
					</span>
				</>
			)}
		</RACWizardStep>
	);
}

export function WizardPanels<T extends object>(props: WizardPanelsProps<T>) {
	return <RACWizardPanels {...props} />;
}

export function WizardPanel({ className, ...props }: WizardPanelProps) {
	return (
		<RACWizardPanel
			{...props}
			className={composeRenderProps(className, (className) =>
				cx(
					"rounded-(--radius-lg) outline-hidden data-focus-visible:ring-2 data-focus-visible:ring-ring/50",
					className,
				),
			)}
		/>
	);
}

/**
 * Retour et Suivant. Ils peuvent se placer n'importe ou dans le Wizard et se
 * desactivent quand il n'y a pas d'etape avant ou apres.
 */
export function WizardButtons({
	previousLabel = "Back",
	nextLabel = "Next",
	className,
	size = "sm",
	children,
}: {
	previousLabel?: React.ReactNode;
	nextLabel?: React.ReactNode;
	className?: string;
	size?: ButtonProps["size"];
	/** Remplace le bouton Suivant (par exemple par « Creer » a la derniere etape). */
	children?: React.ReactNode;
}) {
	return (
		<div className={cx("flex items-center justify-between gap-2", className)}>
			<Button slot="previous" variant="outline" size={size}>
				{previousLabel}
			</Button>
			{children ?? (
				<Button slot="next" size={size}>
					{nextLabel}
				</Button>
			)}
		</div>
	);
}
