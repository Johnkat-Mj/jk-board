import { Link } from "@tanstack/react-router";
import { cx } from "#/lib/utils";

/**
 * Item de navigation sur la sidebar sombre. Texte et icone partagent la meme
 * couleur lisible (`sidebar-muted`, 72 % de clarte) ; l'item actif passe en
 * blanc sur un fond translucide, avec l'icone en accent et un repere a gauche.
 */
export const SidebarItem = ({
	path,
	icon,
	text,
	badge,
}: {
	path: string;
	icon: string;
	text: string;
	badge?: string;
}) => {
	return (
		<li>
			<Link
				to={path}
				className={cx(
					"group/nav relative flex h-8 items-center gap-2 rounded-lg border border-transparent px-2.5 text-sm",
					"before:pointer-events-none before:absolute before:-left-4 before:top-1/2 before:h-5 before:w-1 before:-translate-y-1/2 before:rounded-r before:opacity-0 before:transition-opacity before:content-['']",
					"text-sidebar-muted transition-[background-color,color] duration-150 ease-(--ease-out)",
					"hover:bg-sidebar-accent hover:text-sidebar-foreground",
					"aria-[current=page]:before:bg-sidebar-primary aria-[current=page]:before:opacity-100",
					"aria-[current=page]:border-sidebar-border aria-[current=page]:bg-sidebar-active aria-[current=page]:text-sidebar-active-foreground aria-[current=page]:shadow-xs",
				)}
			>
				<span
					aria-hidden="true"
					className={cx(
						"iconify size-3.5 shrink-0",
						"group-aria-[current=page]/nav:text-sidebar-primary",
						icon,
					)}
				/>
				<span className="truncate flex-1">{text}</span>
				{badge && (
					<span className="shrink-0 rounded-full bg-sidebar-primary/15 px-2 py-0.5 text-xs font-semibold tabular-nums text-sidebar-primary">
						{badge}
					</span>
				)}
			</Link>
		</li>
	);
};
