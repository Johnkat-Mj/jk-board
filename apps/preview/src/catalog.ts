import type { Registry, RegistryItem } from "@jk-board/registry-core";
import { useEffect, useState } from "react";

/**
 * Le client lit `/r/registry.json` — le meme fichier que consomme le CLI shadcn.
 * Rien du code de resolution (qui touche au systeme de fichiers) n'entre dans le
 * bundle navigateur.
 */
export function useCatalog() {
	const [items, setItems] = useState<RegistryItem[] | null>(null);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let active = true;
		fetch("/r/registry.json")
			.then((response) => {
				if (!response.ok) throw new Error(`HTTP ${response.status}`);
				return response.json() as Promise<Registry>;
			})
			.then((registry) => {
				if (active) setItems(registry.items ?? []);
			})
			.catch((cause: unknown) => {
				if (active)
					setError(
						cause instanceof Error ? cause.message : "echec du chargement",
					);
			});
		return () => {
			active = false;
		};
	}, []);

	return { items, error };
}
