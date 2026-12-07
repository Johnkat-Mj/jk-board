import { useCallback, useEffect, useState } from "react";

/** `system` follows the system preference; it is the absence of a saved choice. */
export type ThemeMode = "light" | "dark" | "system";

const STORAGE_KEY = "theme";
const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

function readMode(): ThemeMode {
	try {
		const stored = window.localStorage.getItem(STORAGE_KEY);
		return stored === "light" || stored === "dark" ? stored : "system";
	} catch {
		return "system";
	}
}

/** Sets the `light` or `dark` class on <html>, like the script in `__root`. */
function apply(mode: ThemeMode) {
	const resolved =
		mode === "system" ? (darkQuery().matches ? "dark" : "light") : mode;
	const root = document.documentElement;
	root.classList.remove("light", "dark");
	root.classList.add(resolved);
	root.style.colorScheme = resolved;
}

/**
 * The chosen theme and its setter. The script in `__root` has already set the
 * initial theme before hydration; this hook reads it back, then follows the
 * system for as long as the choice is `system`.
 */
export function useTheme() {
	const [mode, setModeState] = useState<ThemeMode>("system");

	useEffect(() => {
		setModeState(readMode());
	}, []);

	useEffect(() => {
		if (mode !== "system") return;
		const query = darkQuery();
		const onChange = () => apply("system");
		query.addEventListener("change", onChange);
		return () => query.removeEventListener("change", onChange);
	}, [mode]);

	const setMode = useCallback((next: ThemeMode) => {
		try {
			if (next === "system") window.localStorage.removeItem(STORAGE_KEY);
			else window.localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Storage is unavailable: the theme applies to this session only.
		}
		apply(next);
		setModeState(next);
	}, []);

	return { mode, setMode };
}
