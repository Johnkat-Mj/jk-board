"use client";

import { composeRenderProps } from "react-aria-components/composeRenderProps";
import type { ToggleButtonProps } from "react-aria-components/ToggleButton";
import { ToggleButton } from "react-aria-components/ToggleButton";
import { tv, type VariantProps } from "tailwind-variants";

/** Variantes du toggle, a la shadcn : `default` ou `outline`, trois tailles. */
export const toggleVariants = tv({
	base: [
		"inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-(--radius-ui) text-sm font-medium outline-none",
		"transition-[color,background-color,box-shadow,scale] duration-150 ease-(--ease-out)",
		"hover:bg-(--overlay-light) hover:text-title-foreground",
		"data-selected:bg-muted data-selected:text-title-foreground",
		"data-focus-visible:ring-3 data-focus-visible:ring-ring/40",
		"data-disabled:pointer-events-none data-disabled:opacity-50",
		"[&_svg]:pointer-events-none [&_svg]:shrink-0",
		"data-pressed:scale-[0.97] motion-reduce:data-pressed:scale-100",
	],
	variants: {
		variant: {
			default: "bg-transparent text-foreground",
			outline: "border border-border bg-transparent text-foreground shadow-xs",
			// Active : le fond primaire. Pour un etat « allume » tres visible.
			solid:
				"bg-transparent text-foreground data-selected:bg-primary data-selected:text-primary-foreground data-selected:hover:bg-primary/90",
		},
		size: {
			xs: "h-7 min-w-7 gap-1 px-1.5 text-xs",
			default: "h-9 min-w-9 px-2",
			sm: "h-8 min-w-8 px-1.5",
			lg: "h-10 min-w-10 px-2.5",
		},
	},
	defaultVariants: {
		variant: "default",
		size: "default",
	},
});

export type ToggleVariants = VariantProps<typeof toggleVariants>;
export type ToggleSize = NonNullable<ToggleVariants["size"]>;

export interface ToggleProps extends ToggleButtonProps, ToggleVariants {
	ref?: React.Ref<HTMLButtonElement>;
}

export function Toggle({
	className,
	variant,
	size,
	ref,
	...props
}: ToggleProps) {
	return (
		<ToggleButton
			ref={ref}
			data-slot="toggle"
			className={composeRenderProps(className, (className) =>
				toggleVariants({ variant, size, className }),
			)}
			{...props}
		/>
	);
}
