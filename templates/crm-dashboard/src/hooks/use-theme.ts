import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

/** Le theme affiche : pose sur <html> par le script de `__root` avant l'hydratation. */
function readTheme(): Theme {
	return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function apply(theme: Theme) {
	const root = document.documentElement;
	root.classList.remove("light", "dark");
	root.classList.add(theme);
	root.style.colorScheme = theme;
	try {
		window.localStorage.setItem(STORAGE_KEY, theme);
	} catch {
		// Stockage indisponible : le theme s'applique pour la session.
	}
}

/**
 * Le theme affiche et son setter. Sans choix enregistre, le script de `__root`
 * suit le systeme ; des qu'on choisit, le choix est memorise.
 */
export function useTheme() {
	const [theme, setThemeState] = useState<Theme>("light");

	useEffect(() => {
		setThemeState(readTheme());
	}, []);

	const setTheme = useCallback((next: Theme) => {
		apply(next);
		setThemeState(next);
	}, []);

	return { theme, setTheme };
}
