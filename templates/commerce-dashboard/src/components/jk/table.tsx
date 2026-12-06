"use client";

import { createContext, use } from "react";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import type {
	CellProps,
	ColumnProps,
	ColumnResizerProps,
	TableHeaderProps as HeaderProps,
	RowProps,
	TableBodyProps,
	TableFooterProps,
	TableLoadMoreItemProps,
	TableProps as TablePrimitiveProps,
} from "react-aria-components/Table";
import {
	Button,
	Cell,
	Collection,
	Column,
	ColumnResizer as ColumnResizerPrimitive,
	ResizableTableContainer,
	Row,
	TableBody as TableBodyPrimitive,
	TableFooter as TableFooterPrimitive,
	TableHeader as TableHeaderPrimitive,
	TableLoadMoreItem as TableLoadMoreItemPrimitive,
	Table as TablePrimitive,
	useTableOptions,
} from "react-aria-components/Table";
import {
	type DropIndicatorProps,
	DropIndicator as RACDropIndicator,
} from "react-aria-components/useDragAndDrop";
import { cx } from "@/lib/utils";
import { Checkbox } from "./checkbox";
import { Loader } from "./loader";

interface TableContextValue {
	allowResize?: boolean;
	bleed?: boolean;
	grid?: boolean;
	striped?: boolean;
	hoverable?: boolean;
	noDivider?: boolean;
	checkboxColumnClass?: string;
}

const TableContext = createContext<TableContextValue>({});

const useTableContext = () => use(TableContext);

interface TableProps extends Omit<TablePrimitiveProps, "className"> {
	allowResize?: boolean;
	containerClassName?: string;
	className?: string;
	bleed?: boolean;
	grid?: boolean;
	striped?: boolean;
	hoverable?: boolean;
	ref?: React.Ref<HTMLTableElement>;
	noDivider?: boolean;
	checkboxColumnClass?: string;
}

const Root = ({
	noDivider,
	className,
	...props
}: TableProps & { noDivider?: boolean }) => {
	const { grid, striped, hoverable } = useTableContext();
	return (
		<TablePrimitive
			data-table-grid={grid || undefined}
			data-table-striped={striped || undefined}
			data-table-hoverable={hoverable || undefined}
			className={cx(
				"w-full [--gutter-x:--spacing(5)] [--gutter-y:--spacing(2.5)] text-sm transition-colors ease-(--ease-out) divide-(--table-border-color)",
				"in-fx-table-grid:divide-y",
				!noDivider && "divide-y",
				className,
			)}
			{...props}
		/>
	);
};

const Table = ({
	allowResize,
	containerClassName,
	className,
	bleed = false,
	grid = false,
	striped = false,
	hoverable = false,
	noDivider = false,
	checkboxColumnClass,
	ref,
	...props
}: TableProps) => {
	return (
		<TableContext.Provider
			value={{
				allowResize,
				bleed,
				grid,
				striped,
				hoverable,
				noDivider,
				checkboxColumnClass,
			}}
		>
			<div
				data-slot="table-container"
				className={cx(
					"relative overflow-x-auto w-full [--table-border-color:--alpha(var(--color-border-strong)/60%)]",
					grid && "border border-(--table-border-color)",
					containerClassName,
				)}
			>
				{allowResize ? (
					<ResizableTableContainer data-slot="table-resizable-container">
						<Root
							className={className}
							ref={ref}
							{...props}
							noDivider={noDivider}
						/>
					</ResizableTableContainer>
				) : (
					<Root
						className={className}
						{...props}
						ref={ref}
						noDivider={noDivider}
					/>
				)}
			</div>
		</TableContext.Provider>
	);
};

const ColumnResizer = ({ className, ...props }: ColumnResizerProps) => (
	<ColumnResizerPrimitive
		{...props}
		className={composeRenderProps(className, (className) =>
			cx(
				"absolute inset-e-0 top-0 bottom-0 grid w-px touch-none place-content-center px-1",
				"data-[resizable-direction=left]:cursor-e-resize",
				"data-[resizable-direction=right]:cursor-w-resize",
				"data-[resizable-direction=both]:cursor-ew-resize",
				"data-resizing:*:bg-primary",
				className,
			),
		)}
	>
		<div className="h-full w-px bg-border py-(--gutter-y)" />
	</ColumnResizerPrimitive>
);

const TableBody = <T extends object>({
	renderEmptyState,
	noDivider = false,
	className,
	...props
}: { noDivider?: boolean } & TableBodyProps<T>) => {
	return (
		<TableBodyPrimitive
			data-slot="table-body"
			className={composeRenderProps(className, (className) =>
				cx(
					"text-sm divide-(--table-border-color)",
					"in-fx-table-grid:divide-y",
					"in-fx-striped:*:even:bg-muted/70",
					!noDivider && "divide-y",
					className,
				),
			)}
			renderEmptyState={
				renderEmptyState ??
				(() => (
					<div className="flex min-h-56 items-center justify-center sm:min-h-96">
						<p>No records found.</p>
					</div>
				))
			}
			{...props}
		/>
	);
};

