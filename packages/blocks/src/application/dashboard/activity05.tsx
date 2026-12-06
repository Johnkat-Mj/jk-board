import { Button } from "@/components/jk/button";
import { Card } from "@/components/jk/card";

export const Activity05 = () => {
	return (
		<Card className="rounded-ui mx-auto max-w-sm" size="none">
			<div className="flex items-center justify-between p-4 pb-4">
				<h4 className="text-lg font-semibold">Sales Activity</h4>
				<Button variant="outline" size="sm">
					View All
				</Button>
			</div>
			<div className="px-4 pb-4 space-y-4">
				<Card
					className="flex items-start space-x-4 p-3 rounded-ui hover:bg-subtle/30 transition-colors"
					size="none"
				>
					<div className="d-flex-place-center bg-muted text-foreground rounded-ui size-10">
						<span
							aria-hidden="true"
							className="iconify ph--shopping-bag"
						></span>
					</div>
					<div className="flex-1 flex flex-col">
						<div className="flex items-center justify-between gap-3">
							<p className="text-sm font-medium text-title-foreground  line-clamp-1">
								Sarah Johnson placed a new order
							</p>
							<span className="text-sm font-semibold text-title-foreground ">
								$156.99
							</span>
						</div>
						<div className="flex items-center justify-between mt-1 text-xs text-muted-foreground">
							<p>3 items</p>
							<p>5 minutes ago</p>
						</div>
					</div>
				</Card>
				<Card
					className="flex items-start space-x-4 p-3 rounded-ui hover:bg-subtle/30 transition-colors"
					size="none"
				>
					<div className="d-flex-place-center bg-muted text-foreground rounded-ui size-10">
						<span aria-hidden="true" className="iconify ph--cardholder"></span>
					</div>
					<div className="flex-1 flex flex-col">
						<div className="flex items-center justify-between gap-3">
							<p className="text-sm font-medium text-title-foreground  line-clamp-1">
								Mike Chen payment received
							</p>
							<span className="text-sm font-semibold text-title-foreground ">
								$89.50
							</span>
						</div>
						<div className="flex items-center justify-between mt-1 text-xs text-muted-foreground">
							<p>3 items</p>
							<p>12 minutes ago</p>
						</div>
					</div>
				</Card>

				<Card
					className="flex items-start space-x-4 p-3 rounded-ui hover:bg-subtle/30 transition-colors"
					size="none"
				>
					<div className="d-flex-place-center bg-muted text-foreground rounded-ui size-10">
						<span aria-hidden="true" className="iconify ph--cardholder"></span>
					</div>
					<div className="flex-1 flex flex-col">
						<div className="flex items-center justify-between gap-3">
							<p className="text-sm font-medium text-title-foreground  line-clamp-1">
								Emma Davis placed a new order
							</p>
							<span className="text-sm font-semibold text-title-foreground ">
								$234.75
							</span>
						</div>
						<div className="flex items-center justify-between mt-1 text-xs text-muted-foreground">
							<p>5 items</p>
							<p>28 minutes ago</p>
						</div>
					</div>
				</Card>

				<Card
					className="flex items-start space-x-4 p-3 rounded-ui hover:bg-subtle/30 transition-colors"
					size="none"
				>
					<div className="d-flex-place-center bg-muted text-foreground rounded-ui size-10">
						<span aria-hidden="true" className="iconify ph--cardholder"></span>
					</div>
					<div className="flex-1 flex flex-col">
						<div className="flex items-center justify-between gap-3">
							<p className="text-sm font-medium text-title-foreground  line-clamp-1">
								Order #12846
							</p>
							<span className="text-sm font-semibold text-title-foreground ">
								$67.25
							</span>
						</div>
						<div className="flex items-center justify-between mt-1 text-xs text-muted-foreground">
							<p>5 items</p>
							<p>1 Hour ago</p>
						</div>
					</div>
				</Card>
			</div>
		</Card>
	);
};
