"use client";

import { Icon } from "@/components/jk/icon";
import { ToggleGroup, ToggleGroupItem } from "@/components/jk/toggle-group";

/** Des boutons qui partagent leurs bordures : seules les extremites sont arrondies. */
export const ToggleGroupAttached = () => {
	return (
		<ToggleGroup
			aria-label="Visibility"
			appearance="attached"
			defaultSelectedKeys={["team"]}
			disallowEmptySelection
			size="sm"
		>
			<ToggleGroupItem id="public">
				<Icon name="ph--globe" /> Public
			</ToggleGroupItem>
			<ToggleGroupItem id="team">
				<Icon name="ph--users" /> Team
			</ToggleGroupItem>
			<ToggleGroupItem id="private">
				<Icon name="ph--lock" /> Private
			</ToggleGroupItem>
		</ToggleGroup>
	);
};
