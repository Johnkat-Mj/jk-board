import { Button } from "@/components/jk/button";
import { Checkbox } from "@/components/jk/checkbox";
import { Input, Label } from "@/components/jk/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "@/components/jk/select";
import { Switch } from "@/components/jk/switch";
import { Textarea } from "@/components/jk/textarea";

export const Setting01 = () => {
	return (
		<div className="max-w-3xl w-full p-4 mx-auto">
			<div className="bg-background rounded-lg shadow border border-border-strong/70 p-5 sm:p-8 lg:p-10">
				<div className="mb-6">
					<h2 className="text-xl font-semibold text-title-foreground ">
						Account Settings
					</h2>
					<p className="text-muted-foreground text-sm mt-1">
						Manage your account preferences and notification settings.
					</p>
				</div>
				<form className="space-y-8">
					<div className="space-y-4">
						<h3 className="font-medium text-title-foreground  border-b border-border pb-2">
							Profile Information
						</h3>
						<div className="grid gap-4 md:grid-cols-2">
							<div className="flex flex-col space-y-2">
								<Label htmlFor="name">Display Name</Label>
								<Input id="name" defaultValue="John Doe" />
							</div>
							<div className="flex flex-col space-y-2">
								<Label htmlFor="username">Username</Label>
								<Input id="username" defaultValue="johndoe" />
							</div>
						</div>
						<div className="flex flex-col space-y-2">
							<Label htmlFor="bio">Bio</Label>
							<Textarea
								id="bio"
								placeholder="Tell us about yourself..."
							></Textarea>
						</div>
					</div>

					<div className="space-y-4">
						<h3 className="font-medium text-title-foreground  border-b border-border pb-2">
							Notification Preferences
						</h3>
						<div className="space-y-4">
							<div className="flex items-center justify-between">
								<div>
									<Label htmlFor="email_notif">Email Notifications</Label>
									<p className="text-xs text-muted-foreground">
										Receive email updates about your account
									</p>
								</div>
								<Switch
									outlined
									size="sm"
									id="email_notif"
									name="email_notif"
									className="text-primary [--knob-bg:var(--color-white)] bg-muted/60"
									aria-label="email_notif"
								/>
							</div>
							<div className="flex items-center justify-between">
								<div>
									<Label htmlFor="push_notification">Push Notifications</Label>
									<p className="text-xs text-muted-foreground">
										Receive push notifications on your device
									</p>
								</div>
								<Switch
									outlined
									size="sm"
									id="push_notification"
									name="push_notification"
									className="text-primary [--knob-bg:var(--color-white)] bg-muted/60"
									aria-label="push_notification"
								/>
							</div>
							<div className="flex items-center justify-between">
								<div>
									<Label htmlFor="marketing_email">Marketing Emails</Label>
									<p className="text-xs text-muted-foreground">
										Receive promotional emails and updates
									</p>
								</div>
								<Switch
									outlined
									size="sm"
									id="marketing_email"
									name="marketing_email"
									className="text-primary [--knob-bg:var(--color-white)] bg-muted/60"
									aria-label="marketing_email"
								/>
							</div>
						</div>
					</div>

					<div className="space-y-4">
						<h3 className="font-medium text-title-foreground  border-b border-border pb-2">
							Privacy Settings
						</h3>
						<div className="space-y-4">
							<div className="flex flex-col space-y-2">
								<span className="text-sm text-foreground">
									Profile Visibility
								</span>
								<div className="max-w-xs">
									<Select
										aria-label="Select"
										placeholder="Select…"
										className="w-full"
									>
										<SelectTrigger />
										<SelectContent>
											<SelectItem id="Public" textValue="Public">
												Public
											</SelectItem>
											<SelectItem id="Friends Only" textValue="Friends Only">
												Friends Only
											</SelectItem>
											<SelectItem id="Private" textValue="Private">
												Private
											</SelectItem>
										</SelectContent>
									</Select>
								</div>
							</div>
							<div className="flex items-center">
								<Checkbox id="allow_search" defaultSelected>
									Allow search engines to index my profile
								</Checkbox>
							</div>
							<div className="flex items-center">
								<Checkbox id="show_presence">
									Show my online status to other users
								</Checkbox>
							</div>
						</div>
					</div>

					<div className="flex justify-end gap-2.5 pt-6 border-t border-border">
						<Button type="button" variant="outline">
							Cancel
						</Button>
						<Button type="submit">Save Changes</Button>
					</div>
				</form>
			</div>
		</div>
	);
};
