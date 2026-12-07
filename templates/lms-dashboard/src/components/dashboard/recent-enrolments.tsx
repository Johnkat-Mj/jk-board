import { Avatar } from "#/components/jk/avatar";
import { enrolments, money } from "#/data/lms";
import { Panel, PanelLink } from "./panel";

export function RecentEnrolments() {
	return (
		<Panel
			title="Recent enrolments"
			action={<PanelLink href="#students">All students</PanelLink>}
			className="gap-3"
		>
			{enrolments.length === 0 ? (
				<p className="py-8 text-center text-sm text-muted-foreground">
					New students will show up here
				</p>
			) : (
				<ul className="-mx-3 -mb-3">
					{enrolments.map((row) => (
						<li key={row.student}>
							<a
								href="#students"
								className="flex items-center gap-3 rounded-ui px-3 py-2.5 text-sm transition-colors duration-150 hover:bg-(--overlay-light)"
							>
								<Avatar src={row.face} alt="" className="size-9 shrink-0" />
								<span className="min-w-0 flex-1">
									<span className="block truncate font-medium text-title-foreground">
										{row.student}
									</span>
									<span className="block truncate text-[0.8125rem] text-muted-foreground">
										{row.item}
									</span>
								</span>
								<span className="shrink-0 text-right tabular-nums">
									<span className="block font-medium text-title-foreground">
										{row.amount < 0 ? "−" : ""}
										{money.format(Math.abs(row.amount))}
									</span>
									<span className="block text-[0.8125rem] text-muted-foreground">
										{row.detail}
									</span>
								</span>
							</a>
						</li>
					))}
				</ul>
			)}
		</Panel>
	);
}