interface TableColumnProps extends ColumnProps {
	isResizable?: boolean;
	align?: "left" | "center" | "right";
}

const TableColumn = ({
	isResizable = false,
	align = "left",
	className,
	...props
}: TableColumnProps) => {
	return (
		<Column
			data-slot="table-column"
			{...props}
			className={composeRenderProps(className, (className, { allowsSorting }) =>
				cx(
					"px-(--gutter-x) py-(--gutter-y) font-medium capitalize text-sm text-foreground relative outline-hidden",
					"data-focus-visible:outline-2 data-focus-visible:-outline-offset-2 data-focus-visible:outline-ring",
					{
						"cursor-default": allowsSorting,
						"text-left": align === "left",
						"text-center": align === "center",
						"text-right": align === "right",
						"overflow-hidden truncate": isResizable,
					},
					className,
				),
			)}
		>
			{(values) => (
				<div className="inline-flex items-center gap-2 **:data-[slot=icon]:shrink-0">
					{typeof props.children === "function"
						? props.children(values)
						: props.children}
					{values.allowsSorting && (
						<span
							className={cx(
								"grid size-[1.15rem] flex-none shrink-0 place-content-center rounded bg-muted/70 text-foreground",
								"*:data-[slot=icon]:size-3.5 *:data-[slot=icon]:shrink-0 *:data-[slot=icon]:transition-transform *:data-[slot=icon]:duration-200 *:data-[slot=icon]:ease-(--ease-out) motion-reduce:*:data-[slot=icon]:transition-none",
								values.isHovered && "bg-secondary-fg/10",
							)}
						>
							<span
								aria-hidden
								data-slot="icon"
								className={cx(
									// Pas encore triee : une double fleche neutre, sans direction.
									values.sortDirection
										? "iconify ph--arrow-up"
										: "iconify ph--arrows-down-up text-muted-foreground",
									values.sortDirection === "ascending" && "rotate-180",
								)}
							/>
						</span>
					)}
					{isResizable && <ColumnResizer />}
				</div>
			)}
		</Column>
	);
};

interface TableHeaderProps<T extends object> extends HeaderProps<T> {
	ref?: React.Ref<HTMLTableSectionElement>;
	fillGray?: boolean;
}

const TableHeader = <T extends object>({
	children,
	ref,
	columns,
	fillGray = false,
	className,
	...props
}: TableHeaderProps<T>) => {
	const { checkboxColumnClass, bleed } = useTableContext();
	const { selectionBehavior, selectionMode, allowsDragging } =
		useTableOptions();
	return (
		<TableHeaderPrimitive
			data-slot="table-header"
			className={composeRenderProps(className, (className) =>
				cx(
					"[&_tr]:divide-(--table-border-color) in-fx-table-grid:[&_tr]:divide-x",
					{
						"bg-muted/50": fillGray,
					},
					className,
				),
			)}
			ref={ref}
			{...props}
		>
			{allowsDragging && (
				<Column
					data-slot="table-column"
					className={cx(
						"first:ps-(--gutter-x,--spacing(2))",
						!bleed && "sm:last:pe-1 sm:first:ps-1",
					)}
				/>
			)}
			{selectionBehavior === "toggle" && (
				<TableColumn
					data-slot="table-column"
					className={cx("pr-0", checkboxColumnClass)}
				>
					{selectionMode === "multiple" && <Checkbox slot="selection" />}
				</TableColumn>
			)}
			<Collection items={columns}>{children}</Collection>
		</TableHeaderPrimitive>
	);
};

interface TableRowProps<T extends object> extends RowProps<T> {
	ref?: React.Ref<HTMLTableRowElement>;
}

const TableRow = <T extends object>({
	children,
	className,
	columns,
	id,
	ref,
	...props
}: TableRowProps<T>) => {
	const { selectionBehavior, allowsDragging } = useTableOptions();
	const { checkboxColumnClass, bleed } = useTableContext();
	return (
		<Row
			ref={ref}
			data-slot="table-row"
			id={id}
			{...props}
			className={composeRenderProps(
				className,
				(className, { isSelected, selectionMode, isDragging, isDisabled }) =>
					cx(
						"divide-(--table-border-color) in-fx-table-grid:divide-x",
						"in-fx-hoverable:hover:bg-muted/80",
						"in-fx-striped:in-fx-hoverable:hover:bg-muted/80",
						(props.href || props.onAction || selectionMode === "multiple") &&
							"hover:bg-muted/60",
						isSelected &&
							"bg-(--table-selected-bg,var(--color-surface-background)) text-(--table-selected-fg,var(--color-subtitle-foreground))",
						isDragging && "cursor-grabbing opacity-50",
						isDisabled && "opacity-50",
						"outline-hidden data-focus-visible:outline-2 data-focus-visible:-outline-offset-2 data-focus-visible:outline-ring",
						"data-drop-target:bg-primary/10 data-drop-target:outline-2 data-drop-target:-outline-offset-2 data-drop-target:outline-primary",
						className,
					),
			)}
		>
			{allowsDragging && (
				<TableCell
					className={cx(
						"px-0",
						"first:ps-(--gutter-x,--spacing(2))",
						!bleed && "sm:last:pe-1 sm:first:ps-1",
					)}
				>
					<Button
						slot="drag"
						className="grid place-content-center rounded-xs px-[calc(var(--gutter-x)/2)] outline-hidden focus-visible:ring focus-visible:ring-ring"
					>
						<span
							aria-hidden
							data-slot="icon"
							className="iconify ph--dots-six-vertical size-4"
						/>
					</Button>
				</TableCell>
			)}
			{selectionBehavior === "toggle" && (
				<TableCell className={cx("pr-0", checkboxColumnClass)}>
					<Checkbox slot="selection" />
				</TableCell>
			)}
			<Collection items={columns}>{children}</Collection>
		</Row>
	);
};

