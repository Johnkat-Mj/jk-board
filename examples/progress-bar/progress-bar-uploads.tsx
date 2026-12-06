"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/jk/button";
import { ProgressBar, ProgressBarTrack } from "@/components/jk/progress-bar";

type Upload = {
	id: string;
	name: string;
	size: number;
	loaded: number;
	status: "uploading" | "done" | "error" | "canceled";
};

const start: Upload[] = [
	{
		id: "a",
		name: "Q3-report.pdf",
		size: 2_400_000,
		loaded: 2_400_000,
		status: "done",
	},
	{
		id: "b",
		name: "hero-video.mp4",
		size: 48_000_000,
		loaded: 9_000_000,
		status: "uploading",
	},
	{
		id: "c",
		name: "dataset.csv",
		size: 12_000_000,
		loaded: 1_000_000,
		status: "uploading",
	},
	{ id: "d", name: "logo.svg", size: 40_000, loaded: 12_000, status: "error" },
];

const mb = (b: number) => `${(b / 1_000_000).toFixed(1)} MB`;

/**
 * Composition : une liste de televersements. Chaque barre a son nom
 * accessible, sa couleur suit l'etat, et l'action change avec lui
 * (annuler, reessayer, retirer).
 */
export const ProgressBarUploads = () => {
	const [files, setFiles] = useState(start);

	useEffect(() => {
		const t = setInterval(() => {
			setFiles((list) =>
				list.map((f) => {
					if (f.status !== "uploading") return f;
					const loaded = Math.min(f.size, f.loaded + f.size * 0.04);
					return {
						...f,
						loaded,
						status: loaded >= f.size ? "done" : "uploading",
					};
				}),
			);
		}, 300);
		return () => clearInterval(t);
	}, []);

	const set = (id: string, patch: Partial<Upload>) =>
		setFiles((l) => l.map((f) => (f.id === id ? { ...f, ...patch } : f)));

	return (
		<ul className="flex w-full max-w-md flex-col divide-y divide-border rounded-(--radius-lg) border border-border">
			{files.map((f) => (
				<li key={f.id} className="flex items-center gap-3 p-3">
					<span
						aria-hidden="true"
						className="flex size-9 shrink-0 items-center justify-center rounded-(--radius-ui) bg-muted text-muted-foreground"
					>
						<span className="iconify ph--file size-4" />
					</span>
					<div className="min-w-0 flex-1">
						<div className="flex items-baseline justify-between gap-2 text-sm">
							<span className="truncate font-medium text-title-foreground">
								{f.name}
							</span>
							<span
								className={`shrink-0 text-xs tabular-nums ${f.status === "error" ? "text-destructive-text" : "text-muted-foreground"}`}
							>
								{f.status === "done"
									? mb(f.size)
									: f.status === "error"
										? "Failed"
										: f.status === "canceled"
											? "Canceled"
											: `${mb(f.loaded)} / ${mb(f.size)}`}
							</span>
						</div>
						<ProgressBar
							aria-label={`${f.name} upload`}
							value={(f.loaded / f.size) * 100}
							className="mt-2"
						>
							<ProgressBarTrack
								size="sm"
								variant={
									f.status === "done"
										? "success"
										: f.status === "error"
											? "destructive"
											: f.status === "canceled"
												? "current"
												: "primary"
								}
								className={f.status === "canceled" ? "opacity-40" : undefined}
							/>
						</ProgressBar>
					</div>
					{f.status === "uploading" ? (
						<Button
							size="icon-xs"
							variant="ghost"
							aria-label={`Cancel ${f.name}`}
							onPress={() => set(f.id, { status: "canceled" })}
						>
							<span aria-hidden="true" className="iconify ph--x" />
						</Button>
					) : f.status === "error" || f.status === "canceled" ? (
						<Button
							size="icon-xs"
							variant="ghost"
							aria-label={`Retry ${f.name}`}
							onPress={() => set(f.id, { status: "uploading", loaded: 0 })}
						>
							<span
								aria-hidden="true"
								className="iconify ph--arrow-clockwise"
							/>
						</Button>
					) : (
						<span
							aria-hidden="true"
							className="iconify ph--check-circle-fill size-5 text-success"
						/>
					)}
				</li>
			))}
		</ul>
	);
};
