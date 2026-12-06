import type { RegistryItem } from "@jk-board/registry-core";
import { useMemo, useState } from "react";
import { useCatalog } from "./catalog.ts";
import { Preview } from "./preview.tsx";

const GROUPS: { type: string; label: string }[] = [
	{ type: "registry:ui", label: "Composants" },
	{ type: "registry:block", label: "Blocs" },
	{ type: "registry:style", label: "Styles et themes" },
];

export function App() {
	const { items, error } = useCatalog();
	const [selected, setSelected] = useState<string | null>(null);

	const grouped = useMemo(() => {
		const map = new Map<string, RegistryItem[]>();
		for (const item of items ?? []) {
			const bucket = map.get(item.type ?? "autre") ?? [];
			bucket.push(item);
			map.set(item.type ?? "autre", bucket);
		}
		return map;
	}, [items]);

	const current = (items ?? []).find((item) => item.name === selected) ?? null;

	if (error) {
		return (
			<main className="mx-auto max-w-2xl p-8">
				<h1 className="text-title-foreground text-xl font-semibold">
					Registry illisible
				</h1>
				<p className="text-muted-foreground mt-2 text-sm">
					{error} — lancer <code>bun run registry:build</code> avant{" "}
					<code>bun run dev</code>.
				</p>
			</main>
		);
	}

	return (
		<div className="grid min-h-dvh grid-cols-[minmax(0,16rem)_minmax(0,1fr)]">
			<aside className="border-border bg-surface-background overflow-y-auto border-r p-4">
				<h1 className="text-title-foreground text-sm font-semibold">
					jk-board — {items?.length ?? 0} items
				</h1>
				{GROUPS.map((group) => {
					const bucket = grouped.get(group.type) ?? [];
					if (bucket.length === 0) return null;
					return (
						<section key={group.type} className="mt-5">
							<h2 className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
								{group.label} ({bucket.length})
							</h2>
							<ul className="mt-2 space-y-0.5">
								{bucket.map((item) => (
									<li key={item.name}>
										<button
											type="button"
											onClick={() => setSelected(item.name)}
											className={`w-full rounded-ui px-2 py-1 text-left text-sm ${
												selected === item.name
													? "bg-primary text-primary-foreground"
													: "text-foreground hover:bg-muted"
											}`}
										>
											{item.name}
										</button>
									</li>
								))}
							</ul>
						</section>
					);
				})}
			</aside>
			<main className="min-w-0 overflow-y-auto p-8">
				{current ? (
					<Preview item={current} />
				) : (
					<p className="text-muted-foreground text-sm">Choisir un item.</p>
				)}
			</main>
		</div>
	);
}
