"use client";

import { createContext, use } from "react";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import {
	SelectionIndicator,
	ToggleButtonGroup,
	type ToggleButtonGroupProps,
	type ToggleButtonProps,
} from "react-aria-components/ToggleButtonGroup";
import { tv } from "tailwind-variants";
import { cx } from "@/lib/utils";
import { Toggle, type ToggleProps, type ToggleSize } from "./toggle";

/**
 * - `default` : une boite, les boutons a l'interieur, l'actif sur fond gris ;
 * - `attached` : des boutons accoles qui partagent leurs bordures ;
 * - `segmented` : un rail gris ou l'actif est un fond sureleve qui glisse
 *   d'un bouton a l'autre (selection simple de preference).
 */
type ToggleGroupAppearance = "default" | "attached" | "segmented";

interface ToggleGroupContextValue
	extends Pick<ToggleButtonGroupProps, "selectionMode" | "orientation"> {
	size?: ToggleSize;
	variant?: ToggleProps["variant"];
	appearance: ToggleGroupAppearance;
	showCheckmark?: boolean;
}

const ToggleGroupContext = createContext<ToggleGroupContextValue>({
	size: "default",
	selectionMode: "single",
	orientation: "horizontal",
	appearance: "default",
});

const useToggleGroupContext = () => use(ToggleGroupContext);

const groupStyles = tv({
	base: "flex w-fit [--toggle-gutter:2px]",
	variants: {
		appearance: {
			default:
				"ui-card gap-(--toggle-gutter) ring ring-(--field-border-hover) [--card-padding:2px] [--card-radius:calc(var(--radius-ui)+2px)]",
			attached: "isolate",
			segmented:
				"gap-(--toggle-gutter) rounded-[calc(var(--radius-ui)+3px)] bg-muted p-[3px]",
		},
		orientation: {
			horizontal: "flex-row",
			vertical: "flex-col",
		},
	},
});

interface ToggleGroupProps extends ToggleButtonGroupProps {
	size?: ToggleSize;
	/** Style des boutons (voir Toggle). */
	variant?: ToggleProps["variant"];
	/** Forme du groupe. */
	appearance?: ToggleGroupAppearance;
	/** Une coche en fin d'item selectionne (utile en vertical, avec du texte). */
	showCheckmark?: boolean;
}

const ToggleGroup = ({
	size = "default",
	variant,
	appearance = "default",
	orientation = "horizontal",
	selectionMode = "single",
	showCheckmark = false,
	className,
	...props
}: ToggleGroupProps) => {
	return (
		<ToggleGroupContext.Provider
			value={{
				size,
				variant: variant ?? (appearance === "attached" ? "outline" : undefined),
				selectionMode,
				orientation,
				appearance,
				showCheckmark,
			}}
		>
			<ToggleButtonGroup
				data-slot="control"
				data-appearance={appearance}
				selectionMode={selectionMode}
				orientation={orientation}
				className={composeRenderProps(className, (className, { orientation }) =>
					groupStyles({ appearance, orientation, className }),
				)}
				{...props}
			/>
		</ToggleGroupContext.Provider>
	);
};

interface ToggleGroupItemProps extends ToggleButtonProps {
	size?: ToggleSize;
}

const ToggleGroupItem = ({ className, children, ...props }: ToggleProps) => {
	const { size, variant, appearance, orientation, showCheckmark } =
		useToggleGroupContext();
	const vertical = orientation === "vertical";

	const appearanceClass =
		appearance === "attached"
			? vertical
				? "border-(--field-border) rounded-none -mt-px first:mt-0 first:rounded-t-(--radius-ui) last:rounded-b-(--radius-ui) data-focus-visible:z-10 data-selected:z-1"
				: "border-(--field-border) rounded-none -ms-px first:ms-0 first:rounded-s-(--radius-ui) last:rounded-e-(--radius-ui) data-focus-visible:z-10 data-selected:z-1"
			: appearance === "segmented"
				? "relative isolate rounded-(--radius-ui) text-muted-foreground hover:bg-transparent hover:text-title-foreground data-selected:bg-transparent data-selected:text-title-foreground"
				: // Dans la boite : gris au repos, le texte se renforce au survol et a l'activation.
					// En solid, l'item actif garde le texte sur fond primaire.
					variant === "solid"
					? "text-muted-foreground"
					: "text-muted-foreground data-selected:text-title-foreground";

	const content = composeRenderProps(children, (children, { isSelected }) => (
		<>
			{appearance === "segmented" ? (
				<SelectionIndicator
					className={cx(
						"absolute inset-0 -z-1 rounded-[inherit] bg-background shadow-xs ring-1 ring-foreground/5",
						"motion-safe:transition-[translate,width,height] motion-safe:duration-(--duration-fast) motion-safe:ease-(--ease-out)",
					)}
				/>
			) : null}
			{children}
			{showCheckmark ? (
				<span
					aria-hidden="true"
					data-slot="checkmark"
					className={cx(
						"iconify ph--check-bold ms-auto size-3.5 shrink-0 text-primary",
						!isSelected && "invisible",
					)}
				/>
			) : null}
		</>
	));

	return (
		<Toggle
			data-slot="toggle-group-item"
			size={size}
			variant={variant}
			{...props}
			className={composeRenderProps(className, (className) =>
				cx(appearanceClass, vertical && "w-full justify-start", className),
			)}
		>
			{content}
		</Toggle>
	);
};

export type { ToggleGroupProps, ToggleGroupItemProps, ToggleGroupAppearance };
export { ToggleGroup, ToggleGroupItem };
