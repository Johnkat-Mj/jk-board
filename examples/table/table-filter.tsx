"use client";

import { useMemo, useState } from "react";
import { useFilter } from "react-aria-components";
import { Badge } from "@/components/jk/badge";
import { Button } from "@/components/jk/button";
import { SearchField, SearchInput } from "@/components/jk/search-field";
import {
	Table,
	TableCell,
	TableColumn,
	TableColumns,
	TableRow,
	TableRows,
} from "@/components/jk/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/jk/toggle-group";

const projects = [
	{ id: 1, name: "Atlas redesign", lead: "Maya Chen", status: "Active" },
	{ id: 2, name: "Billing v2", lead: "Léo Martin", status: "Paused" },
	{ id: 3, name: "Mobile onboarding", lead: "Amara Okafor", status: "Active" },
	{ id: 4, name: "Search relevance", lead: "Kenji Watanabe", status: "Done" },
	{ id: 5, name: "Design tokens", lead: "Sofia Álvarez", status: "Active" },
];

const variant = {
	Active: "success",
	Paused: "warning",
	Done: "secondary",
} as const;

/**
 * Recherche et filtre au-dessus du tableau, et un etat vide utile : il dit
 * pourquoi rien ne s'affiche et propose d'effacer les filtres.
 */
export const TableFilter = () => {
	const [query, setQuery] = useState("");
	const [status, setStatus] = useState<string>("all");
	const { contains } = useFilter({ sensitivity: "base" });

	const rows = useMemo(
		() =>
			projects.filter(
				(p) =>
					(status === "all" || p.status === status) &&
					(contains(p.name, query) || contains(p.lead, query)),
			),
		[query, status, contains],
	);

	return (
		<div className="flex w-full flex-col gap-3">
			<div className="flex flex-wrap items-center gap-2">
				<SearchField
					value={query}
					onChange={setQuery}
					aria-label="Search projects"
					className="max-w-xs"
				>
					<SearchInput placeholder="Search projects or leads" size="sm" />
				</SearchField>
				<ToggleGroup
					aria-label="Status"
					size="sm"
					selectedKeys={[status]}
					onSelectionChange={(keys) => setStatus(String([...keys][0] ?? "all"))}
					disallowEmptySelection
				>
					<ToggleGroupItem id="all">All</ToggleGroupItem>
					<ToggleGroupItem id="Active">Active</ToggleGroupItem>
					<ToggleGroupItem id="Paused">Paused</ToggleGroupItem>
					<ToggleGroupItem id="Done">Done</ToggleGroupItem>
				</ToggleGroup>
			</div>
			<Table aria-label="Projects">
				<TableColumns>
					<TableColumn id="name" isRowHeader>
						Project
					</TableColumn>
					<TableColumn id="lead">Lead</TableColumn>
					<TableColumn id="status">Status</TableColumn>
				</TableColumns>
				<TableRows
					items={rows}
					renderEmptyState={() => (
						<div className="flex flex-col items-center gap-3 py-12 text-center">
							<span
								aria-hidden="true"
								className="iconify ph--magnifying-glass size-8 text-muted-foreground"
							/>
							<div>
								<p className="font-medium text-title-foreground">
									No project matches
								</p>
								<p className="text-sm text-muted-foreground">
									{query ? `Nothing for “${query}”` : "No project"}
									{status !== "all" ? ` with status ${status}` : ""}.
								</p>
							</div>
							<Button
								size="sm"
								variant="outline"
								onPress={() => {
									setQuery("");
									setStatus("all");
								}}
							>
								Clear filters
							</Button>
						</div>
					)}
				>
					{(p) => (
						<TableRow id={p.id}>
							<TableCell className="font-medium text-title-foreground">
								{p.name}
							</TableCell>
							<TableCell>{p.lead}</TableCell>
							<TableCell>
								<Badge variant={variant[p.status as keyof typeof variant]}>
									{p.status}
								</Badge>
							</TableCell>
						</TableRow>
					)}
				</TableRows>
			</Table>
		</div>
	);
};
