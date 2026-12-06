"use client";

import { twJoin, twMerge } from "cn";
import { useId } from "react";
import { Button } from "react-aria-components/Button";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { Label, type LabelProps } from "react-aria-components/Label";
import {
	ProgressBar,
	type ProgressBarProps,
} from "react-aria-components/ProgressBar";
import { cx } from "@/lib/utils";

export function Leaderboard({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			className={twMerge(
				"flex flex-col gap-y-(--leaderboard-gutter,--spacing(4))",
				className,
			)}
			{...props}
		/>
	);
}

export function LeaderboardHeader({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="leaderboard-header"
			className={twMerge(
				"grid auto-rows-min grid-rows-[auto_auto] items-start gap-1 px-(--gutter) has-data-[slot=card-action]:grid-cols-[1fr_auto]",
				className,
			)}
			{...props}
		/>
	);
}

export function LeaderboardTitle({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="leaderboard-title"
			className={twMerge("text-balance font-semibold text-base/6", className)}
			{...props}
		/>
	);
}

export function LeaderboardAction({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="leaderboard-action"
			className={twMerge(
				"col-start-2 row-span-2 row-start-1 self-start justify-self-end",
				className,
			)}
			{...props}
		/>
	);
}

export function LeaderboardContent({
	className,
	...props
}: React.ComponentProps<"ul">) {
	return (
		<ul
			data-slot="leaderboard-content"
			className={twMerge("flex max-h-96 list-none flex-col gap-y-1", className)}
			{...props}
		/>
	);
}

interface LeaderboardItemProps extends ProgressBarProps {
	/**
	 * Rend la ligne activable : un bouton transparent la recouvre, nomme par
	 * la ligne elle-meme, pour qu'elle reponde aussi au clavier et aux
	 * lecteurs d'ecran.
	 */
	onAction?: () => void;
}

export function LeaderboardItem({
	minValue = 0,
	className,
	children,
	onAction,
	id,
	...props
}: LeaderboardItemProps) {
	const generatedId = useId();
	const itemId = id ?? generatedId;
	return (
		<li className="group relative" data-slot="leaderboard-item">
			<ProgressBar
				id={itemId}
				minValue={minValue}
				className={composeRenderProps(className, (className) =>
					cx(
						"relative cursor-default overflow-hidden rounded-md px-1.5 py-1 text-sm/6 outline-hidden",
						"[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
						className,
					),
				)}
				{...props}
			>
				{(values) => (
					<>
						<span className="relative z-2 flex items-center justify-between font-medium">
							{typeof children === "function" ? children(values) : children}
						</span>
						<span
							className={twJoin(
								"absolute inset-y-0 inset-s-0 z-1 rounded-e-md bg-secondary/60",
								onAction ? "cursor-default group-hover:bg-secondary" : "",
							)}
							style={{ width: `${values.percentage}%` }}
						/>
					</>
				)}
			</ProgressBar>
			{onAction ? (
				<Button
					aria-labelledby={itemId}
					onPress={onAction}
					className="absolute inset-0 z-3 cursor-default rounded-md outline-hidden data-focus-visible:ring data-focus-visible:ring-ring"
				/>
			) : null}
		</li>
	);
}

export function LeaderboardStart({ className, ...props }: LabelProps) {
	return (
		<Label
			data-slot="leaderboard-start"
			className={twMerge("flex items-center gap-x-2", className)}
			{...props}
		/>
	);
}

export function LeaderboardEnd({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="leaderboard-start"
			className={twMerge("tabular-nums", className)}
			{...props}
		/>
	);
}
