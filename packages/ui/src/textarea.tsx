"use client";

import { useId } from "react";
import {
	TextArea as RACTextArea,
	type TextAreaProps as RACTextAreaProps,
} from "react-aria-components/TextArea";
import { tv } from "tailwind-variants";
import { cx } from "@/lib/utils";
import { type InputVariant, Label } from "./input";

export const textareaVariants = tv({
	base: "ui-form-base ",
	variants: {
		size: {
			none: "",
			sm: "p-2 text-xs",
			md: "p-2.5 text-sm",
			lg: "p-3 text-sm",
		},
		variant: {
			default:
				"ui-form-input ui-form-outline text-foreground ui-form-ring-base ui-form-ring border border-(--field-border) hover:border-(--field-border-hover) bg-(--field-bg) rounded-(--field-radius)",
			outline:
				"ui-form-input ui-form-outline text-foreground ui-form-ring-base ui-form-ring border border-(--field-border) hover:border-(--field-border-hover) bg-transparent rounded-(--field-radius)",
			flush:
				"ui-form-input ui-form-outline text-foreground ui-form-ring-base ui-form-ring rounded-ui",
			unstyled: "",
		},
	},
	defaultVariants: {
		size: "md",
		variant: "default",
	},
});

export interface TextareaProps extends Omit<RACTextAreaProps, "size"> {
	ref?: React.RefObject<HTMLTextAreaElement | null>;
	size?: "none" | "sm" | "md" | "lg";
	variant?: InputVariant;
	label?: string;
	inlinedLabel?: boolean;
	labelClass?: string;
	className?: string;
	fieldGroupClass?: string;
}

export const Textarea = ({
	className,
	ref,
	size = "md",
	variant = "default",
	label,
	inlinedLabel = false,
	labelClass = "",
	id,
	fieldGroupClass = "",
	...props
}: TextareaProps) => {
	const generatedId = useId();
	const textareaId = id || generatedId;

	const textareaElement = (
		<RACTextArea
			ref={ref}
			id={textareaId}
			className={textareaVariants({
				size: variant === "unstyled" ? "none" : size,
				variant,
				className: `appearance-none ${className}`,
			})}
			{...props}
		/>
	);

	if (label) {
		const groupWrapper = inlinedLabel
			? "flex items-start gap-2"
			: "flex flex-col space-y-2";

		return (
			<div className={cx(groupWrapper, fieldGroupClass)}>
				<Label htmlFor={textareaId} text={label} className={labelClass} />
				{textareaElement}
			</div>
		);
	}

	return textareaElement;
};
