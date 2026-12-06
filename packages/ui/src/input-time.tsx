"use client";

import {
	TimeField as AriaTimeField,
	type TimeFieldProps as AriaTimeFieldProps,
	composeRenderProps,
	type TimeValue,
	type ValidationResult,
} from "react-aria-components";
import { cx } from "@/lib/utils";
import {
	Description,
	FieldError,
	type InputSize,
	inputGroupVariants,
	Label,
} from "./input";
import { DateInput } from "./input-date";

export interface InputTimeProps<T extends TimeValue>
	extends AriaTimeFieldProps<T> {
	label?: string;
	description?: string;
	size?: InputSize;
	errorMessage?: string | ((validation: ValidationResult) => string);
}

export function InputTime<T extends TimeValue>({
	label,
	description,
	errorMessage,
	size,
	...props
}: InputTimeProps<T>) {
	return (
		<AriaTimeField
			{...props}
			className={composeRenderProps(props.className, (cls) =>
				cx("flex flex-col gap-1 font-sans", cls),
			)}
		>
			<Label>{label}</Label>
			<DateInput
				className={inputGroupVariants({
					size,
				})}
			/>
			{description && <Description>{description}</Description>}
			<FieldError>{errorMessage}</FieldError>
		</AriaTimeField>
	);
}
