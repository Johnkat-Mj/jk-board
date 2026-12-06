"use client";

import type { CalendarDate, DateValue } from "@internationalized/date";
import { type ReactElement, useContext } from "react";
import { useDateFormatter } from "react-aria";
import {
	CalendarStateContext,
	RangeCalendarStateContext,
} from "react-aria-components";
import { Select, SelectContent, SelectItem, SelectTrigger } from "./select";

export const MonthDropdown = (): ReactElement => {
	const calendarState = useContext(CalendarStateContext);
	const rangeCalendarState = useContext(RangeCalendarStateContext);
	const state = calendarState ?? rangeCalendarState;
	if (!state) {
		throw new Error(
			"MonthDropdown must be used within a <Calendar> or <RangeCalendar>",
		);
	}
	const formatter = useDateFormatter({
		month: "long",
		timeZone: state.timeZone,
	});

	const months = [];
	const numMonths = state.focusedDate.calendar.getMonthsInYear(
		state.focusedDate,
	);
	for (let i = 1; i <= numMonths; i++) {
		const date = state.focusedDate.set({ month: i });
		months.push(formatter.format(date.toDate(state.timeZone)));
	}
	return (
		<Select
			aria-label="Month"
			style={{ flex: 1, width: "fit-content" }}
			onChange={(value) => {
				state.setFocusedDate(state.focusedDate.set({ month: Number(value) }));
			}}
			value={
				state.focusedDate.month.toString() ??
				(new Date().getMonth() + 1).toString()
			}
		>
			<SelectTrigger
				size="sm"
				className={`w-20 text-sm/5 **:data-[slot=select-value]:inline-block 
                **:data-[slot=select-value]:truncate sm:px-2.5 sm:py-1.5 sm:*:text-sm/5`}
			/>
			<SelectContent>
				{months.map((month, index) => (
					<SelectItem
						// biome-ignore lint/suspicious/noArrayIndexKey: liste de longueur fixe, jamais reordonnee — l'index EST l'identite stable
						key={index}
						id={(index + 1).toString()}
						textValue={month}
					>
						{month}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
};

export function YearDropdown({
	beforeCurrentYear = -20,
	afterCurrentYear = 20,
}: {
	beforeCurrentYear?: number;
	afterCurrentYear?: number;
}): ReactElement {
	const calendarState = useContext(CalendarStateContext);
	const rangeCalendarState = useContext(RangeCalendarStateContext);
	const state = calendarState ?? rangeCalendarState;
	if (!state) {
		throw new Error(
			"YearDropdown must be used within a <Calendar> or <RangeCalendar>",
		);
	}
	const formatter = useDateFormatter({
		year: "numeric",
		timeZone: state.timeZone,
	});

	const years: { value: DateValue; formatted: string }[] = [];
	for (let i = beforeCurrentYear; i <= afterCurrentYear; i++) {
		const date = state.focusedDate.add({ years: i });
		years.push({
			value: date,
			formatted: formatter.format(date.toDate(state.timeZone)),
		});
	}

	return (
		<Select
			aria-label="Year"
			style={{ flex: 1, width: "fit-content" }}
			onChange={(value) => {
				state.setFocusedDate(years[Number(value)]?.value as CalendarDate);
			}}
			value={20}
		>
			<SelectTrigger
				size="sm"
				className={`w-20 text-sm/5 **:data-[slot=select-value]:inline-block 
                **:data-[slot=select-value]:truncate sm:px-2.5 sm:py-1.5 sm:*:text-sm/5`}
			/>
			<SelectContent>
				{years.map((year, i) => (
					<SelectItem key={year.formatted} id={i} textValue={year.formatted}>
						{year.formatted}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}
