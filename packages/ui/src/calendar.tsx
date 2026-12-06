"use client";

import { composeRenderProps, useLocale } from "react-aria-components";
import {
	Calendar as AriaCalendar,
	CalendarCell as AriaCalendarCell,
	CalendarGrid as AriaCalendarGrid,
	CalendarGridHeader as AriaCalendarGridHeader,
	type CalendarProps as AriaCalendarProps,
	type CalendarCellProps,
	CalendarGridBody,
	type CalendarGridProps,
	CalendarHeaderCell,
	type DateValue,
	Heading,
	Text,
} from "react-aria-components/Calendar";
import { tv } from "tailwind-variants";
import { cx } from "@/lib/utils";
import { Button } from "./button";
import { MonthDropdown, YearDropdown } from "./calendar-month-year";

const cellStyles = tv({
	base: "w-[calc(100cqw/7)] aspect-square text-sm cursor-default rounded-ui flex items-center justify-center forced-color-adjust-none [-webkit-tap-highlight-color:transparent]",
	variants: {
		isSelected: {
			false: "text-foreground data-hovered:bg-muted data-pressed:bg-muted/60",
			true: "bg-primary data-invalid:bg-destructive text-white forced-colors:bg-[Highlight] forced-colors:data-invalid:bg-[Mark] forced-colors:text-[HighlightText]",
		},
		isDisabled: {
			true: "text-border-strong forced-colors:text-[GrayText]",
		},
	},
});

export interface CalendarProps<T extends DateValue>
	extends Omit<AriaCalendarProps<T>, "visibleDuration"> {
	errorMessage?: string;
	monthYearHeader?: boolean;
	yearBeforeCurrent?: number;
	yearAfterCurrent?: number;
}

export const CalendarCell = (props: CalendarCellProps) => {
	return <AriaCalendarCell {...props} className={cellStyles} />;
};

export const CalendarGrid = (props: CalendarGridProps) => {
	return <AriaCalendarGrid className="border-spacing-0" {...props} />;
};

export function Calendar<T extends DateValue>({
	errorMessage,
	monthYearHeader,
	yearBeforeCurrent,
	yearAfterCurrent,
	...props
}: CalendarProps<T>) {
	return (
		<AriaCalendar
			{...props}
			className={composeRenderProps(props.className, (cls) =>
				cx(
					"flex flex-col font-sans w-[calc(9*var(--spacing)*7)] max-w-full @container",
					cls,
				),
			)}
		>
			{monthYearHeader ? (
				<CalendarMonthYearHeader
					yearAfterCurrent={yearAfterCurrent}
					yearBeforeCurrent={yearBeforeCurrent}
				/>
			) : (
				<CalendarHeader />
			)}
			<CalendarGrid>
				<CalendarGridHeader />
				<CalendarGridBody>
					{(date) => <CalendarCell date={date} />}
				</CalendarGridBody>
			</CalendarGrid>
			{errorMessage && (
				<Text slot="errorMessage" className="text-sm text-destructive">
					{errorMessage}
				</Text>
			)}
		</AriaCalendar>
	);
}

export const CalendarMonthYearHeader = ({
	yearAfterCurrent,
	yearBeforeCurrent,
}: {
	yearBeforeCurrent?: number;
	yearAfterCurrent?: number;
}) => {
	const { direction } = useLocale();
	return (
		<header className="flex items-center justify-between gap-4 pb-4 w-full max-w-full flex-1">
			<div className="hidden sm:flex min-w-max gap-1 items-center">
				<Button variant="ghost" size="icon-xs" className={``} slot="previous">
					{direction === "rtl" ? (
						<span aria-hidden className={"iconify ph--caret-right text-sm"} />
					) : (
						<span aria-hidden className={"iconify ph--caret-left text-sm"} />
					)}
				</Button>
				<Button variant="ghost" size="icon-xs" className={``} slot="next">
					{direction === "rtl" ? (
						<span aria-hidden className={"iconify ph--caret-left text-sm"} />
					) : (
						<span aria-hidden className={"iconify ph--caret-right text-sm"} />
					)}
				</Button>
			</div>
			<div className="flex items-center *:flex-1 gap-1">
				<MonthDropdown />
				<YearDropdown
					afterCurrentYear={yearAfterCurrent}
					beforeCurrentYear={yearBeforeCurrent}
				/>
			</div>
		</header>
	);
};

export function CalendarHeader({
	controlled = false,
}: {
	controlled?: boolean;
}) {
	const { direction } = useLocale();

	if (controlled) {
		return <CalendarMonthYearHeader />;
	}

	return (
		<header className="flex items-center gap-1 pb-4 px-1 border-box flex-1">
			<Button variant="secondary" size="icon-sm" className={``} slot="previous">
				{direction === "rtl" ? (
					<span aria-hidden className={"iconify ph--caret-right text-sm"} />
				) : (
					<span aria-hidden className={"iconify ph--caret-left text-sm"} />
				)}
			</Button>
			<div className="flex-1">
				<Heading className="font-sans font-semibold [font-variation-settings:normal] text-base text-center mx-2 my-0 text-foreground truncate" />
			</div>
			<Button variant="secondary" size="icon-sm" className={``} slot="next">
				{direction === "rtl" ? (
					<span aria-hidden className={"iconify ph--caret-left text-sm"} />
				) : (
					<span aria-hidden className={"iconify ph--caret-right text-sm"} />
				)}
			</Button>
		</header>
	);
}

export function CalendarGridHeader() {
	return (
		<AriaCalendarGridHeader>
			{(day) => (
				<CalendarHeaderCell className="text-xs text-(--caption-fg) font-semibold">
					{day}
				</CalendarHeaderCell>
			)}
		</AriaCalendarGridHeader>
	);
}
