import { Meter } from "#/components/jk/meter";
import { courses } from "#/data/lms";
import { cx } from "#/lib/utils";
import { CourseCover } from "./course-cover";
import { Panel, PanelLink } from "./panel";

export function CourseHealth() {
	return (
		<Panel
			title="Course health"
			action={<PanelLink href="#courses">All courses</PanelLink>}
		>
			<ul className="grid gap-x-5 gap-y-7 sm:grid-cols-2 xl:grid-cols-4">
				{courses.map((course) => (
					<li
						key={course.name}
						className="group relative flex flex-col gap-3.5"
					>
						<CourseCover name={course.cover} />
						<div>
							<h3 className="text-sm font-medium text-title-foreground">
								<a
									href="#courses"
									className="after:absolute after:inset-0 group-hover:underline underline-offset-4"
								>
									{course.name}
								</a>
							</h3>
							<p
								className={cx(
									"mt-0.5 flex items-center gap-1.5 text-[0.8125rem]",
									course.issue
										? "font-medium text-destructive-text"
										: "text-muted-foreground",
								)}
							>
								{course.issue && (
									<span
										aria-hidden="true"
										className="iconify hugeicons--alert-circle size-4 shrink-0"
									/>
								)}
								{course.note}
							</p>
						</div>
						<div className="flex items-center gap-3 text-[0.8125rem] whitespace-nowrap tabular-nums">
							<Meter
								aria-label={`${course.name}: learners who finish`}
								value={course.completion}
								variant={course.issue ? "destructive" : "primary"}
								size="sm"
								showValue={false}
							/>
							{course.completion}% finish
						</div>
					</li>
				))}
			</ul>
		</Panel>
	);
}
