import { useState } from "react";
import { ToggleButton } from "react-aria-components/ToggleButton";
import { Button } from "@/components/jk/button";
import { Input, Label } from "@/components/jk/input";
import { Link } from "@/components/jk/link";

const features = [
	{
		icon: "ph--lightning",
		title: "Live in minutes",
		text: "Import from CSV or connect your tools — your data is ready before lunch.",
	},
	{
		icon: "ph--users-three",
		title: "Built for teams",
		text: "Roles, approvals and an audit log, without the enterprise price tag.",
	},
	{
		icon: "ph--code",
		title: "API first",
		text: "Every action has an endpoint and a webhook. Automate the rest.",
	},
];

const stats = [
	{ value: "12k+", label: "teams" },
	{ value: "99.99%", label: "uptime" },
	{ value: "4.9/5", label: "on G2" },
];

export const Signup07 = () => {
	const [reveal, setReveal] = useState(false);
	return (
		<main className="grid min-h-svh bg-background lg:grid-cols-2">
			<div className="flex flex-col px-6 py-7 sm:px-10">
				<div className="flex items-center justify-between gap-4">
					<a
						href="/"
						className="flex items-center gap-2.5 text-sm font-semibold text-title-foreground"
					>
						<span className="flex size-7 items-center justify-center rounded-ui bg-primary text-primary-foreground">
							<span
								aria-hidden="true"
								className="iconify ph--stack-bold size-4"
							></span>
						</span>
						Acme
					</a>
					<span className="text-sm text-muted-foreground">
						Have an account?{" "}
						<Link href="/" className="font-medium text-primary">
							Sign in
						</Link>
					</span>
				</div>

				<div className="flex flex-1 items-center justify-center py-10">
					<form
						className="flex w-full max-w-90 flex-col gap-4"
						onSubmit={(e) => e.preventDefault()}
					>
						<div className="space-y-1">
							<h1 className="text-xl font-semibold tracking-tight text-title-foreground">
								Create your workspace
							</h1>
							<p className="text-sm text-muted-foreground">
								Free for teams up to 5. No card needed.
							</p>
						</div>

						<Button className="h-9 w-full justify-center gap-2">
							<svg
								aria-hidden="true"
								viewBox="0 0 24 24"
								fill="currentColor"
								className="size-4"
							>
								<path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
							</svg>
							Sign up with GitHub
						</Button>

						<div className="flex items-center gap-3 text-xs text-muted-foreground">
							<span className="h-px flex-1 bg-border"></span>or
							<span className="h-px flex-1 bg-border"></span>
						</div>

						<div className="grid gap-3 sm:grid-cols-2">
							<Input
								id="signup04-name"
								label="Name"
								placeholder="Maya Laurent"
								autoComplete="name"
							/>
							<Input
								id="signup04-company"
								label="Company"
								placeholder="Northwind"
								autoComplete="organization"
							/>
						</div>
						<Input
							type="email"
							id="signup04-email"
							label="Work email"
							placeholder="maya@northwind.com"
							autoComplete="email"
						/>
						<div className="flex flex-col gap-2">
							<Label htmlFor="signup04-password">Password</Label>
							<div className="relative">
								<Input
									type={reveal ? "text" : "password"}
									id="signup04-password"
									placeholder="At least 8 characters"
									autoComplete="new-password"
									className="pe-9"
								/>
								<ToggleButton
									isSelected={reveal}
									onChange={setReveal}
									aria-label="Show password"
									className="absolute end-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground outline-hidden data-focus-visible:ring-2 data-focus-visible:ring-ring data-hovered:text-title-foreground"
								>
									<span
										aria-hidden="true"
										className={`iconify size-4 ${reveal ? "ph--eye-slash" : "ph--eye"}`}
									></span>
								</ToggleButton>
							</div>
						</div>
						<Button type="submit" className="h-9 w-full justify-center gap-2">
							Create workspace
							<span
								aria-hidden="true"
								className="iconify ph--arrow-right size-4"
							></span>
						</Button>
						<p className="text-xs/relaxed text-muted-foreground">
							By signing up you agree to our{" "}
							<Link href="/" className="text-primary">
								Terms
							</Link>
							and{" "}
							<Link href="/" className="text-primary">
								Privacy Policy
							</Link>
							.
						</p>
					</form>
				</div>
			</div>

			<div className="hidden p-3.5 lg:flex">
				<div className="relative flex flex-1 flex-col justify-center gap-8 overflow-hidden rounded-[calc(var(--radius-ui)*2)] bg-linear-to-br from-primary to-[color-mix(in_oklab,var(--primary)_62%,black)] p-11">
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.07)_1px,transparent_1px)] bg-size-[36px_36px] mask-[radial-gradient(ellipse_80%_70%_at_80%_10%,#000,transparent_70%)]"
					></div>

					<h2 className="relative max-w-95 text-2xl/tight font-semibold tracking-tight text-white">
						Everything your team needs to ship, in one place.
					</h2>

					<ul className="relative flex max-w-100 flex-col gap-4.5">
						{features.map((feature) => (
							<li key={feature.title} className="flex gap-3">
								<span className="flex size-8 shrink-0 items-center justify-center rounded-ui bg-white/12 text-white">
									<span
										aria-hidden="true"
										className={`iconify ${feature.icon} size-4`}
									></span>
								</span>
								<span className="flex flex-col gap-0.5">
									<b className="text-sm font-semibold text-white">
										{feature.title}
									</b>
									<span className="text-sm/relaxed text-white/75">
										{feature.text}
									</span>
								</span>
							</li>
						))}
					</ul>

					<dl className="relative grid max-w-100 grid-cols-3 gap-px overflow-hidden rounded-ui bg-white/15">
						{stats.map((stat) => (
							<div
								key={stat.label}
								className="flex flex-col-reverse bg-black/25 px-3.5 py-3"
							>
								<dt className="text-xs text-white/70">{stat.label}</dt>
								<dd className="text-lg font-semibold text-white">
									{stat.value}
								</dd>
							</div>
						))}
					</dl>
				</div>
			</div>
		</main>
	);
};
