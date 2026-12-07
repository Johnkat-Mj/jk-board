import { useState } from "react";
import { ToggleButton, ToggleButtonGroup } from "react-aria-components";
import { Avatar } from "#/components/jk/avatar";
import { Button } from "#/components/jk/button";
import { sessions, week } from "#/data/lms";
import { cx } from "#/lib/utils";
import { Panel } from "./panel";

const hasSession = (day: string) => sessions.some((s) => s.day === day);

export function ThisWeek() {
	const [selected, setSelected] = useState(week.today);
	const day = week.days.find((d) => d.id === selected) ?? week.days[0];
	const session = sessions.find((s) => s.day === selected);
	const others = sessions.filter((s) => s.day !== selected);

	return (
		<Panel
			title="This week"
			action={
				<span className="text-[0.8125rem] text-muted-foreground">
					{week.label}
				</span>
			}
		>
			<ToggleButtonGroup
				aria-label="Day"
				selectionMode="single"
				disallowEmptySelection
				selectedKeys={[selected]}
				onSelectionChange={([key]) => setSelected(String(key))}
				className="grid grid-cols-7"
			>
				{week.days.map((d) => (
					<ToggleButton
						key={d.id}
						id={d.id}
						aria-label={`${d.name} ${d.date}${hasSession(d.id) ? ", live session" : ""}`}
						className="group flex cursor-pointer flex-col items-center rounded-ui py-2 text-muted-foreground outline-none transition-colors duration-150 hover:bg-(--overlay-light) data-focus-visible:ring-3 data-focus-visible:ring-ring/40 data-selected:bg-primary data-selected:text-primary-foreground"
					>
						<span className="text-xs">{d.short}</span>
						<span className="text-[0.9375rem] font-medium text-title-foreground tabular-nums group-data-selected:text-primary-foreground">
							{d.date}
						</span>
						<span
							className={
								hasSession(d.id)
									? "mt-1 size-1 rounded-full bg-primary group-data-selected:bg-primary-foreground"
									: "mt-1 size-1"
							}
						/>
					</ToggleButton>
				))}
			</ToggleButtonGroup>

			<div
				aria-live="polite"
				className={cx(
					"flex flex-col justify-between gap-4 rounded-xl bg-muted/60 p-4",
					// The empty day lists one more session below: the card keeps its height.
					session ? "min-h-43" : "min-h-34.5",
				)}
			>
				{session ? (
					<>
						<div>
							<h3 className="text-sm font-medium text-title-foreground">
								{session.title}
							</h3>
							<p className="mt-0.5 text-[0.8125rem] text-muted-foreground">
								{selected === week.today ? "Today" : day.name}, {session.time}
							</p>
						</div>
						<div className="flex items-center gap-2.5 text-[0.8125rem]">
							<span className="flex -space-x-2">
								{session.faces.map((face) => (
									<Avatar
										key={face}
										src={face}
										size="xs"
										alt=""
										className="ring-2 ring-card"
									/>
								))}
							</span>
							<span className="tabular-nums">
								{session.registered} of {session.seats} registered
							</span>
						</div>
						<div className="grid grid-cols-2 gap-2">
							<Button variant="outline" size="sm">
								{selected === week.today ? "Start session" : "Edit session"}
							</Button>
							<Button variant="outline" size="sm">
								Copy link
							</Button>
						</div>
					</>
				) : (
					<>
						<div>
							<h3 className="text-sm font-medium text-title-foreground">
								Nothing on {day.name}
							</h3>
							<p className="mt-0.5 text-[0.8125rem] text-muted-foreground">
								Students can book once you add a session
							</p>
						</div>
						<Button variant="outline" size="sm">
							Schedule a session
						</Button>
					</>
				)}
			</div>

			<ul className="flex flex-col gap-3.5 text-sm">
				{others.map((s) => (
					<li key={s.title} className="flex justify-between gap-3">
						<span className="truncate font-medium text-title-foreground">
							{s.title}
						</span>
						<span className="shrink-0 text-[0.8125rem] text-muted-foreground tabular-nums">
							{week.days.find((d) => d.id === s.day)?.short}, {s.time}
						</span>
					</li>
				))}
			</ul>
		</Panel>
	);
}
