"use client";

import type {
	ComboBoxProps as ComboBoxPrimitiveProps,
	ComboBoxValueProps,
	ListBoxProps,
	PopoverProps,
} from "react-aria-components";
import {
	Button,
	ComboBoxContext,
	ComboBox as ComboBoxPrimitive,
	ComboBoxValue as ComboBoxValuePrimitive,
	ListBox,
	useSlottedContext,
} from "react-aria-components";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "@/lib/utils";
import {
	DropdownDescription,
	DropdownItem,
	DropdownLabel,
	DropdownSection,
	ItemIndicatorContext,
	type ItemIndicatorOptions,
} from "./dropdown";
import { Input, type InputProps } from "./input";
import { PopoverContent } from "./popover";
import { fieldStyles } from "./text-field";

interface ComboBoxProps<
	T extends object,
	M extends "single" | "multiple" = "single",
> extends Omit<ComboBoxPrimitiveProps<T, M>, "children"> {
	children: React.ReactNode;
}

const ComboBox = <
	T extends object,
	M extends "single" | "multiple" = "single",
>({
	className,
	...props
}: ComboBoxProps<T, M>) => {
	return (
		<ComboBoxPrimitive
			data-slot="control"
			className={composeRenderProps(className, (className) =>
				cx(fieldStyles(), className),
			)}
			{...props}
		/>
	);
};

interface ComboBoxListProps<T extends object>
	extends Omit<ListBoxProps<T>, "layout" | "orientation">,
		Pick<PopoverProps, "placement">,
		ItemIndicatorOptions {
	popover?: Omit<PopoverProps, "children">;
}

const ComboBoxContent = <T extends object>({
	children,
	items,
	className,
	popover,
	indicator,
	indicatorIcon,
	indicatorPosition,
	...props
}: ComboBoxListProps<T>) => {
	return (
		<ItemIndicatorContext
			value={{ indicator, indicatorIcon, indicatorPosition }}
		>
			<PopoverContent
				placement={popover?.placement ?? "bottom"}
				className={composeRenderProps(popover?.className, (cls) =>
					cx(
						"menu-surface min-w-(--trigger-width) scroll-py-1 overflow-y-auto overscroll-contain",
						cls,
					),
				)}
				{...popover}
			>
				<ListBox
					layout="stack"
					orientation="vertical"
					className={composeRenderProps(className, (className) =>
						cx(
							"grid max-h-96 w-full grid-cols-[auto_1fr] flex-col gap-y-1 overflow-y-auto p-1 outline-hidden *:[[role='group']+[role=group]]:mt-4 *:[[role='group']+[role=separator]]:mt-1",
							className,
						),
					)}
					items={items}
					{...props}
				>
					{children}
				</ListBox>
			</PopoverContent>
		</ItemIndicatorContext>
	);
};

const ComboBoxInput = ({
	className,
	placeholder,
	wrapperClass = "",
	...rest
}: InputProps & { wrapperClass?: string }) => {
	const context = useSlottedContext(ComboBoxContext);
	// Pas de `throw` : au rendu serveur, React Aria construit d'abord la collection
	// sans le contexte du ComboBox ; le vrai rendu arrive juste apres.
	return (
		<span
			data-slot="control"
			className={cx("relative isolate block flex-1", wrapperClass)}
		>
			<Input
				className={cx("pe-10", className)}
				{...rest}
				placeholder={placeholder}
			/>
			<Button className="absolute inset-e-0 top-0 grid h-full w-11 cursor-default place-content-center sm:w-9">
				{!context?.inputValue && (
					<svg
						data-slot="chevron"
						xmlns="http://www.w3.org/2000/svg"
						aria-hidden="true"
						width={32}
						height={32}
						viewBox="0 0 256 256"
						className="fill-muted-foreground -me-1 size-5 sm:size-4"
					>
						<path d="M181.66,170.34a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-48-48a8,8,0,0,1,11.32-11.32L128,212.69l42.34-42.35A8,8,0,0,1,181.66,170.34Zm-96-84.68L128,43.31l42.34,42.35a8,8,0,0,0,11.32-11.32l-48-48a8,8,0,0,0-11.32,0l-48,48A8,8,0,0,0,85.66,85.66Z" />
					</svg>
				)}
			</Button>
		</span>
	);
};

const ComboBoxSection = DropdownSection;
const ComboBoxItem = DropdownItem;
const ComboBoxLabel = DropdownLabel;
const ComboBoxDescription = DropdownDescription;
const ComboBoxValue = <T extends object>(props: ComboBoxValueProps<T>) => (
	<ComboBoxValuePrimitive data-slot="control" {...props} />
);

export type { ComboBoxProps, ComboBoxListProps };
export {
	ComboBox,
	ComboBoxInput,
	ComboBoxContent,
	ComboBoxItem,
	ComboBoxLabel,
	ComboBoxDescription,
	ComboBoxSection,
	ComboBoxValue,
};
