"use client";

import { composeRenderProps } from "react-aria-components";

import {
	TextField as TextFieldPrimitive,
	type TextFieldProps,
} from "react-aria-components/TextField";
import { tv } from "tailwind-variants";
import { cx } from "@/lib/utils";

export const fieldStyles = tv({
	base: [
		"w-full",
		"[&>[data-slot=control]+[data-slot=control]]:mt-2",
		"[&>[data-slot=label]+[data-slot=control]]:mt-2",
		"[&>[data-slot=label]+[data-slot=control]]:mt-2",
		"[&>[data-slot=label]+[slot='description']]:mt-1",
		"[&>[slot=description]+[data-slot=control]]:mt-2",
		"[&>[data-slot=control]+[slot=description]]:mt-2",
		"[&>[data-slot=control]+[slot=errorMessage]]:mt-2",
		"*:data-[slot=label]:font-medium",
		"in-disabled:opacity-50 data-disabled:opacity-50",
	],
});

export function TextField({ className, ...props }: TextFieldProps) {
	return (
		<TextFieldPrimitive
			data-slot="control"
			className={composeRenderProps(className, (className) =>
				cx(fieldStyles(), className),
			)}
			{...props}
		/>
	);
}
