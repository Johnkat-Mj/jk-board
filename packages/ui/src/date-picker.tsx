"use client";

import { composeRenderProps } from "react-aria-components";

import {
	DatePicker as AriaDatePicker,
	type DatePickerProps as AriaDatePickerProps,
	type DateValue,
	type ValidationResult,
} from "react-aria-components/DatePicker";
import { cx } from "@/lib/utils";
import { Calendar } from "./calendar";
import { FieldButton } from "./field-button";
import { Icon } from "./icon";
import {
	Description,
	FieldError,
	InputGroup as FieldGroup,
	Label,
} from "./input";
import { DateInput } from "./input-date";
import { PopoverContent } from "./popover";

export interface DatePickerProps<T extends DateValue>
	extends AriaDatePickerProps<T> {
	label?: string;
	description?: string;
	monthYearHeader?: boolean;
	errorMessage?: string | ((validation: ValidationResult) => string);
	beforeCurrentYear?: number;
	afterCurrentYear?: number;
	fieldGroup?: string;
}

export function DatePicker<T extends DateValue>({
	label,
	description,
	errorMessage,
	monthYearHeader = true,
	fieldGroup,
	afterCurrentYear,
	beforeCurrentYear,
	...props
}: DatePickerProps<T>) {
	return (
		<AriaDatePicker
			{...props}
			className={composeRenderProps(props.className, (cls) =>
				cx("group flex flex-col gap-2 font-sans", cls),
			)}
		>
			{label && <Label>{label}</Label>}
			<FieldGroup
				className={cx(
					"min-w-52 w-auto cursor-text data-disabled:cursor-default flex items-center",
				)}
			>
				<DateInput className="flex-1 min-w-37.5 px-3 text-sm" />
				<FieldButton className="size-7 d-flex-place-center py-px mr-0.5 outline-offset-0">
					<Icon name="ph--calendar" />
				</FieldButton>
			</FieldGroup>
			{description && <Description>{description}</Description>}
			<FieldError>{errorMessage}</FieldError>
			<PopoverContent className="p-2">
				<Calendar
					yearBeforeCurrent={beforeCurrentYear}
					yearAfterCurrent={afterCurrentYear}
					monthYearHeader={monthYearHeader}
				/>
			</PopoverContent>
		</AriaDatePicker>
	);
}
