"use client";

import { Button } from "@/components/jk/button";
import { Toggle } from "@/components/jk/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/jk/toggle-group";
import {
	Toolbar,
	ToolbarGroup,
	ToolbarSeparator,
} from "@/components/jk/toolbar";
import { Tooltip, TooltipContent } from "@/components/jk/tooltip";

const Icon = ({ name }: { name: string }) => (
	<span aria-hidden="true" className={`iconify ${name} size-4`} />
);

/**
 * Une barre d'editeur : un seul arret de Tab, les fleches parcourent les
 * controles. Toggles, groupe exclusif, bouton avec tooltip.
 */
export const ToolbarDemo = () => {
	return (
		<Toolbar aria-label="Text formatting">
			<ToolbarGroup aria-label="Style">
				<Toggle size="sm" aria-label="Bold">
					<Icon name="ph--text-b-bold" />
				</Toggle>
				<Toggle size="sm" aria-label="Italic">
					<Icon name="ph--text-italic-bold" />
				</Toggle>
				<Toggle size="sm" aria-label="Underline">
					<Icon name="ph--text-underline-bold" />
				</Toggle>
			</ToolbarGroup>
			<ToolbarSeparator />
			<ToggleGroup
				aria-label="Alignment"
				size="sm"
				defaultSelectedKeys={["left"]}
				disallowEmptySelection
				className="bg-transparent p-0 ring-0"
			>
				<ToggleGroupItem id="left" aria-label="Align left">
					<Icon name="ph--text-align-left-bold" />
				</ToggleGroupItem>
				<ToggleGroupItem id="center" aria-label="Align center">
					<Icon name="ph--text-align-center-bold" />
				</ToggleGroupItem>
				<ToggleGroupItem id="right" aria-label="Align right">
					<Icon name="ph--text-align-right-bold" />
				</ToggleGroupItem>
			</ToggleGroup>
			<ToolbarSeparator />
			<Tooltip delay={300}>
				<Button variant="ghost" size="icon-sm" aria-label="Insert link">
					<Icon name="ph--link-bold" />
				</Button>
				<TooltipContent>Insert link</TooltipContent>
			</Tooltip>
			<Button variant="ghost" size="icon-sm" aria-label="Insert image">
				<Icon name="ph--image-bold" />
			</Button>
		</Toolbar>
	);
};
