"use client";

import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { Group, type GroupProps } from "react-aria-components/Group";
import {
	Separator as RACSeparator,
	type SeparatorProps,
} from "react-aria-components/Separator";
import { ToggleButtonGroupContext } from "react-aria-components/ToggleButtonGroup";
import {
	Toolbar as RACToolbar,
	type ToolbarProps as RACToolbarProps,
} from "react-aria-components/Toolbar";
import { tv, type VariantProps } from "tailwind-variants";
import { cx } from "@/lib/utils";

const toolbarStyles = tv({
	base: "flex flex-wrap gap-1",
	variants: {
		orientation: {
			horizontal: "flex-row items-center",
			vertical: "flex-col items-stretch",
		},
		variant: {
			outline:
				"w-fit rounded-(--radius-lg) border border-border bg-background p-1 shadow-xs",
			plain: "",
		},
	},
	defaultVariants: { variant: "outline" },
});

export interface ToolbarProps
	extends RACToolbarProps,
		Pick<VariantProps<typeof toolbarStyles>, "variant"> {}

/**
 * Une barre d'outils : un seul arret de tabulation, les fleches passent d'un
 * controle a l'autre. Boutons, toggles, ToggleGroup, menus et champs s'y
 * placent tels quels.
 */
export function Toolbar({ className, variant, ...props }: ToolbarProps) {
	return (
		<ToggleButtonGroupContext.Provider
			value={{ orientation: props.orientation }}
		>
			<RACToolbar
				{...props}
				data-slot="toolbar"
				className={composeRenderProps(className, (className, { orientation }) =>
					toolbarStyles({ orientation, variant, className }),
				)}
			/>
		</ToggleButtonGroupContext.Provider>
	);
}

/** Regroupe des controles lies (avec un `aria-label`). */
export function ToolbarGroup({ className, ...props }: GroupProps) {
	return (
		<Group
			{...props}
			className={composeRenderProps(className, (className) =>
				cx("flex items-center gap-1", className),
			)}
		/>
	);
}

/**
 * Separateur. Vertical par defaut (pour une barre horizontale) ; passer
 * `orientation="horizontal"` dans une barre verticale.
 */
export function ToolbarSeparator({
	className,
	orientation = "vertical",
	...props
}: SeparatorProps) {
	return (
		<RACSeparator
			{...props}
			orientation={orientation}
			className={cx(
				"shrink-0 border-0 bg-border",
				orientation === "vertical"
					? "mx-0.5 h-5 w-px self-center"
					: "my-0.5 h-px w-full",
				className,
			)}
		/>
	);
}
