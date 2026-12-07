import { useState } from "react";
import { ToggleButton, ToggleButtonGroup } from "react-aria-components";
import { Button } from "#/components/jk/button";
import { today } from "#/data/lms";
import { cx } from "#/lib/utils";

type Chapter = (typeof today.chapters)[number];

/** Minutes since midnight, as a clock time: 990 is "4:30 PM". */
function clock(minutes: number) {
	const hour = Math.floor(minutes / 60);
	const minute = String(minutes % 60).padStart(2, "0");
	return `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`;
}

function describe({ start, end }: Chapter) {
	const wait = start - today.now;
	if (wait > 0 && wait < 60) return `Starts in ${wait} min`;
	return `${clock(start)} – ${clock(end)}`;
}

/** Share of a chapter that is behind us, from 0 to 1. */
const played = ({ start, end }: Chapter) =>
	Math.min(1, Math.max(0, (today.now - start) / (end - start)));

/**
 * The teacher's day, laid out like a lesson in a video player: each block of
 * time is a chapter, and the playhead is the current time.
 */
export function DayPlayer() {
	const [selected, setSelected] = useState(today.next);
	const chapter =
		today.chapters.find((c) => c.id === selected) ?? today.chapters[0];

	return (
		<section
			aria-label="Your day"
			className="flex min-w-0 flex-1 items-center gap-3"
		>
			<Button
				size="icon"
				aria-label={`${chapter.action}: ${chapter.title}`}
				className="size-9 shrink-0 rounded-full bg-title-foreground text-background hover:bg-title-foreground/85"
			>
				<span
					aria-hidden="true"
					className={cx("iconify size-4", chapter.icon)}
				/>
			</Button>
			<div className="min-w-0 flex-1 lg:flex lg:items-center lg:gap-6">
				<p
					aria-live="polite"
					className="flex items-baseline gap-2 lg:block lg:w-42 lg:shrink-0"
				>
					<span className="block truncate text-sm/5 font-medium text-title-foreground">
						{chapter.title}
					</span>
					<span className="block shrink-0 text-[0.8125rem]/4 text-muted-foreground tabular-nums max-sm:sr-only">
						{describe(chapter)}
					</span>
				</p>
				<ToggleButtonGroup
					aria-label="Today’s schedule"
					selectionMode="single"
					disallowEmptySelection
					selectedKeys={[selected]}
					onSelectionChange={([key]) => setSelected(String(key))}
					className="flex min-w-0 flex-1 gap-0.75"
				>
					{today.chapters.map((c) => {
						const progress = played(c);
						return (
							<ToggleButton
								key={c.id}
								id={c.id}
								aria-label={`${c.title}, ${clock(c.start)} to ${clock(c.end)}`}
								style={{ flexGrow: c.end - c.start }}
								className="group flex min-w-0 basis-0 cursor-pointer flex-col justify-center gap-1.5 rounded-md outline-none max-lg:h-4 lg:h-11 data-focus-visible:ring-3 data-focus-visible:ring-ring/40"
							>
								<span className="truncate text-left text-xs text-muted-foreground transition-colors duration-150 group-hover:text-title-foreground group-data-selected:font-medium group-data-selected:text-title-foreground max-lg:hidden">
									{c.label}
								</span>
								<span className="relative block h-1 w-full rounded-full bg-border-strong transition-transform duration-150 group-hover:scale-y-150 group-data-selected:scale-y-150 motion-reduce:transition-none">
									<span
										className="absolute inset-y-0 left-0 rounded-full bg-chart-1"
										style={{ width: `${progress * 100}%` }}
									/>
									{progress > 0 && progress < 1 && (
										<span
											className="absolute top-1/2 size-3 -translate-1/2 rounded-full border-2 border-surface-background bg-chart-1 group-hover:scale-y-[0.667] group-data-selected:scale-y-[0.667]"
											style={{ left: `${progress * 100}%` }}
										/>
									)}
								</span>
							</ToggleButton>
						);
					})}
				</ToggleButtonGroup>
				<span className="shrink-0 text-[0.8125rem] text-muted-foreground tabular-nums max-xl:hidden">
					<span className="sr-only">Current time: </span>
					{clock(today.now)}
				</span>
			</div>
		</section>
	);
}
