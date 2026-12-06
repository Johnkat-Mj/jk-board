import { Radio, RadioGroup } from "react-aria-components/RadioGroup";
import { Button, buttonVariants } from "@/components/jk/button";
import { Input, Label } from "@/components/jk/input";
import { Switch } from "@/components/jk/switch";
import { Textarea } from "@/components/jk/textarea";

export const Setting02 = () => {
	return (
		<div className="max-w-xl w-full p-4 mx-auto">
			<div className="bg-background rounded-lg shadow border border-border-strong/70 p-6">
				<h3 className="text-lg font-semibold text-title-foreground  mb-6">
					Project Settings
				</h3>
				<form className="space-y-6">
					<div className="flex flex-col space-y-2">
						<Label htmlFor="project-name">Project Name</Label>
						<Input
							type="text"
							id="project-name"
							placeholder="Enter project name"
							className=""
						/>
					</div>

					<div className="flex flex-col space-y-2">
						<Label htmlFor="description">Description</Label>
						<Textarea
							id="description"
							rows={3}
							placeholder="Describe your project..."
							className="resize-none h-24"
						></Textarea>
					</div>

					<div className="grid grid-cols-2 gap-4">
						<div className="flex flex-col space-y-2">
							<Label htmlFor="start-date">Start Date</Label>
							<Input type="date" id="start-date" />
						</div>
						<div className="flex flex-col space-y-2">
							<Label htmlFor="end-date">End Date</Label>
							<Input type="date" id="end-date" className=" bg-bg" />
						</div>
					</div>

					<RadioGroup
						name="priority"
						defaultValue="medium"
						orientation="horizontal"
						className="flex flex-col"
					>
						<Label className="block text-sm font-medium text-foreground mb-3">
							Priority Level
						</Label>
						<div className="grid grid-cols-3 gap-3">
							{(["low", "medium", "high"] as const).map((level) => (
								<Radio
									key={level}
									value={level}
									className={buttonVariants({
										variant: "ghost",
										className:
											"relative cursor-pointer rounded-md border border-border bg-muted/60 text-foreground data-selected:border data-selected:border-primary/25 data-selected:bg-primary/7 data-selected:text-primary text-center data-focus-visible:ring-3 data-focus-visible:ring-ring/40",
									})}
								>
									<span className="text-sm font-medium capitalize">
										{level}
									</span>
								</Radio>
							))}
						</div>
					</RadioGroup>

					<div className="space-y-4">
						<div className="flex items-center justify-between">
							<div>
								<Label
									htmlFor="is_public"
									className="text-sm font-medium text-foreground"
								>
									Public Project
								</Label>
								<p className="text-sm text-muted-foreground">
									Allow others to view this project
								</p>
							</div>
							<Switch
								name="is_public"
								id="is_public"
								className="text-primary [--knob-bg:var(--color-white)] bg-muted/80"
								aria-label="is_public"
							/>
						</div>

						<div className="flex items-center justify-between">
							<div>
								<Label
									htmlFor="email_notif"
									className="text-sm font-medium text-foreground"
								>
									Email Notifications
								</Label>
								<p className="text-sm text-muted-foreground">
									Receive updates about this project
								</p>
							</div>
							<Switch
								name="email_notif"
								id="email_notif"
								className="text-primary [--knob-bg:var(--color-white)] bg-muted/80"
								aria-label="email_notif"
							/>
						</div>
					</div>

					<div className="flex items-center justify-end space-x-3 pt-4 border-t border-border">
						<Button type="button" variant="outline" size="sm">
							Reset
						</Button>
						<Button type="submit" size="sm">
							Create Project
						</Button>
					</div>
				</form>
			</div>
		</div>
	);
};
