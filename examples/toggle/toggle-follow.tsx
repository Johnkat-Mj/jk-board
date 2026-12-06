"use client";

import { Toggle } from "@/components/jk/toggle";

const people = [
	{ name: "Maya Chen", role: "Design systems", following: true },
	{ name: "Léo Martin", role: "Frontend", following: false },
	{ name: "Amara Okafor", role: "Product", following: false },
];

/** Composition : un bouton Suivre dans une liste. Variante solid quand il est actif. */
export const ToggleFollow = () => {
	return (
		<ul className="flex w-full max-w-sm flex-col divide-y divide-border">
			{people.map((p) => (
				<li key={p.name} className="flex items-center gap-3 py-3">
					<span
						aria-hidden="true"
						className="flex size-9 items-center justify-center rounded-full bg-muted text-sm font-semibold text-title-foreground"
					>
						{p.name[0]}
					</span>
					<div className="min-w-0 flex-1">
						<p className="truncate text-sm font-medium text-title-foreground">
							{p.name}
						</p>
						<p className="text-xs text-muted-foreground">{p.role}</p>
					</div>
					<Toggle
						variant="solid"
						size="sm"
						defaultSelected={p.following}
						aria-label={`Follow ${p.name}`}
						className="min-w-24 border border-border data-selected:border-transparent"
					>
						{({ isSelected }) => (
							<>
								<span
									aria-hidden="true"
									className={`iconify ${isSelected ? "ph--check-bold" : "ph--plus-bold"} size-3.5`}
								/>
								{isSelected ? "Following" : "Follow"}
							</>
						)}
					</Toggle>
				</li>
			))}
		</ul>
	);
};
