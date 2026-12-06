import { useState } from "react";
import { ToggleButton } from "react-aria-components/ToggleButton";
import { Button } from "@/components/jk/button";
import { Checkbox } from "@/components/jk/checkbox";
import { Input, Label } from "@/components/jk/input";
import { Link } from "@/components/jk/link";

export const Login10 = () => {
	const [reveal, setReveal] = useState(false);
	return (
		<main className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-10 dark:bg-background">
			<div className="w-full max-w-100 overflow-hidden rounded-[calc(var(--radius-ui)*1.75)] border border-border bg-background shadow-xs">
				<div className="flex items-center gap-3 border-b border-border bg-muted/40 px-5.5 py-4">
					<span
						aria-hidden="true"
						className="flex size-8.5 shrink-0 items-center justify-center rounded-ui bg-teal-700 text-sm font-semibold text-white"
					>
						N
					</span>
					<span className="flex min-w-0 flex-1 flex-col">
						<b className="truncate text-sm font-semibold text-title-foreground">
							Northwind Traders
						</b>
						<span className="truncate font-mono text-xs text-muted-foreground">
							northwind.acme.app
						</span>
					</span>
					<a
						href="/"
						className="flex items-center gap-0.5 text-sm text-muted-foreground hover:text-title-foreground"
					>
						Switch
						<span
							aria-hidden="true"
							className="iconify ph--caret-down size-3.5"
						></span>
					</a>
				</div>

				<form
					className="flex flex-col gap-4 px-5.5 py-6"
					onSubmit={(e) => e.preventDefault()}
				>
					<div className="space-y-1">
						<h1 className="text-lg font-semibold tracking-tight text-title-foreground">
							Sign in to your workspace
						</h1>
						<p className="text-sm text-muted-foreground">
							Use the email your team invited.
						</p>
					</div>

					<Input
						type="email"
						id="login05-email"
						label="Email"
						placeholder="you@northwind.com"
						autoComplete="email"
					/>
					<div className="flex flex-col gap-2">
						<Label htmlFor="login05-password">Password</Label>
						<div className="relative">
							<Input
								type={reveal ? "text" : "password"}
								id="login05-password"
								placeholder="••••••••"
								autoComplete="current-password"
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
					<div className="flex items-center justify-between gap-4">
						<Checkbox id="login05-remember">Remember me</Checkbox>
						<Link href="/" className="text-sm text-primary">
							Forgot password?
						</Link>
					</div>
					<Button type="submit" className="h-9 w-full justify-center">
						Sign in
					</Button>
				</form>

				<div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-border bg-muted/40 px-5.5 py-3.5">
					<span className="flex items-center gap-2 text-sm text-foreground">
						<span
							aria-hidden="true"
							className="iconify ph--shield-check size-4 text-muted-foreground"
						></span>
						Your company uses single sign-on?
					</span>
					<Link
						href="/"
						variant="outline"
						size="sm"
						className="bg-background text-title-foreground"
						asButton
					>
						Use SSO
					</Link>
				</div>
			</div>
		</main>
	);
};
