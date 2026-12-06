"use client";

import {
	Table,
	TableCell,
	TableColumn,
	TableColumns,
	TableRow,
	TableRows,
} from "@/components/jk/table";

const logs = [
	{
		id: 1,
		time: "12:04:31",
		level: "INFO",
		service: "api-gateway",
		message: "GET /v1/orders 200 in 38 ms",
	},
	{
		id: 2,
		time: "12:04:33",
		level: "WARN",
		service: "billing",
		message:
			"Retrying Stripe webhook delivery (attempt 2 of 5) after a 502 response",
	},
	{
		id: 3,
		time: "12:04:35",
		level: "ERROR",
		service: "search",
		message:
			"Index shard 3 unavailable: connection refused by node es-2.internal",
	},
	{
		id: 4,
		time: "12:04:40",
		level: "INFO",
		service: "api-gateway",
		message: "POST /v1/sessions 201 in 112 ms",
	},
];

const levelColor = {
	INFO: "text-info-text",
	WARN: "text-warning-text",
	ERROR: "text-destructive-text",
} as const;

/**
 * Colonnes redimensionnables (`allowResize` + `isResizable`) : faire glisser
 * le bord d'un en-tete, ou au clavier, Entree sur l'en-tete puis fleches.
 * Le texte long est tronque, pas renvoye a la ligne.
 */
export const TableResizable = () => {
	return (
		<Table aria-label="Logs" allowResize grid>
			<TableColumns>
				<TableColumn id="time" isResizable defaultWidth={110} minWidth={90}>
					Time
				</TableColumn>
				<TableColumn id="level" isResizable defaultWidth={90} minWidth={70}>
					Level
				</TableColumn>
				<TableColumn id="service" isResizable defaultWidth={140}>
					Service
				</TableColumn>
				<TableColumn id="message" isRowHeader minWidth={200}>
					Message
				</TableColumn>
			</TableColumns>
			<TableRows items={logs}>
				{(l) => (
					<TableRow id={l.id}>
						<TableCell className="font-mono text-xs tabular-nums">
							{l.time}
						</TableCell>
						<TableCell
							className={`font-mono text-xs font-semibold ${levelColor[l.level as keyof typeof levelColor]}`}
						>
							{l.level}
						</TableCell>
						<TableCell className="font-mono text-xs">{l.service}</TableCell>
						<TableCell className="font-mono text-xs" textValue={l.message}>
							{l.message}
						</TableCell>
					</TableRow>
				)}
			</TableRows>
		</Table>
	);
};
