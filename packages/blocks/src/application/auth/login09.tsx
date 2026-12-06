import { useState } from "react";
import { Button } from "@/components/jk/button";
import { Checkbox } from "@/components/jk/checkbox";
import { Input, Label } from "@/components/jk/input";
import { Link } from "@/components/jk/link";

export const Login09 = () => {
	const [reveal, setReveal] = useState(false);
	return (
		<main className="grid min-h-svh bg-background lg:grid-cols-2">
			<div className="flex flex-col px-6 py-7 sm:px-10">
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

				<div className="flex flex-1 items-center justify-center py-10">
					<div className="flex w-full max-w-85 flex-col gap-5">
						<div className="space-y-1">
							<h1 className="text-xl font-semibold tracking-tight text-title-foreground">
								Welcome back
							</h1>
							<p className="text-sm text-muted-foreground">
								Sign in to pick up where you left off.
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
								<svg
									aria-hidden="true"
									viewBox="0 0 24 24"
									fill="currentColor"
									className="size-3.5"
								>
									<path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
								</svg>
								GitHub
							</Button>
						</div>

						<div className="flex items-center gap-3 text-xs text-muted-foreground">
							<span className="h-px flex-1 bg-border"></span>or with email
							<span className="h-px flex-1 bg-border"></span>
						</div>

						<form
							className="flex flex-col gap-3.5"
							onSubmit={(e) => e.preventDefault()}
						>
							<Input
								type="email"
								id="login04-email"
								label="Email"
								placeholder="you@company.com"
								autoComplete="email"
							/>
							<div className="flex flex-col gap-2">
								<div className="flex items-center justify-between">
									<Label htmlFor="login04-password">Password</Label>
									<Link href="/" className="text-sm text-primary">
										Forgot?
									</Link>
								</div>
								<div className="relative">
									<Input
										type={reveal ? "text" : "password"}
										id="login04-password"
										placeholder="••••••••"
										autoComplete="current-password"
										className="pe-9"
									/>
									<button
										type="button"
										onClick={() => setReveal(!reveal)}
										aria-label={reveal ? "Hide password" : "Show password"}
										className="absolute end-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:text-title-foreground"
									>
										<span
											aria-hidden="true"
											className={`iconify size-4 ${reveal ? "ph--eye-slash" : "ph--eye"}`}
										></span>
									</button>
								</div>
							</div>
							<Checkbox id="login04-remember" defaultSelected>
								Keep me signed in for 30 days
							</Checkbox>
							<Button type="submit" className="h-9 w-full justify-center">
								Sign in
							</Button>
						</form>

						<p className="text-sm text-muted-foreground">
							No account yet?{" "}
							<Link href="/" className="font-medium text-primary">
								Start free
							</Link>
						</p>
					</div>
				</div>

				<div className="flex items-center justify-between gap-4 text-xs text-muted-foreground">
					<span>&copy; {new Date().getFullYear()} Acme Inc.</span>
					<nav className="flex gap-4">
						<a href="/" className="hover:text-title-foreground">
							Privacy
						</a>
						<a href="/" className="hover:text-title-foreground">
							Terms
						</a>
						<a href="/" className="hover:text-title-foreground">
							Status
						</a>
					</nav>
				</div>
			</div>

			<div className="hidden p-3.5 lg:flex">
				<div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[calc(var(--radius-ui)*2)] bg-zinc-950 p-9 text-zinc-300">
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(-315deg,rgb(255_255_255/0.05)_0,rgb(255_255_255/0.05)_1px,transparent_0,transparent_50%)] bg-size-[12px_12px] opacity-60"
					></div>

					<div className="relative w-full max-w-82 self-end rounded-[calc(var(--radius-ui)*1.5)] border border-zinc-800 bg-zinc-900 p-4 shadow-2xl shadow-black/50">
						<div className="flex justify-between text-xs text-zinc-400">
							<span>Monthly revenue</span>
							<span className="text-emerald-400">+18.2%</span>
						</div>
						<p className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50">
							$48,290
						</p>
						<div
							aria-hidden="true"
							className="mt-3 flex h-16 items-end gap-1.5"
						>
							<i className="h-[30%] flex-1 rounded-sm bg-zinc-700"></i>
							<i className="h-[45%] flex-1 rounded-sm bg-zinc-700"></i>
							<i className="h-[38%] flex-1 rounded-sm bg-zinc-700"></i>
							<i className="h-[60%] flex-1 rounded-sm bg-zinc-700"></i>
							<i className="h-[52%] flex-1 rounded-sm bg-zinc-700"></i>
							<i className="h-[74%] flex-1 rounded-sm bg-primary"></i>
							<i className="h-[88%] flex-1 rounded-sm bg-primary/70"></i>
						</div>
					</div>

					<figure className="relative max-w-100 space-y-5">
						<blockquote className="text-lg/relaxed font-medium tracking-tight text-zinc-50">
							“We moved our whole back-office to Acme in a week. The team
							stopped asking where things are.”
						</blockquote>
						<figcaption className="flex items-center gap-2.5 text-sm">
							<span
								aria-hidden="true"
								className="size-8 rounded-full bg-linear-to-br from-indigo-300 to-indigo-600"
							></span>
							<span className="flex flex-col">
								<b className="font-semibold text-zinc-50">Maya Laurent</b>
								<span className="text-zinc-400">Head of Ops, Northwind</span>
							</span>
						</figcaption>
						<div className="flex gap-6 border-t border-zinc-800 pt-5 text-sm font-semibold text-zinc-500">
							<span>Northwind</span>
							<span>Globex</span>
							<span>Umbrella</span>
							<span>Initech</span>
						</div>
					</figure>
				</div>
			</div>
		</main>
	);
};
