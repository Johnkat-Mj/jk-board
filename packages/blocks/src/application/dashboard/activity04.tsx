import { Badge } from "@/components/jk/badge";
import { Card } from "@/components/jk/card";

export const Activity04 = () => {
	return (
		<Card className="rounded-ui mx-auto max-w-sm" size="none">
			<div className="p-3 sm:p-4 ">
				<h4 className="text-lg font-semibold">System Activity Log</h4>
			</div>
			<div className="px-3 pb-3 sm:px-4 sm:pb-4">
				<div className="space-y-3">
					<Card className="flex flex-col space-y-1 p-3 rounded-ui" size="none">
						<div className="flex items-center justify-between space-x-3">
							<span className="font-medium text-foreground flex-1">
								User Registration
							</span>
							<Badge variant="success">Success</Badge>
						</div>
						<p className="text-sm text-muted-foreground">
							New user john.doe@example.com registered
						</p>
						<div className="flex items-center space-x-4 text-xs text-muted-foreground">
							<span>2024-01-15 14:32:01</span>
							<span>IP: 192.168.1.100</span>
						</div>
					</Card>
					<Card className="flex flex-col space-y-1 p-3 rounded-ui" size="none">
						<div className="flex items-center justify-between space-x-3">
							<span className="font-medium text-foreground flex-1">
								Payment Processed
							</span>
							<Badge variant="success">Success</Badge>
						</div>
						<p className="text-sm text-muted-foreground">
							Payment of $99.00 processed for Order #12345
						</p>
						<div className="flex items-center space-x-4 text-xs text-muted-foreground">
							<span>2024-01-15 14:28:15</span>
							<span>IP: 10.0.0.45</span>
						</div>
					</Card>
					<Card className="flex flex-col space-y-1 p-3 rounded-ui" size="none">
						<div className="flex items-center justify-between space-x-3">
							<span className="font-medium text-foreground flex-1">
								Login Attempt
							</span>
							<Badge
								className="border-transparent bg-destructive/10 text-destructive-text"
								variant="outline"
							>
								Error
							</Badge>
						</div>
						<p className="text-sm text-muted-foreground">
							Failed login attempt for admin@company.com
						</p>
						<div className="flex items-center space-x-4 text-xs text-muted-foreground">
							<span>2024-01-15 14:25:33</span>
							<span>IP: 203.0.113.42</span>
						</div>
					</Card>
					<Card className="flex flex-col space-y-1 p-3 rounded-ui" size="none">
						<div className="flex items-center justify-between space-x-3">
							<span className="font-medium text-foreground flex-1">
								Data Export
							</span>
							<Badge
								className="border-transparent bg-destructive/10 text-destructive-text"
								variant="outline"
							>
								Warning
							</Badge>
						</div>
						<p className="text-sm text-muted-foreground">
							User exported customer data (CSV format)
						</p>
						<div className="flex items-center space-x-4 text-xs text-muted-foreground">
							<span>2024-01-15 14:20:12</span>
							<span>IP: 192.168.1.50</span>
						</div>
					</Card>
				</div>
			</div>
		</Card>
	);
};
