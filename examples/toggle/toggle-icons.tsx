import { Toggle } from "@/components/jk/toggle";

export const ToggleIcons = () => {
	return (
		<div className="flex items-end justify-center gap-2">
			<Toggle size="sm" aria-label="toggle heart">
				<span
					aria-hidden
					className="iconify ph--heart in-selected:ph--heart-fill"
				/>
			</Toggle>
			<Toggle size="sm" variant="outline" aria-label="toggle heart">
				<span
					aria-hidden
					className="iconify ph--heart in-selected:ph--heart-fill"
				/>
			</Toggle>
			<Toggle aria-label="toggle heart">
				<span
					aria-hidden
					className="iconify ph--heart in-selected:ph--heart-fill"
				/>
			</Toggle>
		</div>
	);
};
