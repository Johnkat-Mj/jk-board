"use client";

import { createContext, use, useEffect, useState } from "react";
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

/**
 * L'apparence des onglets, choisie sur `TabList` :
 * - `underline` (defaut) : un trait sous la liste, une barre glisse sous
 *   l'onglet actif (a gauche en vertical) ;
 * - `pills` : pas de trait, l'onglet actif prend un fond qui glisse ;
 * - `segmented` : un rail gris ou l'actif est un fond sureleve, comme un
 *   segmented control ;
 * - `plain` : l'ancien style, sans indicateur anime, a habiller soi-meme.
 */
type TabsVariant = "underline" | "pills" | "segmented" | "plain";
type TabsSize = "sm" | "md";

const TabListContext = createContext<{ variant: TabsVariant; size: TabsSize }>({
	variant: "underline",
	size: "md",
});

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

const listStyles = {
	underline: {
		horizontal: "gap-5 border-b border-(--overlay-medium)",
		vertical: "gap-0.5 border-s border-(--overlay-medium)",
	},
	pills: { horizontal: "gap-1", vertical: "gap-0.5" },
	segmented: {
		horizontal:
			"w-fit gap-(--tab-gutter) rounded-[calc(var(--radius-ui)+var(--tab-gutter))] bg-muted p-(--tab-gutter) [--tab-gutter:3px]",
		vertical:
			"gap-(--tab-gutter) rounded-[calc(var(--radius-ui)+var(--tab-gutter))] bg-muted p-(--tab-gutter) [--tab-gutter:3px]",
	},
	plain: {
		horizontal: "gap-1 border-b border-(--overlay-medium)",
		vertical: "gap-1 border-l border-(--overlay-medium)",
	},
} as const;

interface TabListProps<T extends object> extends RACTabListProps<T> {
	ref?: React.RefObject<HTMLDivElement | null>;
	/** L'apparence des onglets. `underline` par defaut. */
	variant?: TabsVariant;
	size?: TabsSize;
	/** `false` retire le trait de la liste (`underline` et `plain`). */
	withBorder?: boolean;
}
const TabList = <T extends object>({
	className,
	ref,
	variant = "underline",
	size = "md",
	withBorder = true,
	...props
}: TabListProps<T>) => {
	return (
		<TabListContext value={{ variant, size }}>
			<RACTabList
				ref={ref}
				data-slot="tab-list"
				data-variant={variant}
				{...props}
				className={composeRenderProps(className, (className, { orientation }) =>
					cx(
						"flex",
						orientation === "horizontal" ? "flex-row" : "flex-col",
						listStyles[variant][orientation],
						!withBorder && "border-0",
						className,
					),
				)}
			/>
		</TabListContext>
	);
};

interface TabProps extends RACTabProps {
	ref?: React.RefObject<HTMLDivElement>;
	/** Classes ajoutées à l'indicateur de sélection. */
	indicatorClass?: string;
	/**
	 * Ancienne API, gardee pour la compatibilite : force l'indicateur de cet
	 * onglet. Preferer `variant` sur `TabList`.
	 */
	indicatorStyle?: "full" | "border" | "border-top" | "border-right";
}

const legacyIndicator = {
	border:
		"inset-x-0 -bottom-px h-0.5 group-data-[orientation=vertical]/tabs:inset-x-auto group-data-[orientation=vertical]/tabs:inset-y-0 group-data-[orientation=vertical]/tabs:-left-px group-data-[orientation=vertical]/tabs:h-auto group-data-[orientation=vertical]/tabs:w-0.5",
	"border-top": "inset-x-0 top-0 h-0.5",
	"border-right": "inset-y-0 -right-px w-0.5",
} as const;

const tabStyles: Record<Exclude<TabsVariant, "plain">, string> = {
	underline: cx(
		"px-0.5 hover:text-title-foreground",
		"group-data-[orientation=vertical]/tabs:justify-start group-data-[orientation=vertical]/tabs:px-3",
	),
	pills: cx(
		"rounded-(--radius-ui) px-3 data-hovered:bg-(--tab-hover-bg) data-hovered:text-title-foreground data-selected:data-hovered:bg-transparent",
		"group-data-[orientation=vertical]/tabs:justify-start",
	),
	segmented: cx(
		"flex-1 rounded-(--radius-ui) px-3 hover:text-title-foreground",
		"group-data-[orientation=vertical]/tabs:justify-start",
	),
};

const indicatorStyles: Record<Exclude<TabsVariant, "plain">, string> = {
	underline: cx(
		"-bottom-px inset-x-0 h-0.5 rounded-full bg-(--tab-indicator,var(--color-title-foreground))",
		"group-data-[orientation=vertical]/tabs:inset-x-auto group-data-[orientation=vertical]/tabs:inset-y-1 group-data-[orientation=vertical]/tabs:-start-px group-data-[orientation=vertical]/tabs:h-auto group-data-[orientation=vertical]/tabs:w-0.5",
	),
	pills: "inset-0 -z-1 rounded-[inherit] bg-(--tab-selected-bg)",
	segmented:
		"inset-0 -z-1 rounded-[inherit] bg-background shadow-xs ring-1 ring-foreground/5 dark:bg-(--overlay-medium)",
};

