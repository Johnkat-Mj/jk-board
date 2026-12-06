import { useState } from "react";
import { ToggleButton } from "react-aria-components/ToggleButton";
import { Button } from "@/components/jk/button";
import { Input, Label } from "@/components/jk/input";
import { Link } from "@/components/jk/link";
import { ToggleGroup, ToggleGroupItem } from "@/components/jk/toggle-group";

export const Login08 = () => {
	const [method, setMethod] = useState<"link" | "password">("link");
	const [reveal, setReveal] = useState(false);
	return (
		<main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-muted/40 px-4 py-10 dark:bg-background">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-border-strong)_1px,transparent_1px)] bg-size-[16px_16px] mask-[radial-gradient(ellipse_55%_60%_at_50%_45%,#000_20%,transparent_75%)]"
			></div>

			<div className="relative flex w-full max-w-85 flex-col gap-6">
				<div className="flex flex-col items-center gap-3.5 text-center">
					<a
						href="/"
						aria-label="Acme home"
						className="flex size-9 items-center justify-center rounded-ui bg-primary text-primary-foreground"
					>
						<span
							aria-hidden="true"
							className="iconify ph--stack-bold size-4.5"
						></span>
						<span className="sr-only">Acme home</span>
					</a>
					<div className="space-y-1">
						<h1 className="text-xl font-semibold tracking-tight text-title-foreground">
							Sign in to Acme
						</h1>
						<p className="text-sm text-muted-foreground">
							{method === "link"
								? "We'll email you a link — no password to remember."
								: "Use the password you set for your account."}
						</p>
					</div>
				</div>

				<ToggleGroup
					aria-label="Sign-in method"
					appearance="segmented"
					selectedKeys={[method]}
					onSelectionChange={(keys) => {
						const next = [...keys][0];
						if (next) setMethod(next as "link" | "password");
					}}
					disallowEmptySelection
					className="grid w-full grid-cols-2 rounded-ui border border-border p-0.75"
				>
					<ToggleGroupItem
						id="link"
						className="h-7.5 gap-1.5 rounded-[calc(var(--radius-ui)-3px)] font-medium"
					>
						<span
							aria-hidden="true"
							className="iconify ph--envelope-simple size-3.5"
						></span>
						Email link
					</ToggleGroupItem>
					<ToggleGroupItem
						id="password"
						className="h-7.5 gap-1.5 rounded-[calc(var(--radius-ui)-3px)] font-medium"
					>
						<span
							aria-hidden="true"
							className="iconify ph--lock-simple size-3.5"
						></span>
						Password
					</ToggleGroupItem>
				</ToggleGroup>

				<form
					className="flex flex-col gap-3"
					onSubmit={(e) => e.preventDefault()}
				>
					<Input
						type="email"
						id="login03-email"
						label="Work email"
						placeholder="you@company.com"
						autoComplete="email"
					/>
					<div hidden={method !== "password"} className="flex flex-col gap-2">
						<div className="flex items-center justify-between">
							<Label htmlFor="login03-password">Password</Label>
							<Link href="/" className="text-sm text-primary">
								Forgot?
							</Link>
						</div>
						<div className="relative">
							<Input
								type={reveal ? "text" : "password"}
								id="login03-password"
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
					<Button type="submit" className="h-9 w-full justify-center gap-2">
						<span>{method === "link" ? "Continue with email" : "Sign in"}</span>
						<span
							aria-hidden="true"
							className="iconify ph--arrow-right size-4"
						></span>
					</Button>
				</form>

				<div className="flex items-center gap-3 text-xs text-muted-foreground">
					<span className="h-px flex-1 bg-border"></span>or
					<span className="h-px flex-1 bg-border"></span>
				</div>

				<div className="flex flex-col gap-2.5">
					<div className="grid grid-cols-4 gap-2">
						<Button
							variant="outline"
							className="h-9 justify-center bg-background"
							aria-label="Continue with Google"
						>
							<svg aria-hidden="true" viewBox="0 0 256 262" className="size-4">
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
						</Button>
						<Button
							variant="outline"
							className="h-9 justify-center bg-background"
							aria-label="Continue with GitHub"
						>
							<svg
								aria-hidden="true"
								viewBox="0 0 24 24"
								fill="currentColor"
								className="size-4 text-title-foreground"
							>
								<path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
							</svg>
						</Button>
						<Button
							variant="outline"
							className="h-9 justify-center bg-background"
							aria-label="Continue with Apple"
						>
							<svg
								aria-hidden="true"
								viewBox="0 0 24 24"
								fill="currentColor"
								className="size-4 text-title-foreground"
							>
								<path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.19-1.73-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.6 2.25 2.75 2.21 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.88.69 1.19-.02 1.94-1.08 2.67-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.32-.89-2.34-3.53ZM14.17 6.13c.61-.74 1.02-1.76.91-2.78-.88.04-1.94.59-2.57 1.32-.56.65-1.06 1.69-.93 2.69.98.08 1.98-.5 2.59-1.23Z" />
							</svg>
						</Button>
						<Button
							variant="outline"
							className="h-9 justify-center bg-background"
							aria-label="Continue with Microsoft"
						>
							<span
								aria-hidden="true"
								className="grid size-3.5 grid-cols-2 gap-px"
							>
								<i className="bg-[#f35325]"></i>
								<i className="bg-[#81bc06]"></i>
								<i className="bg-[#05a6f0]"></i>
								<i className="bg-[#ffba08]"></i>
							</span>
						</Button>
					</div>
					<Button
						variant="outline"
						className="h-9 w-full justify-center gap-2 bg-background text-title-foreground"
					>
						<span
							aria-hidden="true"
							className="iconify ph--fingerprint size-4"
						></span>
						Sign in with a passkey
					</Button>
				</div>

				<p className="text-center text-xs/relaxed text-muted-foreground">
					By continuing you agree to the{" "}
					<Link href="/" className="text-primary">
						Terms
					</Link>{" "}
					and{" "}
					<Link href="/" className="text-primary">
						Privacy Policy
					</Link>
					.<br />
					New here?{" "}
					<Link href="/" className="font-medium text-primary">
						Create an account
					</Link>
				</p>
			</div>
		</main>
	);
};
