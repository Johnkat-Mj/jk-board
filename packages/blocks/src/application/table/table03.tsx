import { useEffect, useMemo, useState } from "react";
import {
	Input as RACInput,
	SearchField,
} from "react-aria-components/SearchField";
import { Avatar } from "@/components/jk/avatar";
import { Button } from "@/components/jk/button";
import { Checkbox } from "@/components/jk/checkbox";
import { Icon } from "@/components/jk/icon";
import { cx } from "@/lib/utils";

type Person = {
	id: number;
	name: string;
	email: string;
	initials: string;
	company: string;
	source: string;
	status: "active" | "pending" | "inactive";
	owner: string;
	seen: string;
};

const people: Person[] = [
	{
		id: 1,
		name: "Anna Novak",
		email: "anna@atelier.test",
		initials: "AN",
		company: "Northwind Traders",
		source: "Referral",
		status: "active",
		owner: "Sam K.",
		seen: "4 min ago",
	},
	{
		id: 2,
		name: "Michael Brown",
		email: "michael@globex.test",
		initials: "MB",
		company: "Globex",
		source: "LinkedIn",
		status: "inactive",
		owner: "Lea B.",
		seen: "3 weeks ago",
	},
	{
		id: 3,
		name: "Amina Diallo",
		email: "amina@umbrella.test",
		initials: "AD",
		company: "Umbrella Group",
		source: "Website",
		status: "active",
		owner: "Sam K.",
		seen: "1 h ago",
	},
	{
		id: 4,
		name: "Carlos Mendez",
		email: "carlos@hooli.test",
		initials: "CM",
		company: "Hooli",
		source: "Event",
		status: "pending",
		owner: "Tom B.",
		seen: "Yesterday",
	},
	{
		id: 5,
		name: "Priya Raman",
		email: "priya@initech.test",
		initials: "PR",
		company: "Initech",
		source: "Website",
		status: "active",
		owner: "Lea B.",
		seen: "2 days ago",
	},
	{
		id: 6,
		name: "Jonas Weber",
		email: "jonas@acme.test",
		initials: "JW",
		company: "Acme Corporation",
		source: "Referral",
		status: "pending",
		owner: "Sam K.",
		seen: "5 days ago",
	},
	{
		id: 7,
		name: "Sofia Rossi",
		email: "sofia@soylent.test",
		initials: "SR",
		company: "Soylent Co.",
		source: "LinkedIn",
		status: "active",
		owner: "Tom B.",
		seen: "Today",
	},
	{
		id: 8,
		name: "Daniel Okafor",
		email: "daniel@stark.test",
		initials: "DO",
		company: "Stark Logistics",
		source: "Event",
		status: "inactive",
		owner: "Lea B.",
		seen: "2 months ago",
	},
	{
		id: 9,
		name: "Mei Tanaka",
		email: "mei@wayne.test",
		initials: "MT",
		company: "Wayne Industries",
		source: "Website",
		status: "active",
		owner: "Sam K.",
		seen: "3 h ago",
	},
];

const labels = { active: "Active", pending: "Pending", inactive: "Inactive" };
const dot = {
	active: "bg-primary",
	pending: "ring-[1.5px] ring-title-foreground ring-inset",
	inactive: "ring-1 ring-muted-foreground ring-inset",
};

const columns = [
	{ key: "name", label: "Contact" },
	{ key: "company", label: "Company" },
	{ key: "source", label: "Source" },
	{ key: "status", label: "Status" },
	{ key: "owner", label: "Owner" },
] as const;

type SortKey = (typeof columns)[number]["key"];
const size = 5;

