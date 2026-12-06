import { useMemo, useState } from "react";
import {
	Input as RACInput,
	SearchField,
} from "react-aria-components/SearchField";
import { Avatar } from "@/components/jk/avatar";
import { Button } from "@/components/jk/button";
import { Icon } from "@/components/jk/icon";
import { cx } from "@/lib/utils";

type Task = {
	id: number;
	title: string;
	project: string;
	owner: string;
	due: string;
	priority: "high" | "medium" | "low";
	status: "todo" | "progress" | "review" | "done";
	progress: number;
};

const tasks: Task[] = [
	{
		id: 1,
		title: "Redesign the login page",
		project: "Web app",
		owner: "AN",
		due: "Nov 04",
		priority: "high",
		status: "progress",
		progress: 60,
	},
	{
		id: 2,
		title: "Migrate billing webhooks",
		project: "Platform",
		owner: "SK",
		due: "Nov 06",
		priority: "high",
		status: "review",
		progress: 90,
	},
	{
		id: 3,
		title: "Write the onboarding emails",
		project: "Growth",
		owner: "LB",
		due: "Nov 08",
		priority: "medium",
		status: "progress",
		progress: 35,
	},
	{
		id: 4,
		title: "Audit dashboard accessibility",
		project: "Web app",
		owner: "TB",
		due: "Nov 11",
		priority: "medium",
		status: "todo",
		progress: 0,
	},
	{
		id: 5,
		title: "Set up error tracking",
		project: "Platform",
		owner: "SK",
		due: "Oct 28",
		priority: "low",
		status: "done",
		progress: 100,
	},
	{
		id: 6,
		title: "Update the pricing page copy",
		project: "Growth",
		owner: "AN",
		due: "Nov 14",
		priority: "low",
		status: "todo",
		progress: 0,
	},
	{
		id: 7,
		title: "Ship the CSV export",
		project: "Web app",
		owner: "LB",
		due: "Oct 30",
		priority: "medium",
		status: "done",
		progress: 100,
	},
];

const labels = {
	todo: "To do",
	progress: "In progress",
	review: "In review",
	done: "Done",
};
const weight = { high: 3, medium: 2, low: 1 };

const filters = [
	{ key: "all", label: "All" },
	{ key: "todo", label: "To do" },
	{ key: "progress", label: "In progress" },
	{ key: "review", label: "Review" },
	{ key: "done", label: "Done" },
] as const;

const columns = [
	{ key: "title", label: "Task" },
	{ key: "due", label: "Due" },
	{ key: "priority", label: "Priority" },
	{ key: "progress", label: "Progress" },
] as const;

type SortKey = (typeof columns)[number]["key"];

const statusDot = {
	progress: "bg-primary",
	review: "bg-title-foreground",
	todo: "ring-1 ring-muted-foreground ring-inset",
	done: "ring-[1.5px] ring-title-foreground ring-inset",
};

const sortValue = (task: Task, key: SortKey) =>
	key === "priority" ? weight[task.priority] : task[key];

