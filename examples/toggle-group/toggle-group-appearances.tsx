"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/jk/toggle-group";

const appearances = ["default", "attached", "segmented"] as const;

/** Trois formes de groupe ; `segmented` fait glisser le fond de l'element actif. */
export const ToggleGroupAppearances = () => {
	return (
		<div className="flex flex-col gap-4">
			{appearances.map((appearance) => (
				<div key={appearance} className="flex items-center gap-3">
					<span className="w-20 font-mono text-xs text-muted-foreground">
						{appearance}
					</span>
					<ToggleGroup
						aria-label={`Period, ${appearance}`}
						appearance={appearance}
						defaultSelectedKeys={["week"]}
						disallowEmptySelection
						size="sm"
					>
						<ToggleGroupItem id="day">Day</ToggleGroupItem>
						<ToggleGroupItem id="week">Week</ToggleGroupItem>
						<ToggleGroupItem id="month">Month</ToggleGroupItem>
						<ToggleGroupItem id="year">Year</ToggleGroupItem>
					</ToggleGroup>
				</div>
			))}
		</div>
	);
};