interface TableCellProps extends CellProps {
	ref?: React.Ref<HTMLTableCellElement>;
	align?: "left" | "center" | "right";
}

const TableCell = ({
	className,
	ref,
	align = "left",
	style,
	children,
	...props
}: TableCellProps) => {
	const { allowResize } = useTableContext();
	return (
		<Cell
			ref={ref}
			data-slot="table-cell"
			{...props}
			// Colonne arborescente (`treeColumn` sur Table) : un retrait par niveau,
			// et la place du chevron gardee sur les lignes sans enfants.
			style={composeRenderProps(
				style,
				(style, { isTreeColumn, hasChildItems, level }) =>
					isTreeColumn
						? {
								paddingInlineStart: `calc(var(--gutter-x) + ${(level - 1) * 1.25}rem + ${hasChildItems ? 0 : 1.75}rem)`,
								...style,
							}
						: style,
			)}
			className={composeRenderProps(className, (className) =>
				cx(
					"px-(--gutter-x) py-(--gutter-y) outline-hidden",
					"data-focus-visible:outline-2 data-focus-visible:-outline-offset-2 data-focus-visible:outline-ring",
					align === "left" && "text-left",
					align === "center" && "text-center",
					align === "right" && "text-right",
					allowResize && "overflow-hidden truncate",
					className,
				),
			)}
		>
			{composeRenderProps(
				children,
				(children, { isTreeColumn, hasChildItems, isExpanded, isDisabled }) => (
					<>
						{isTreeColumn && hasChildItems && (
							<Button
								slot="chevron"
								isDisabled={isDisabled}
								className="me-1 inline-flex size-6 shrink-0 items-center justify-center rounded-(--radius-sm) align-middle text-muted-foreground outline-hidden data-hovered:bg-(--overlay-light) data-focus-visible:ring-2 data-focus-visible:ring-ring"
							>
								<span
									aria-hidden="true"
									className={cx(
										"iconify ph--caret-right-bold size-3.5 transition-transform duration-(--duration-fast) ease-(--ease-out) rtl:rotate-180",
										isExpanded && "rotate-90 rtl:rotate-90",
									)}
								/>
							</Button>
						)}
						{children}
					</>
				),
			)}
		</Cell>
	);
};

/** Pied de tableau : totaux, sous-totaux. Ses lignes sont des TableRow. */
const TableFooter = <T extends object>({
	className,
	...props
}: TableFooterProps<T> & { className?: string }) => (
	<TableFooterPrimitive
		data-slot="table-footer"
		{...props}
		className={cx(
			"border-t border-(--table-border-color) bg-muted/40 font-medium text-title-foreground",
			className,
		)}
	/>
);

/**
 * A placer en derniere ligne de TableRows : declenche `onLoadMore` quand il
 * devient visible (defilement infini) et montre un indicateur pendant le
 * chargement.
 */
const TableLoadMore = ({
	className,
	isLoading,
	...props
}: TableLoadMoreItemProps & { className?: string }) => (
	<TableLoadMoreItemPrimitive
		{...props}
		isLoading={isLoading}
		className={cx("h-12", className)}
	>
		<div className="flex items-center justify-center py-3">
			<Loader className="size-5" aria-label="Loading more rows" />
		</div>
	</TableLoadMoreItemPrimitive>
);

/** Le trait qui montre ou la ligne sera deposee (`renderDropIndicator`). */
const TableDropIndicator = ({ className, ...props }: DropIndicatorProps) => (
	<RACDropIndicator
		{...props}
		className={composeRenderProps(className, (className) =>
			cx(
				"outline-hidden data-drop-target:outline-2 data-drop-target:-outline-offset-1 data-drop-target:outline-primary",
				className,
			),
		)}
	/>
);

export type {
	TableProps,
	TableColumnProps,
	TableRowProps,
	TableCellProps,
	TableHeaderProps,
};
export {
	Table,
	TableDropIndicator,
	TableFooter,
	TableLoadMore,
	TableBody as TableRows,
	TableCell,
	TableColumn,
	TableHeader as TableColumns,
	TableRow,
};
