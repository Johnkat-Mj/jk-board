import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import {
	CourseHealth,
	KpiStrip,
	PayoutCard,
	RecentEnrollments,
	RevenueCard,
} from "#/components/dashboard/sections";

export const Route = createFileRoute("/")({ component: Home });

/** Rang d'entree d'un bloc : decale l'animation `enter` de 40ms par rang. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

function Home() {
	return (
		<div className="mx-auto flex max-w-[88rem] flex-col gap-5">
			<section aria-label="Key metrics" className="enter">
				<KpiStrip />
			</section>

			<div
				className="enter grid gap-5 lg:grid-cols-[minmax(0,1fr)_24rem]"
				style={order(1)}
			>
				<RevenueCard />
				<CourseHealth />
			</div>

			<div
				className="enter grid gap-5 lg:grid-cols-[minmax(0,1fr)_24rem]"
				style={order(2)}
			>
				<RecentEnrollments />
				<PayoutCard />
			</div>
		</div>
	);
}
