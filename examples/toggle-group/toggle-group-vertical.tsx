"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/jk/toggle-group";

const Icon = ({ name }: { name: string }) => (
	<span aria-hidden="true" className={`iconify ${name} size-4`} />
);

/** Vertical : fleches haut/bas pour parcourir. Une palette d'outils de dessin. */
export const ToggleGroupVertical = () => {
	return (
		<div className="flex gap-6">
			<ToggleGroup
				aria-label="Tool"
				orientation="vertical"
				defaultSelectedKeys={["select"]}
				disallowEmptySelection
			>
				<ToggleGroupItem id="select" aria-label="Select">
					<Icon name="ph--cursor" />
				</ToggleGroupItem>
				<ToggleGroupItem id="hand" aria-label="Pan">
					<Icon name="ph--hand" />
				</ToggleGroupItem>
				<ToggleGroupItem id="pen" aria-label="Pen">
					<Icon name="ph--pen-nib" />
				</ToggleGroupItem>
				<ToggleGroupItem id="shape" aria-label="Shape">
					<Icon name="ph--square" />
				</ToggleGroupItem>
				<ToggleGroupItem id="text" aria-label="Text">
					<Icon name="ph--text-t" />
				</ToggleGroupItem>
			</ToggleGroup>
			<ToggleGroup
				aria-label="Density"
				orientation="vertical"
				defaultSelectedKeys={["default"]}
				disallowEmptySelection
				showCheckmark
				size="sm"
				className="w-48"
			>
				<ToggleGroupItem id="compact">Compact</ToggleGroupItem>
				<ToggleGroupItem id="default">Default</ToggleGroupItem>
				<ToggleGroupItem id="comfortable">Comfortable</ToggleGroupItem>
			</ToggleGroup>
		</div>
	);
};
