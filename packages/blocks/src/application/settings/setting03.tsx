import { Button } from "@/components/jk/button";
import { Input, Label } from "@/components/jk/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "@/components/jk/select";

export const Setting03 = () => {
	return (
		<div className="max-w-2xl w-full p-4 mx-auto">
			<div className="bg-surface border border-border-strong/40 ring-2 ring-border rounded-lg">
				<div className="p-6 border-b border-border-strong">
					<h4 className="text-lg font-semibold text-title-foreground ">
						Account Settings
					</h4>
					<p className="text-sm text-foreground">
						Manage your account information and preferences
					</p>
				</div>
				<div className="p-6 grid md:grid-cols-2 gap-y-6 gap-x-4">
					<div className="flex flex-col space-y-2">
						<Label>First Name</Label>
						<Input
							type="text"
							className="text-sm"
							placeholder="Enter first name"
							defaultValue="Sarah"
						/>
					</div>
					<div className="flex flex-col space-y-2">
						<Label>Last Name</Label>
						<Input
							type="text"
							className="text-sm"
							placeholder="Enter last name"
							defaultValue="Chen"
						/>
					</div>
					<div className="flex flex-col space-y-2 col-span-full">
						<Label>Email Address</Label>
						<Input
							type="email"
							className="text-sm"
							placeholder="Enter email address"
							defaultValue="sarah.chen@company.com"
						/>
					</div>
					<div className="flex flex-col space-y-2 col-span-full">
						<Label>Job Title</Label>
						<Input
							type="text"
							className="text-sm"
							placeholder="Enter job title"
							defaultValue="Senior Product Designer"
						/>
					</div>
					<div className="flex flex-col space-y-2 col-span-full">
						<Label>Time Zone</Label>
						<div className="text-sm">
							<Select
								aria-label="Select"
								placeholder="Select…"
								className="w-full"
							>
								<SelectTrigger />
								<SelectContent>
									<SelectItem
										id="Pacific Standard Time (PST)"
										textValue="Pacific Standard Time (PST)"
									>
										Pacific Standard Time (PST)
									</SelectItem>
									<SelectItem
										id="Mountain Standard Time (MST)"
										textValue="Mountain Standard Time (MST)"
									>
										Mountain Standard Time (MST)
									</SelectItem>
									<SelectItem
										id="Central Standard Time (CST)"
										textValue="Central Standard Time (CST)"
									>
										Central Standard Time (CST)
									</SelectItem>
									<SelectItem
										id="Eastern Standard Time (EST)"
										textValue="Eastern Standard Time (EST)"
									>
										Eastern Standard Time (EST)
									</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>
					<div className="flex justify-end space-x-3 pt-4 border-t border-border col-span-full">
						<Button size="sm" variant="outline">
							Cancel
						</Button>
						<Button size="sm">Save Changes</Button>
					</div>
				</div>
			</div>
		</div>
	);
};
