import type { RegistryItem } from "@jk-board/registry-core";
import { Component, lazy, type ReactNode, Suspense, useMemo } from "react";
import { previewFor } from "./previews.ts";

/**
 * Un bloc casse ne doit pas blanchir l'outil : un contributeur a justement besoin
 * de voir l'erreur de SON bloc pendant qu'il le corrige.
 */
class PreviewBoundary extends Component<
	{ resetKey: string; children: ReactNode },
	{ error: Error | null }
> {
	state: { error: Error | null } = { error: null };

	static getDerivedStateFromError(error: Error) {
		return { error };
	}

	componentDidUpdate(previous: { resetKey: string }) {
		if (previous.resetKey !== this.props.resetKey && this.state.error) {
			this.setState({ error: null });
		}
	}

	render() {
		if (this.state.error) {
			return (
				<div className="text-destructive text-sm">
					<p className="font-medium">Ce bloc n'a pas pu etre rendu.</p>
					<pre className="mt-2 whitespace-pre-wrap font-mono text-xs">
						{this.state.error.message}
					</pre>
				</div>
			);
		}
		return this.props.children;
	}
}

export function Preview({ item }: { item: RegistryItem }) {
	const first = item.files?.[0];

	const Rendered = useMemo(() => {
		if (!first?.path) return null;
		const load = previewFor(first.path);
		return load ? lazy(load) : null;
	}, [first?.path]);

	return (
		<article className="min-w-0">
			<header>
				<h2 className="text-title-foreground text-lg font-semibold">
					{item.title ?? item.name}
				</h2>
				<p className="text-muted-foreground mt-1 text-sm">{item.description}</p>
			</header>

			<dl className="text-muted-foreground mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-xs">
				<dt>installation</dt>
				<dd className="text-foreground font-mono">
					bunx shadcn add @jk-board/{item.name}
				</dd>
				<dt>cibles</dt>
				<dd className="font-mono">
					{(item.files ?? []).map((file) => file.target).join(", ")}
				</dd>
				{item.registryDependencies?.length ? (
					<>
						<dt>depend de</dt>
						<dd className="font-mono">
							{item.registryDependencies.join(", ")}
						</dd>
					</>
				) : null}
			</dl>

			<div className="border-border mt-6 rounded-card border p-6">
				{Rendered ? (
					<PreviewBoundary resetKey={item.name}>
						<Suspense
							fallback={
								<p className="text-muted-foreground text-sm">Chargement…</p>
							}
						>
							<Rendered />
						</Suspense>
					</PreviewBoundary>
				) : (
					<p className="text-muted-foreground text-sm">
						Pas de preview autonome pour cet item — composant unitaire ou jeu de
						tokens.
					</p>
				)}
			</div>
		</article>
	);
}
