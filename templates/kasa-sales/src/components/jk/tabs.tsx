"use client";

import type {
	TabListProps as RACTabListProps,
	TabPanelProps as RACTabPanelProps,
	TabPanelsProps as RACTabPanelsProps,
	TabProps as RACTabProps,
	TabsProps as RACTabsProps,
} from "react-aria-components";

import {
	composeRenderProps,
	Tab as RACTab,
	TabList as RACTabList,
	TabPanel as RACTabPanel,
	TabPanels as RACTabPanels,
	Tabs as RACTabs,
	SelectionIndicator,
} from "react-aria-components";
import { cx } from "@/lib/utils";

interface TabsProps extends RACTabsProps {
	ref?: React.RefObject<HTMLDivElement>;
}
const Tabs = ({
	className,
	ref,
	orientation = "horizontal",
	...props
}: TabsProps) => {
	return (
		<RACTabs
			orientation={orientation}
			className={composeRenderProps(className, (className) =>
				cx(
					"group/tabs flex forced-color-adjust-none",
					orientation === "horizontal" ? "flex-col gap-4" : "flex-row gap-6",
					className,
				),
			)}
			ref={ref}
			{...props}
		/>
	);
};

interface TabListProps<T extends object> extends RACTabListProps<T> {
	ref?: React.RefObject<HTMLDivElement | null>;
	withBorder?: boolean;
}
const TabList = <T extends object>({
	className,
	ref,
	withBorder = true,
	...props
}: TabListProps<T>) => {
	return (
		<RACTabList
			ref={ref}
			data-slot="tab-list"
			{...props}
			className={composeRenderProps(className, (className, { orientation }) =>
				cx([
					"flex gap-1",
					!withBorder
						? ""
						: orientation === "horizontal"
							? "flex-row border-b border-(--overlay-medium)"
							: "flex-col border-l border-(--overlay-medium)",
					className,
				]),
			)}
		/>
	);
};

interface TabProps extends RACTabProps {
	ref?: React.RefObject<HTMLDivElement>;
	/** Classes ajoutées à l'indicateur de sélection. */
	indicatorClass?: string;
	/**
	 * Comment l'onglet sélectionné est signalé. `full` (défaut) : un fond.
	 * Les autres : une barre qui glisse d'un onglet à l'autre — sous l'onglet
	 * (`border`, à gauche si les onglets sont verticaux), au-dessus
	 * (`border-top`) ou à droite (`border-right`).
	 */
	indicatorStyle?: "full" | "border" | "border-top" | "border-right";
}

const indicatorPositions = {
	border:
		"inset-x-0 -bottom-px h-0.5 group-data-[orientation=vertical]/tabs:inset-x-auto group-data-[orientation=vertical]/tabs:inset-y-0 group-data-[orientation=vertical]/tabs:-left-px group-data-[orientation=vertical]/tabs:h-auto group-data-[orientation=vertical]/tabs:w-0.5",
	"border-top": "inset-x-0 top-0 h-0.5",
	"border-right": "inset-y-0 -right-px w-0.5",
} as const;
const Tab = ({
	children,
	className,
	ref,
	indicatorStyle = "full",
	indicatorClass = "",
	...props
}: TabProps) => {
	return (
		<RACTab
			{...props}
			data-slot="tab"
			ref={ref}
			className={composeRenderProps(className, (className) =>
				cx(
					"focus-ring-inset relative flex cursor-pointer items-center gap-1.5 px-3 py-1.5 transition-colors",
					"rounded-(--tab-radius,var(--radius-ui)) font-medium text-(length:--control-font-size) text-(--control-text)",
					"data-hovered:bg-(--tab-hover-bg) data-hovered:text-title-foreground",
					indicatorStyle === "full" && !indicatorClass
						? "fx-selected:bg-(--tab-selected-bg) fx-selected:text-title-foreground"
						: "isolate fx-selected:text-title-foreground",
					"data-disabled:cursor-not-allowed data-disabled:opacity-50",
					className,
				),
			)}
		>
			{indicatorStyle === "full" && !indicatorClass
				? children
				: composeRenderProps(children, (children) => (
						<>
							{children}
							<SelectionIndicator
								data-slot="tab-indicator"
								className={cx(
									"pointer-events-none absolute",
									indicatorStyle === "full"
										? "inset-0 -z-1 rounded-[inherit] bg-(--tab-selected-bg)"
										: [
												"bg-(--tab-indicator,var(--color-primary))",
												indicatorPositions[indicatorStyle],
											],
									"motion-safe:transition-[translate,width,height] motion-safe:duration-(--duration-fast) motion-safe:ease-(--ease-out)",
									indicatorClass,
								)}
							/>
						</>
					))}
		</RACTab>
	);
};

interface TabPanelProps extends RACTabPanelProps {
	ref?: React.RefObject<HTMLDivElement>;
}
const TabPanel = ({ className, ref, ...props }: TabPanelProps) => {
	return (
		<RACTabPanel
			{...props}
			ref={ref}
			data-slot="tab-panel"
			className={composeRenderProps(className, (className) =>
				cx(
					"fx-inert:hidden",
					"focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
					className,
				),
			)}
		/>
	);
};

/**
 * Optionnel : entoure les TabPanel pour animer le changement d'onglet. La
 * hauteur suit le panneau affiche et le contenu fond de l'un a l'autre.
 * Sans TabPanels, les onglets marchent comme avant, sans animation.
 */
const TabPanels = <T extends object>({
	className,
	...props
}: RACTabPanelsProps<T>) => {
	return (
		<RACTabPanels
			{...props}
			data-slot="tab-panels"
			className={cx(
				"relative h-(--tab-panel-height) overflow-clip motion-safe:transition-[height] motion-safe:duration-(--duration-fast) motion-safe:ease-(--ease-out)",
				"*:motion-safe:transition-opacity *:motion-safe:duration-(--duration-fast)",
				"*:data-entering:opacity-0 *:data-exiting:opacity-0",
				"*:data-exiting:absolute *:data-exiting:inset-x-0 *:data-exiting:top-0",
				className,
			)}
		/>
	);
};

export type { TabsProps, TabListProps, TabProps, TabPanelProps };
export { Tabs, TabList, Tab, TabPanel, TabPanels };