const sizes = {
	sm: "h-7 gap-1.5 text-xs [&_.iconify]:size-3.5",
	md: "h-9 gap-2 text-sm [&_.iconify]:size-4",
} as const;

/**
 * Vrai apres le premier rendu. React Aria remonte les onglets juste apres le
 * montage (collection) : un indicateur deja la reprendrait l'ancienne position
 * et glisserait depuis un mauvais endroit. On ne l'affiche qu'ensuite.
 */
const useMounted = () => {
	const [mounted, setMounted] = useState(false);
	useEffect(() => setMounted(true), []);
	return mounted;
};

const Tab = ({
	children,
	className,
	ref,
	indicatorStyle,
	indicatorClass = "",
	...props
}: TabProps) => {
	const { variant, size } = use(TabListContext);
	const mounted = useMounted();
	const segmentedSize =
		variant === "segmented" ? (size === "sm" ? "h-6" : "h-8") : "";

	// Ancien chemin : `plain`, ou un `indicatorStyle` explicite.
	if (variant === "plain" || indicatorStyle) {
		const style = indicatorStyle ?? "full";
		const bare = style === "full" && !indicatorClass;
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
						bare
							? "fx-selected:bg-(--tab-selected-bg) fx-selected:text-title-foreground"
							: "isolate fx-selected:text-title-foreground",
						"data-disabled:cursor-not-allowed data-disabled:opacity-50",
						className,
					),
				)}
			>
				{bare
					? children
					: composeRenderProps(children, (children) => (
							<>
								{children}
								<SelectionIndicator
									data-slot="tab-indicator"
									className={cx(
										"pointer-events-none absolute",
										style === "full"
											? "inset-0 -z-1 rounded-[inherit] bg-(--tab-selected-bg)"
											: [
													"bg-(--tab-indicator,var(--color-primary))",
													legacyIndicator[style],
												],
										"motion-safe:transition-[translate,width,height] motion-safe:duration-(--duration-fast) motion-safe:ease-(--ease-out)",
										indicatorClass,
									)}
								/>
							</>
						))}
			</RACTab>
		);
	}

	return (
		<RACTab
			{...props}
			data-slot="tab"
			ref={ref}
			className={composeRenderProps(className, (className) =>
				cx(
					"relative isolate flex cursor-pointer select-none items-center justify-center whitespace-nowrap font-medium text-muted-foreground outline-hidden",
					"transition-colors duration-(--duration-fast) ease-(--ease-out)",
					"data-focus-visible:rounded-(--radius-ui) data-focus-visible:ring-2 data-focus-visible:ring-ring/50",
					"data-selected:text-title-foreground",
					"data-disabled:cursor-not-allowed data-disabled:opacity-50",
					sizes[size],
					tabStyles[variant],
					segmentedSize,
					className,
				),
			)}
		>
			{composeRenderProps(children, (children, { isSelected }) => (
				<>
					{children}
					{!mounted ? (
						// Avant le montage : un fond fixe, sans animation.
						isSelected ? (
							<span
								aria-hidden="true"
								data-slot="tab-indicator"
								className={cx(
									"pointer-events-none absolute",
									indicatorStyles[variant],
									indicatorClass,
								)}
							/>
						) : null
					) : (
						<SelectionIndicator
							data-slot="tab-indicator"
							className={cx(
								"pointer-events-none absolute",
								indicatorStyles[variant],
								"motion-safe:transition-[translate,width,height] motion-safe:duration-(--duration-fast) motion-safe:ease-(--ease-out)",
								indicatorClass,
							)}
						/>
					)}
				</>
			))}
		</RACTab>
	);
};

/** Un compteur dans un onglet : il fait partie du nom lu par les lecteurs d'ecran. */
const TabCount = ({ className, ...props }: React.ComponentProps<"span">) => (
	<span
		data-slot="tab-count"
		className={cx(
			"min-w-5 rounded-full bg-(--overlay-light) px-1.5 text-center text-muted-foreground text-xs/5 tabular-nums",
			"in-data-selected:bg-(--overlay-medium) in-data-selected:text-title-foreground",
			className,
		)}
		{...props}
	/>
);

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
					"fx-inert:hidden rounded-(--radius-ui) outline-hidden",
					"data-focus-visible:ring-2 data-focus-visible:ring-ring/50 data-focus-visible:ring-offset-2 data-focus-visible:ring-offset-background",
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

export type {
	TabsProps,
	TabListProps,
	TabProps,
	TabPanelProps,
	TabsVariant,
	TabsSize,
};
export { Tabs, TabList, Tab, TabCount, TabPanel, TabPanels };
