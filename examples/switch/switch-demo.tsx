"use client";

import { Switch } from "@/components/jk/switch";

export const SwitchDemo = () => {
	return (
		<div className="flex flex-col gap-3">
			<Switch name="switch_1" id="switch_1">
				Switch 1
			</Switch>
			<Switch
				name="switch_def2"
				id="switch_def2"
				indicatorClassName="[--switch-bg-selected:var(--color-success)] [--knob-bg-checked:white]"
			>
				Switch 2
			</Switch>
			<Switch
				name="switch_def3"
				id="switch_def3"
				indicatorClassName="[--switch-bg-selected:var(--color-title-foreground)] [--knob-bg-checked:var(--color-background)]"
			>
				Switch 3
			</Switch>
		</div>
	);
};
