import { useState } from "react";
import { ToggleButton } from "react-aria-components/ToggleButton";
import { Button } from "@/components/jk/button";
import { Checkbox } from "@/components/jk/checkbox";
import { Input, Label } from "@/components/jk/input";
import { Link } from "@/components/jk/link";
import { cx } from "@/lib/utils";

export const Signup05 = () => {
	const [password, setPassword] = useState("");
	const [reveal, setReveal] = useState(false);
	const rules = [
		{ label: "8+ characters", ok: password.length >= 8 },
		{ label: "A number", ok: /\d/.test(password) },
		{
			label: "Upper & lower case",
			ok: /[a-z]/.test(password) && /[A-Z]/.test(password),
		},
		{ label: "A symbol", ok: /[^A-Za-z0-9]/.test(password) },
	];
	const score = rules.filter((rule) => rule.ok).length;
	return (
		<main className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-10 dark:bg-background">
			<div className="flex w-full max-w-105 flex-col gap-4.5">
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

				<form
					className="flex flex-col gap-4.5 rounded-[calc(var(--radius-ui)*1.75)] border border-border bg-background p-5.5 shadow-xs"
					onSubmit={(e) => e.preventDefault()}
				>
					<ol
						aria-label="Progress"
						className="flex items-center gap-2.5 text-xs font-medium"
					>
						<li
							aria-current="step"
							className="flex items-center gap-2 text-title-foreground"
						>
							<span className="flex size-5 items-center justify-center rounded-full bg-primary text-[11px] text-primary-foreground">
								1
							</span>
							Account
						</li>
						<li aria-hidden="true" className="h-px flex-1 bg-border"></li>
						<li className="flex items-center gap-2 text-muted-foreground">
							<span className="flex size-5 items-center justify-center rounded-full border border-border-strong text-[11px]">
								2
							</span>
							Workspace
						</li>
						<li aria-hidden="true" className="h-px flex-1 bg-border"></li>
						<li className="flex items-center gap-2 text-muted-foreground">
							<span className="flex size-5 items-center justify-center rounded-full border border-border-strong text-[11px]">
								3
							</span>
							Invite
						</li>
					</ol>

					<div className="space-y-1">
						<h1 className="text-lg font-semibold tracking-tight text-title-foreground">
							Create your account
						</h1>
						<p className="text-sm text-muted-foreground">
							Step 1 of 3 — takes under a minute.
						</p>
					</div>

					<div className="grid gap-3 sm:grid-cols-2">
						<Input
							id="signup05-first"
							label="First name"
							placeholder="Maya"
							autoComplete="given-name"
						/>
						<Input
							id="signup05-last"
							label="Last name"
							placeholder="Laurent"
							autoComplete="family-name"
						/>
					</div>
					<Input
						type="email"
						id="signup05-email"
						label="Work email"
						placeholder="maya@northwind.com"
						autoComplete="email"
					/>

					<div className="flex flex-col gap-2">
						<Label htmlFor="signup05-password">Password</Label>
						<div className="relative">
							<Input
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								type={reveal ? "text" : "password"}
								id="signup05-password"
								autoComplete="new-password"
								aria-describedby="signup05-rules"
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
						<div aria-hidden="true" className="mt-0.5 flex gap-1">
							{[1, 2, 3, 4].map((index) => (
								<i
									key={index}
									className={cx(
										"h-1 flex-1 rounded-full transition-colors duration-200",
										index > score
											? "bg-border"
											: score >= 3
												? "bg-success"
												: score === 2
													? "bg-warning"
													: "bg-destructive",
									)}
								></i>
							))}
						</div>
						<ul
							id="signup05-rules"
							className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs"
						>
							{rules.map((rule) => (
								<li
									key={rule.label}
									className={cx(
										"flex items-center gap-1.5 transition-colors",
										rule.ok ? "text-success" : "text-muted-foreground",
									)}
								>
									<span
										aria-hidden="true"
										className={cx(
											"iconify size-3.5",
											rule.ok ? "ph--check-circle-fill" : "ph--circle",
										)}
									></span>
									<span>{rule.label}</span>
								</li>
							))}
						</ul>
					</div>

					<Checkbox id="signup05-terms">
						I agree to the Terms and Privacy Policy
					</Checkbox>
					<Button type="submit" className="h-9 w-full justify-center gap-2">
						Continue
						<span
							aria-hidden="true"
							className="iconify ph--arrow-right size-4"
						></span>
					</Button>
				</form>
			</div>
		</main>
	);
};
