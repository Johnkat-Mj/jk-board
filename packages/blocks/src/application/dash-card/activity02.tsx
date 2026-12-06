import { Badge } from "@/components/jk/badge";
import { Card } from "@/components/jk/card";
import { Icon } from "@/components/jk/icon";
import { Link } from "@/components/jk/link";

export const Activity02 = () => {
	return (
		<Card className="rounded-ui" size="none">
			<div className="p-4 border-b border-border">
				<div className="flex items-center justify-between">
					<h3 className="font-semibold text-foreground">Notifications</h3>
					<Badge
						className="border-transparent bg-primary/10 text-primary"
						variant="outline"
					>
						3 new
					</Badge>
				</div>
			</div>
			<div className="divide-y divide-border">
				<div className="flex items-start gap-3 p-4 hover:bg-muted/30 transition-colors">
					<div className="size-9 bg-primary/10 text-primary rounded-lg d-flex-place-center shrink-0">
						<Icon name="ph--user-check" className="size-4" />
					</div>
					<div className="flex-1 min-w-0">
						<p className="text-sm text-foreground">
							<span className="font-medium">Lisa Park</span>
							<span className="text-muted-foreground">joined your team</span>
						</p>
						<p className="text-xs text-muted-foreground mt-0.5">
							3 minutes ago
						</p>
					</div>
					<span className="size-2 rounded-full bg-primary shrink-0 mt-1.5"></span>
				</div>
				<div className="flex items-start gap-3 p-4 hover:bg-muted/30 transition-colors">
					<div className="size-8 bg-success/10 text-success rounded-lg d-flex-place-center shrink-0">
						<Icon name="ph--check" className="size-4" />
					</div>
					<div className="flex-1 min-w-0">
						<p className="text-sm text-foreground">
							<span className="font-medium">Task completed</span>
							<span className="text-muted-foreground">
								— Design review finished
							</span>
						</p>
						<p className="text-xs text-muted-foreground mt-0.5">
							12 minutes ago
						</p>
					</div>
				</div>
				<div className="flex items-start gap-3 p-4 hover:bg-muted/30 transition-colors">
					<div className="size-8 bg-warning/10 text-warning rounded-lg d-flex-place-center shrink-0">
						<Icon name="ph--clock" className="size-4" />
					</div>
					<div className="flex-1 min-w-0">
						<p className="text-sm text-foreground">
							<span className="font-medium">Deadline approaching</span>
							<span className="text-muted-foreground">for Project Atlas</span>
						</p>
						<p className="text-xs text-muted-foreground mt-0.5">1 hour ago</p>
					</div>
				</div>
				<div className="flex items-start gap-3 p-4 hover:bg-muted/30 transition-colors">
					<div className="size-8 bg-accent/10 text-accent rounded-lg d-flex-place-center shrink-0">
						<Icon name="ph--chat-text" className="size-4" />
					</div>
					<div className="flex-1 min-w-0">
						<p className="text-sm text-foreground">
							<span className="font-medium">Alex Rivera</span>
							<span className="text-muted-foreground">
								mentioned you in a comment
							</span>
						</p>
						<p className="text-xs text-muted-foreground mt-0.5">2 hours ago</p>
					</div>
				</div>
			</div>
			<div className="p-3 text-center border-t border-border">
				<Link href="#" className="text-sm font-medium">
					View all notifications
				</Link>
			</div>
		</Card>
	);
};
