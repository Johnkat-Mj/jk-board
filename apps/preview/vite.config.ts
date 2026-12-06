import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const from = (relative: string) =>
	fileURLToPath(new URL(relative, import.meta.url));

/**
 * Les alias reproduisent la CONVENTION CONSOMMATEUR. Un fichier du registry
 * s'importe ici exactement comme il s'importera dans le projet de l'utilisateur,
 * donc aucune reecriture d'import n'est necessaire au moment de servir le registry.
 */
export default defineConfig({
	resolve: {
		alias: [
			{
				find: /^@\/components\/jk\//,
				replacement: `${from("../../packages/ui/src")}/`,
			},
			{
				find: /^@\/blocks\//,
				replacement: `${from("../../packages/blocks/src")}/`,
			},
			{
				find: /^@\/lib\//,
				replacement: `${from("../../packages/core/src/lib")}/`,
			},
			{
				find: /^@\/hooks\//,
				replacement: `${from("../../packages/core/src/hooks")}/`,
			},
		],
	},
	plugins: [tailwindcss(), react()],
});
