import { Button } from "@/components/jk/button";
import { Input, Label } from "@/components/jk/input";
import { Link } from "@/components/jk/link";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "@/components/jk/select";

const perks = [
	"Unlimited projects and members",
	"Automations and approval flows",
	"Audit log and role-based access",
	"Priority support from week one",
];

export const Signup06 = () => {
	return (
		<main className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-10 dark:bg-background">
			<div className="grid w-full max-w-205 overflow-hidden rounded-[calc(var(--radius-ui)*2)] border border-border bg-background shadow-xs md:grid-cols-[1.15fr_1fr]">
				<form
					className="flex flex-col gap-4 p-6 sm:p-8"
					onSubmit={(e) => e.preventDefault()}
				>
					<a
						href="/"
						className="flex items-center gap-2.5 self-start text-sm font-semibold text-title-foreground"
					>
						<span className="flex size-7 items-center justify-center rounded-ui bg-primary text-primary-foreground">
							<span
								aria-hidden="true"
								className="iconify ph--stack-bold size-4"
							></span>
						</span>
						Acme
					</a>
					<div className="mt-1 space-y-1">
						<h1 className="text-xl font-semibold tracking-tight text-title-foreground">
							Start your 14-day trial
						</h1>
						<p className="text-sm text-muted-foreground">
							Full access to every feature. Cancel anytime.
						</p>
					</div>

					<div className="grid grid-cols-2 gap-2">
						<Button
							variant="outline"
							className="h-9 justify-center gap-2 bg-background text-title-foreground"
						>
							<svg
								aria-hidden="true"
								viewBox="0 0 256 262"
								className="size-3.5"
							>
								<path
									fill="#4285f4"
									d="M255.9 133.5c0-10.7-.9-18.6-2.8-26.7H130.6v48.4h71.9c-1.5 12-9.3 30.2-26.7 42.4l-.2 1.6 38.8 30 2.7.3c24.6-22.8 38.8-56.3 38.8-96"
								/>
								<path
									fill="#34a853"
									d="M130.6 261.1c35.2 0 64.8-11.6 86.4-31.6l-41.2-31.9c-11 7.7-25.8 13.1-45.2 13.1-34.5 0-63.8-22.8-74.3-54.3l-1.5.1-40.3 31.2-.5 1.5c21.4 42.6 65.5 71.9 116.6 71.9"
								/>
								<path
									fill="#fbbc05"
									d="M56.3 156.4c-2.8-8.1-4.4-16.8-4.4-25.8s1.6-17.7 4.2-25.8l-.1-1.7-40.8-31.7-1.3.6C5.1 89.6 0 109.5 0 130.6s5.1 40.9 13.9 58.6z"
								/>
								<path
									fill="#eb4335"
									d="M130.6 50.5c24.5 0 41 10.6 50.5 19.4l36.8-36C195.2 12.9 165.8 0 130.6 0 79.5 0 35.4 29.3 13.9 71.9l42.2 32.8c10.6-31.5 39.9-54.2 74.5-54.2"
								/>
							</svg>
							Google
						</Button>
						<Button
							variant="outline"
							className="h-9 justify-center gap-2 bg-background text-title-foreground"
						>
							<span
								aria-hidden="true"
								className="grid size-3.25 grid-cols-2 gap-px"
							>
								<i className="bg-[#f35325]"></i>
								<i className="bg-[#81bc06]"></i>
								<i className="bg-[#05a6f0]"></i>
								<i className="bg-[#ffba08]"></i>
							</span>
							Microsoft
						</Button>
					</div>

					<div className="flex items-center gap-3 text-xs text-muted-foreground">
						<span className="h-px flex-1 bg-border"></span>or
						<span className="h-px flex-1 bg-border"></span>
					</div>

					<Input
						id="signup03-name"
						label="Full name"
						placeholder="Maya Laurent"
						autoComplete="name"
					/>
					<Input
						type="email"
						id="signup03-email"
						label="Work email"
						placeholder="maya@northwind.com"
						autoComplete="email"
					/>
					<div className="flex flex-col space-y-2 ">
						<Label>Team size</Label>
						<Select
							aria-label="Team size"
							placeholder="Select…"
							className="w-full"
						>
							<SelectTrigger />
							<SelectContent>
								<SelectItem id="1 – 10 people" textValue="1 – 10 people">
									1 – 10 people
								</SelectItem>
								<SelectItem id="11 – 50 people" textValue="11 – 50 people">
									11 – 50 people
								</SelectItem>
								<SelectItem id="51 – 200 people" textValue="51 – 200 people">
									51 – 200 people
								</SelectItem>
								<SelectItem id="200+ people" textValue="200+ people">
									200+ people
								</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<Button type="submit" className="h-9 w-full justify-center">
						Start free trial
					</Button>
					<p className="text-xs text-muted-foreground">
						Already using Acme?{" "}
						<Link href="/" className="font-medium text-primary">
							Sign in
						</Link>
					</p>
				</form>

				<aside className="flex flex-col gap-4.5 border-t border-border bg-muted/40 p-6 sm:p-8 md:border-t-0 md:border-s">
					<span className="self-start rounded-md bg-primary/10 px-2 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-primary dark:bg-primary/20 dark:text-[color-mix(in_oklab,var(--primary)_45%,white)]">
						Pro trial
					</span>
					<p className="flex items-baseline gap-2">
						<span className="text-3xl font-semibold tracking-tight text-title-foreground">
							$0
						</span>
						<span className="text-sm text-muted-foreground">
							for 14 days, then $24/seat
						</span>
					</p>
					<ul className="flex flex-col gap-2.5 text-sm text-foreground">
						{perks.map((perk) => (
							<li key={perk} className="flex gap-2.5">
								<span
									aria-hidden="true"
									className="iconify ph--check-circle mt-0.5 size-4 shrink-0 text-primary"
								></span>
								{perk}
							</li>
						))}
					</ul>
					<p className="mt-auto flex items-center gap-2.5 rounded-ui border border-border bg-background p-3 text-xs/relaxed text-foreground">
						<span
							aria-hidden="true"
							className="iconify ph--shield-check size-4 shrink-0 text-success"
						></span>
						No credit card required. We remind you 3 days before the trial ends.
					</p>
				</aside>
			</div>
		</main>
	);
};
