"use client";

import { useState } from "react";
import { Collection, type Key } from "react-aria-components";
import { Meter } from "@/components/jk/meter";
import {
	Table,
	TableCell,
	TableColumn,
	TableColumns,
	TableRow,
	TableRows,
} from "@/components/jk/table";

type Line = {
	id: string;
	name: string;
	budget: number;
	spent: number;
	children?: Line[];
};

const budget: Line[] = [
	{
		id: "eng",
		name: "Engineering",
		budget: 480000,
		spent: 312000,
		children: [
			{ id: "web", name: "Web platform", budget: 220000, spent: 160000 },
			{
				id: "infra",
				name: "Infrastructure",
				budget: 180000,
				spent: 121000,
				children: [
					{ id: "cloud", name: "Cloud hosting", budget: 120000, spent: 96000 },
					{ id: "obs", name: "Observability", budget: 60000, spent: 25000 },
				],
			},
			{ id: "mobile", name: "Mobile", budget: 80000, spent: 31000 },
		],
	},
	{
		id: "mkt",
		name: "Marketing",
		budget: 210000,
		spent: 189000,
		children: [
			{ id: "ads", name: "Paid acquisition", budget: 150000, spent: 141000 },
			{ id: "events", name: "Events", budget: 60000, spent: 48000 },
		],
	},
	{ id: "ops", name: "Operations", budget: 90000, spent: 41000 },
];

const money = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	maximumFractionDigits: 0,
});

/**
 * Lignes depliables (`treeColumn`) : un budget par service, detaille par
 * equipe. Fleches droite/gauche pour deplier et replier au clavier. La
 * colonne « Used » compose un Meter dans la cellule.
 */
export const TableExpandable = () => {
	const [expanded, setExpanded] = useState<Set<Key>>(new Set(["eng"]));
	return (
		<Table
			aria-label="Budget by department"
			treeColumn="name"
			expandedKeys={expanded}
			onExpandedChange={setExpanded}
		>
			<TableColumns>
				<TableColumn id="name" isRowHeader>
					Department
				</TableColumn>
				<TableColumn id="budget" align="right">
					Budget
				</TableColumn>
				<TableColumn id="spent" align="right">
					Spent
				</TableColumn>
				<TableColumn id="used" className="w-48">
					Used
				</TableColumn>
			</TableColumns>
			<TableRows items={budget}>
				{function renderRow(line: Line) {
					return (
						<TableRow id={line.id}>
							<TableCell className="whitespace-nowrap font-medium text-title-foreground">
								{line.name}
							</TableCell>
							<TableCell align="right" className="tabular-nums">
								{money.format(line.budget)}
							</TableCell>
							<TableCell align="right" className="tabular-nums">
								{money.format(line.spent)}
							</TableCell>
							<TableCell>
								<Meter
									aria-label={`${line.name} budget used`}
									value={line.spent}
									maxValue={line.budget}
									showValue
									size="sm"
								/>
							</TableCell>
							{line.children && (
								<Collection items={line.children}>{renderRow}</Collection>
							)}
						</TableRow>
					);
				}}
			</TableRows>
		</Table>
	);
};
