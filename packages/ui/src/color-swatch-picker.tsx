"use client";

import {
	ColorSwatchPicker as RACColorSwatchPicker,
	ColorSwatchPickerItem as RACColorSwatchPickerItem,
	type ColorSwatchPickerItemProps as RACColorSwatchPickerItemProps,
	type ColorSwatchPickerProps as RACColorSwatchPickerProps,
} from "react-aria-components/ColorSwatchPicker";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "@/lib/utils";
import { ColorSwatch, type ColorSwatchProps } from "./color-swatch";

export interface ColorSwatchPickerProps extends RACColorSwatchPickerProps {}

/** Une palette de couleurs predefinies ; une seule est selectionnee. */
export function ColorSwatchPicker({
	className,
	...props
}: ColorSwatchPickerProps) {
	return (
		<RACColorSwatchPicker
			{...props}
			data-slot="color-swatch-picker"
			className={composeRenderProps(className, (className, { layout }) =>
				cx(
					"flex gap-1.5",
					layout === "stack" ? "flex-col" : "flex-wrap",
					className,
				),
			)}
		/>
	);
}

export interface ColorSwatchPickerItemProps
	extends RACColorSwatchPickerItemProps,
		Pick<ColorSwatchProps, "size" | "shape"> {}

export function ColorSwatchPickerItem({
	className,
	size,
	shape = "square",
	...props
}: ColorSwatchPickerItemProps) {
	const radius = shape === "circle" ? "rounded-full" : "rounded-(--radius-ui)";
	return (
		<RACColorSwatchPickerItem
			{...props}
			className={composeRenderProps(className, (className) =>
				cx(
					"group/swatch relative cursor-default outline-hidden",
					radius,
					"data-focus-visible:ring-2 data-focus-visible:ring-ring data-focus-visible:ring-offset-2 data-focus-visible:ring-offset-background",
					"data-disabled:opacity-40",
					className,
				),
			)}
		>
			<ColorSwatch size={size} shape={shape} />
			<span
				aria-hidden="true"
				className={cx(
					"pointer-events-none absolute inset-0 border-2 border-white opacity-0 outline-2 outline-title-foreground transition-opacity duration-(--duration-fast)",
					"group-data-selected/swatch:opacity-100 forced-color-adjust-none",
					radius,
				)}
			/>
		</RACColorSwatchPickerItem>
	);
}
