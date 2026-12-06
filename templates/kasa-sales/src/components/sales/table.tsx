import { Button as RACButton } from "react-aria-components";
import { type ReactNode, useMemo, useState } from "react";
import { Avatar } from "#/components/jk/avatar";
import { Badge } from "#/components/jk/badge";
import {
	NativeTable,
	NativeTableCell,
	NativeTableColumn,
	NativeTableColumns,
	NativeTableRow,
	NativeTableRows,
} from "#/components/jk/native-table";
import { type Deal, initials, money, type Stage } from "#/data/sales";
import { cx } from "#/lib/utils";

/*
 * Les tableaux des quatre vues partagent la meme peau : en-tete gris de 40px,
 * libelles en 12.5px attenues, lignes de 56px (44px en compact), chiffres en
 * chasse fixe et alignes a droite.
 */

export const Table = NativeTable;
export const Rows = NativeTableRows;

export function Head({ children }: { children: ReactNode }) {
	return (
		<NativeTableColumns className="normal-case [&>th]:h-10 [&>th]:bg-muted [&>th]:py-0 [&>th]:text-[0.78125rem] [&>th]:font-medium [&>th]:text-muted-foreground in-data-compact:[&>th]:bg-transparent">
			{children}
		</NativeTableColumns>
	);
}

export function Column({
	children,
	align = "left",
	sr = false,
}: {
	children: ReactNode;
	align?: "left" | "right";
	sr?: boolean;
}) {
	return (
		<NativeTableColumn
			scope="col"
			align={align}
			className="px-3.5 in-data-compact:px-3"
		>
			{sr ? <span className="sr-only">{children}</span> : children}
		</NativeTableColumn>
	);
}

/** En-tete triable : le bouton porte le tri, `aria-sort` le dit. */
export function SortColumn<K extends string>({
	id,
	sort,
	onSort,
	align = "left",
	children,
}: {
	id: K;
	sort: SortState<K>;
	onSort: (id: K) => void;
	align?: "left" | "right";
	children: ReactNode;
}) {
	const active = sort.key === id;
	return (
		<NativeTableColumn
			scope="col"
			align={align}
			aria-sort={active ? sort.direction : "none"}
			className="px-3.5"
		>
			<RACButton
				onPress={() => onSort(id)}
				className={cx(
					"inline-flex cursor-pointer items-center gap-1 rounded-sm outline-none hover:text-title-foreground focus-visible:ring-2 focus-visible:ring-ring",
					align === "right" && "flex-row-reverse",
				)}
			>
				{children}
				<span
					aria-hidden="true"
					className={cx(
						"iconify size-3 text-border-strong",
						!active && "tabler--selector",
						active && sort.direction === "ascending" && "tabler--arrow-up",
						active && sort.direction === "descending" && "tabler--arrow-down",
					)}
				/>
			</RACButton>
		</NativeTableColumn>
	);
}

export function Row({ children }: { children: ReactNode }) {
	return (
		<NativeTableRow className="transition-colors duration-150 ease-(--ease-out) hover:bg-muted/70">
			{children}
		</NativeTableRow>
	);
}

export function Cell({
	children,
	align = "left",
	className,
}: {
	children: ReactNode;
	align?: "left" | "right";
	className?: string;
}) {
	return (
		<NativeTableCell
			align={align}
			className={cx(
				"h-14 px-3.5 py-0 in-data-compact:h-12 in-data-compact:px-3",
				align === "right" && "tabular-nums",
				className,
			)}
		>
			{children}
		</NativeTableCell>
	);
}

/** La carte qui entoure un tableau pleine largeur ; defile en largeur. */
export function TableCard({ children }: { children: ReactNode }) {
	return (
		<div className="overflow-hidden rounded-card bg-card ring-1 ring-border-card">
			{children}
		</div>
	);
}

// -------------------------------------------------------------------- tri

export type SortState<K extends string> = {
	key: K;
	direction: "ascending" | "descending";
};

/** Trie des lignes sur une cle ; un second clic inverse le sens. */
export function useSort<T, K extends string>(
	rows: readonly T[],
	initial: SortState<K>,
	value: (row: T, key: K) => string | number,
) {
	const [sort, setSort] = useState(initial);
	const sorted = useMemo(() => {
		const factor = sort.direction === "ascending" ? 1 : -1;
		return [...rows].sort((a, b) => {
			const va = value(a, sort.key);
			const vb = value(b, sort.key);
			return (
				(typeof va === "number" && typeof vb === "number"
					? va - vb
					: String(va).localeCompare(String(vb))) * factor
			);
		});
	}, [rows, sort, value]);
	const onSort = (key: K) =>
		setSort((current) => ({
			key,
			direction:
				current.key === key && current.direction === "descending"
					? "ascending"
					: current.key === key
						? "descending"
						: "descending",
		}));
	return { sorted, sort, onSort };
}

// ------------------------------------------------------------------ cellules

/** Un commercial : initiales et nom, avec une ligne secondaire facultative. */
export function Rep({ name, sub }: { name: string; sub?: string }) {
	return (
		<span className="inline-flex items-center gap-2">
			<Avatar
				size="xs"
				text={initials(name)}
				aria-hidden="true"
				className="size-5.5 text-[0.59375rem] font-medium"
			/>
			{sub ? (
				<span>
					<span className="block font-medium text-title-foreground">
						{name}
					</span>
					<span className="block text-xs text-muted-foreground">{sub}</span>
				</span>
			) : (
				name
			)}
		</span>
	);
}

/** Une affaire : le compte, puis le produit et sa reference. */
export function DealName({ deal }: { deal: Deal }) {
	return (
		<span className="flex flex-col">
			<span className="font-medium text-title-foreground">{deal.account}</span>
			<span className="text-[0.78125rem] text-muted-foreground">
				{deal.product} · {deal.id}
			</span>
		</span>
	);
}

const stageVariant: Record<Stage, string> = {
	Negotiation: "bg-warning/18 text-warning-text",
	Proposal: "bg-chart-5/14 text-chart-5",
};

export function StageBadge({ stage }: { stage: Stage }) {
	return (
		<Badge
			variant="secondary"
			radius="full"
			className={cx("font-normal", stageVariant[stage])}
		>
			{stage}
		</Badge>
	);
}

/** Dernier contact : en ambre avec une alerte quand l'affaire est a relancer. */
export function FollowUp({
	deal,
	verbose = false,
}: {
	deal: Deal;
	verbose?: boolean;
}) {
	if (deal.stale) {
		return (
			<span className="inline-flex items-center gap-1.25 text-[0.8125rem] font-medium text-warning-text">
				<span
					aria-hidden="true"
					className="iconify tabler--alert-triangle size-3.5"
				/>
				{verbose
					? `No contact for ${deal.lastContact} d`
					: `${deal.lastContact} d without contact`}
			</span>
		);
	}
	return (
		<span className="text-muted-foreground">
			{verbose ? "Contacted " : ""}
			{deal.lastContact === 0 ? "today" : `${deal.lastContact} d ago`}
		</span>
	);
}

export const dealAmount = (deal: Deal) => money(deal.amount);
