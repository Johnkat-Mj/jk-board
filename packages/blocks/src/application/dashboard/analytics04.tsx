import { Cashflow01 } from "@/components/cashflow01";
import { Clients01 } from "@/components/clients01";
import { Due01 } from "@/components/due01";
import { Metrics01 } from "@/components/metrics01";
import { Outstanding01 } from "@/components/outstanding01";
import { Payments01 } from "@/components/payments01";
import { Table04 } from "@/components/table04";

/** A billing overview composed from the pro dashboard cards. */
export const Analytics04 = () => {
	return (
		<div className="flex flex-col gap-4 p-4 sm:p-6">
			<div className="flex flex-col gap-1">
				<span className="font-mono text-[11px] font-medium tracking-[.08em] text-muted-foreground uppercase">
					Fri 16 Oct · Week 42
				</span>
				<h1 className="text-lg font-medium tracking-tight text-title-foreground">
					Good morning, Ines
				</h1>
			</div>
			<Outstanding01 />
			<Metrics01 />
			<div className="grid gap-4 xl:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
				<div className="flex min-w-0 flex-col gap-4">
					<Cashflow01 />
					<Clients01 />
				</div>
				<div className="flex flex-col gap-4">
					<Due01 />
					<Payments01 />
				</div>
			</div>
			<Table04 />
		</div>
	);
};