export const Table01 = () => {
	const [query, setQuery] = useState("");
	const [status, setStatus] = useState<"all" | Task["status"]>("all");
	const [sort, setSort] = useState<SortKey>("due");
	const [dir, setDir] = useState<1 | -1>(1);

	const list = useMemo(() => {
		const q = query.trim().toLowerCase();
		return tasks
			.filter(
				(task) =>
					(status === "all" || task.status === status) &&
					(q === "" || (task.title + task.project).toLowerCase().includes(q)),
			)
			.sort((a, b) => {
				const left = sortValue(a, sort);
				const right = sortValue(b, sort);
				return (left > right ? 1 : left < right ? -1 : 0) * dir;
			});
	}, [query, status, sort, dir]);

	const count = (key: "all" | Task["status"]) =>
		key === "all"
			? tasks.length
			: tasks.filter((task) => task.status === key).length;

	const order = (key: SortKey) => {
		setDir(sort === key ? (dir === 1 ? -1 : 1) : 1);
		setSort(key);
	};

	return (
		<section className="flex flex-col overflow-hidden rounded-card bg-background ring-1 ring-border">
			<div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3">
				<h2 className="text-sm font-medium text-title-foreground">Tasks</h2>
				<div
					role="tablist"
					aria-label="Status"
					className="flex gap-0.5 rounded-ui bg-muted p-0.5"
				>
					{filters.map((filter) => (
						<button
							key={filter.key}
							type="button"
							role="tab"
							onClick={() => setStatus(filter.key)}
							aria-selected={status === filter.key}
							className="flex cursor-pointer items-center gap-1.5 rounded-[calc(var(--radius-ui)-2px)] px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-title-foreground aria-selected:bg-background aria-selected:text-title-foreground aria-selected:shadow-xs"
						>
							{filter.label}
							<span className="font-mono text-[10.5px] text-muted-foreground">
								{count(filter.key)}
							</span>
						</button>
					))}
				</div>
				<div className="ms-auto flex items-center gap-2">
					<SearchField
						value={query}
						onChange={setQuery}
						aria-label="Search tasks"
						className="flex h-8 w-52 items-center gap-2 rounded-ui px-2.5 text-muted-foreground ring-1 ring-border-strong ring-inset focus-within:ring-title-foreground"
					>
						<Icon name="ph--magnifying-glass" size="xs" />
						<RACInput
							placeholder="Search tasks…"
							className="min-w-0 flex-1 bg-transparent text-xs text-title-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
						/>
					</SearchField>
					<Button size="sm" className="gap-1.5">
						<Icon name="ph--plus" size="xs" />
						New task
					</Button>
				</div>
			</div>

			<div className="overflow-x-auto">
				<table className="w-full min-w-[720px] text-xs">
					<thead>
						<tr className="border-b border-border text-left font-mono text-[11px] tracking-[.06em] text-muted-foreground uppercase">
							{columns.map((column) => (
								<th
									key={column.key}
									className="px-4 py-2.5 font-medium"
									aria-sort={
										sort === column.key
											? dir === 1
												? "ascending"
												: "descending"
											: "none"
									}
								>
									<button
										type="button"
										onClick={() => order(column.key)}
										className="flex cursor-pointer items-center gap-1 uppercase hover:text-title-foreground"
									>
										{column.label}
										<span
											aria-hidden="true"
											className={cx(
												"iconify size-3",
												sort === column.key
													? cx(
															"text-title-foreground",
															dir === 1 ? "ph--arrow-up" : "ph--arrow-down",
														)
													: "ph--caret-up-down",
											)}
										/>
									</button>
								</th>
							))}
							<th className="px-4 py-2.5 font-medium">Status</th>
							<th className="px-4 py-2.5 font-medium">Owner</th>
						</tr>
					</thead>
					<tbody>
						{list.map((task) => (
							<tr
								key={task.id}
								className="border-b border-border transition-colors last:border-b-0 hover:bg-muted/40"
							>
								<td className="px-4 py-2.5">
									<span className="flex flex-col">
										<span className="font-medium text-title-foreground">
											{task.title}
										</span>
										<span className="text-muted-foreground">
											{task.project}
										</span>
									</span>
								</td>
								<td className="px-4 py-2.5 font-mono text-muted-foreground">
									{task.due}
								</td>
								<td className="px-4 py-2.5">
									<span className="inline-flex items-center gap-1.5 whitespace-nowrap capitalize text-foreground">
										<span aria-hidden="true" className="flex items-end gap-px">
											{[1, 2, 3].map((step) => (
												<span
													key={step}
													className={cx(
														"w-0.5 rounded-full",
														step === 1
															? "h-1.5"
															: step === 2
																? "h-2.5"
																: "h-3.5",
														step <= weight[task.priority]
															? "bg-title-foreground"
															: "bg-border-strong",
													)}
												/>
											))}
										</span>
										{task.priority}
									</span>
								</td>
								<td className="px-4 py-2.5">
									<span className="flex items-center gap-2">
										<span className="h-1.5 w-24 overflow-hidden rounded-full bg-muted">
											<span
												className="block h-full rounded-full bg-primary"
												style={{ width: `${task.progress}%` }}
											/>
										</span>
										<span className="font-mono text-muted-foreground tabular-nums">
											{task.progress}%
										</span>
									</span>
								</td>
								<td className="px-4 py-2.5">
									<span
										className={cx(
											"inline-flex items-center gap-1.5 whitespace-nowrap",
											task.status === "done"
												? "text-muted-foreground"
												: "text-foreground",
										)}
									>
										<span
											aria-hidden="true"
											className={cx(
												"size-1.5 rounded-full",
												statusDot[task.status],
											)}
										/>
										{labels[task.status]}
									</span>
								</td>
								<td className="px-4 py-2.5">
									<Avatar size="xs" text={task.owner} />
								</td>
							</tr>
						))}
						{list.length === 0 && (
							<tr>
								<td
									colSpan={6}
									className="h-24 text-center text-muted-foreground"
								>
									No task matches.
								</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>

			<div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
				<span>
					{list.length} of {tasks.length} tasks
				</span>
				<span className="font-mono">Click a header to sort</span>
			</div>
		</section>
	);
};
