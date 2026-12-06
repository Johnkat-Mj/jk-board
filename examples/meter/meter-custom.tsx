import { Meter } from "@/components/jk/meter";

export const MeterCustom = () => {
	return (
		<div className="flex w-full max-w-sm flex-col gap-6">
			<Meter
				label="Seats used"
				value={18}
				maxValue={25}
				variant="primary"
				formatOptions={{ style: "decimal" }}
			/>
			<Meter
				label="Battery"
				value={0.64}
				maxValue={1}
				formatOptions={{ style: "percent" }}
			/>
		</div>
	);
};