export const Table03 = () => {
	const [query, setQuery] = useState("");
	const [sort, setSort] = useState<SortKey>("name");
	const [dir, setDir] = useState<1 | -1>(1);
	const [page, setPage] = useState(1);
	const [selected, setSelected] = useState<number[]>([]);

	// Une nouvelle recherche ramene toujours a la premiere page.
	// biome-ignore lint/correctness/useExhaustiveDependencies: `query` est le declencheur voulu
	useEffect(() => setPage(1), [query]);

	const list = useMemo(() => {
		const q = query.trim().toLowerCase();
		return people
			.filter(
				(row) =>
					q === "" ||
					(row.name + row.email + row.company).toLowerCase().includes(q),
			)
			.sort(
				(a, b) => (a[sort] > b[sort] ? 1 : a[sort] < b[sort] ? -1 : 0) * dir,
			);
	}, [query, sort, dir]);

	const pages = Math.max(1, Math.ceil(list.length / size));
	const view = list.slice((page - 1) * size, page * size);
	const allChecked =
		view.length > 0 && view.every((row) => selected.includes(row.id));

	const toggleAll = () =>
		setSelected(
			allChecked
				? selected.filter((id) => !view.some((row) => row.id === id))
				: [...new Set([...selected, ...view.map((row) => row.id)])],
		);
	const toggle = (id: number, on: boolean) =>
		setSelected(
			on ? [...selected, id] : selected.filter((item) => item !== id),
		);
	const order = (key: SortKey) => {
		setDir(sort === key ? (dir === 1 ? -1 : 1) : 1);
		setSort(key);
		setPage(1);
	};

	return (
		<section className="flex flex-col overflow-hidden rounded-card bg-background ring-1 ring-border">
			<div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3">
				<h2 className="text-sm font-medium text-title-foreground">Contacts</h2>
				<span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
					{list.length}
				</span>
				{selected.length > 0 ? (
					<div className="ms-auto flex items-center gap-2">
						<span className="text-xs text-muted-foreground">
							{selected.length} selected
						</span>
						<Button size="xs" variant="outline" className="gap-1.5">
							<Icon name="ph--user-switch" size="xs" />
							Assign
						</Button>
						<Button
							size="xs"
							variant="outline"
							className="gap-1.5"
							onPress={() => setSelected([])}
						>
							<Icon name="ph--x" size="xs" />
							Clear
						</Button>
					</div>
				) : (
					<div className="ms-auto flex items-center gap-2">
						<SearchField
							value={query}
							onChange={setQuery}
							aria-label="Search contacts"
							className="flex h-8 w-56 items-center gap-2 rounded-ui px-2.5 text-muted-foreground ring-1 ring-border-strong ring-inset focus-within:ring-title-foreground"
						>
							<Icon name="ph--magnifying-glass" size="xs" />
							<RACInput
								placeholder="Name, email or company…"
								className="min-w-0 flex-1 bg-transparent text-xs text-title-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
							/>
						</SearchField>
						<Button size="sm" className="gap-1.5">
							<Icon name="ph--user-plus" size="xs" />
							Add contact
						</Button>
					</div>
				)}
			</div>

			<div className="overflow-x-auto">
				<table className="w-full min-w-[760px] text-xs">
					<thead>
						<tr className="border-b border-border text-left font-mono text-[11px] tracking-[.06em] text-muted-foreground uppercase">
							<th className="w-10 py-2.5 ps-4">
								<Checkbox
									aria-label="Select all on this page"
									isSelected={allChecked}
									onChange={toggleAll}
								/>
							</th>
							{columns.map((column) => (
								<th
									key={column.key}
									className="px-3 py-2.5 font-medium"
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
							<th className="py-2.5 ps-3 pe-4 text-end font-medium">
								Last seen
							</th>
						</tr>
					</thead>
					<tbody>
						{view.map((row) => (
							<tr
								key={row.id}
								className={cx(
									"border-b border-border transition-colors last:border-b-0 hover:bg-muted/40",
									selected.includes(row.id) && "bg-muted/70",
								)}
							>
								<td className="py-2.5 ps-4">
									<Checkbox
										aria-label={`Select ${row.name}`}
										isSelected={selected.includes(row.id)}
										onChange={(on) => toggle(row.id, on)}
									/>
								</td>
								<td className="px-3 py-2.5">
									<span className="flex items-center gap-2.5">
										<Avatar
											className="bg-primary/10 text-primary"
											size="sm"
											text={row.initials}
										/>
										<span className="flex min-w-0 flex-col">
											<span className="truncate font-medium text-title-foreground">
												{row.name}
											</span>
											<span className="truncate text-muted-foreground">
												{row.email}
											</span>
										</span>
									</span>
								</td>
								<td className="px-3 py-2.5 text-foreground">{row.company}</td>
								<td className="px-3 py-2.5 text-muted-foreground">
									{row.source}
								</td>
								<td className="px-3 py-2.5">
									<span
										className={cx(
											"inline-flex items-center gap-1.5 whitespace-nowrap",
											row.status === "inactive"
												? "text-muted-foreground"
												: "text-foreground",
										)}
									>
										<span
											aria-hidden="true"
											className={cx("size-1.5 rounded-full", dot[row.status])}
										/>
										{labels[row.status]}
									</span>
								</td>
								<td className="px-3 py-2.5 text-foreground">{row.owner}</td>
								<td className="py-2.5 ps-3 pe-4 text-end font-mono text-muted-foreground">
									{row.seen}
								</td>
							</tr>
						))}
						{view.length === 0 && (
							<tr>
								<td
									colSpan={7}
									className="h-24 text-center text-muted-foreground"
								>
									No contact matches.
								</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>

			<div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
				<span>
					{list.length
						? `${(page - 1) * size + 1}–${Math.min(page * size, list.length)} of ${list.length}`
						: "0 results"}
				</span>
				<div className="flex items-center gap-1.5">
					<Button
						size="icon-xs"
						variant="outline"
						aria-label="Previous page"
						isDisabled={page === 1}
						onPress={() => setPage(page - 1)}
					>
						<Icon name="ph--caret-left" size="xs" />
					</Button>
					<span className="px-1 font-mono tabular-nums">
						{page} / {pages}
					</span>
					<Button
						size="icon-xs"
						variant="outline"
						aria-label="Next page"
						isDisabled={page === pages}
						onPress={() => setPage(page + 1)}
					>
						<Icon name="ph--caret-right" size="xs" />
					</Button>
				</div>
			</div>
		</section>
	);
};
