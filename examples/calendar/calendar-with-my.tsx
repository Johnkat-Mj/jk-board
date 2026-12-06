"use client";

import { Calendar, CalendarGridBody } from "react-aria-components";
import {
	CalendarCell,
	CalendarGrid,
	CalendarGridHeader,
	CalendarMonthYearHeader,
} from "@/components/jk/calendar";

export const CalendarWithMy = () => {
	return (
		<Calendar
			className={
				"flex flex-col font-sans w-[calc(9*var(--spacing)*7)] max-w-full @container"
			}
		>
			<CalendarMonthYearHeader />

			<CalendarGrid>
				<CalendarGridHeader />
				<CalendarGridBody>
					{(date) => <CalendarCell date={date} />}
				</CalendarGridBody>
			</CalendarGrid>
		</Calendar>
	);
};
