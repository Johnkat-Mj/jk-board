"use client";

import { composeRenderProps } from "react-aria-components";

import {
	SearchField as AriaSearchField,
	type SearchFieldProps as AriaSearchFieldProps,
} from "react-aria-components/SearchField";
import { cx } from "@/lib/utils";
import { FieldButton } from "./field-button";
import {
	Input,
	InputGroup,
	InputLeading,
	type InputProps,
	InputTrailing,
} from "./input";
import { fieldStyles } from "./text-field";

export function SearchField({ className, ...props }: AriaSearchFieldProps) {
	return (
		<AriaSearchField
			data-slot="control"
			{...props}
			aria-label={props["aria-label"] ?? "Search"}
			className={composeRenderProps(className, (className) =>
				cx(fieldStyles({ className: "group/search-field" }), className),
			)}
		/>
	);
}

export function SearchInput({
	size,
	variant,
	groupClass = "",
	...props
}: InputProps & { groupClass?: string }) {
	return (
		<InputGroup variant={variant} size={size} className={groupClass}>
			<InputLeading className="in-disabled:opacity-50" absolute>
				<span
					aria-hidden
					className="size-4 iconify ph--magnifying-glass text-muted-foreground/80 forced-colors:text-[ButtonText] group-disabled:text-muted-foreground/50 forced-colors:group-disabled:text-[GrayText]"
				/>
			</InputLeading>
			<Input
				variant="unstyled"
				className="ps-9 pe-9 [&::-webkit-search-cancel-button]:hidden"
				{...props}
			/>
			<InputTrailing
				className="group-fx-empty/search-field:invisible [--right-space:5px]"
				clickable
				absolute
			>
				<FieldButton className="group-empty/search-field:invisible">
					<span aria-hidden className="size-4 iconify ph--x" />
				</FieldButton>
			</InputTrailing>
		</InputGroup>
	);
}
