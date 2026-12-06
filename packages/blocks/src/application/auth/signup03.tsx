import { Button } from "@/components/jk/button";
import { Checkbox } from "@/components/jk/checkbox";
import { Input, InputGroup, InputTrailing, Label } from "@/components/jk/input";
import { Link } from "@/components/jk/link";
import { Separator } from "@/components/jk/separator";

export const Signup03 = () => {
	return (
		<main className="grid min-h-dvh lg:grid-cols-2">
			<section className="hidden lg:flex flex-col items-center justify-center bg-muted px-14">
				<div className="max-w-md">
					<span className="size-12 bg-title-foreground text-background rounded-xl d-flex-place-center mb-8">
						<svg
							aria-hidden="true"
							width="488"
							height="488"
							className="size-7"
							viewBox="0 0 488 488"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<circle
								cx="243.429"
								cy="243.759"
								r="110"
								transform="rotate(48.3973 243.429 243.759)"
								fill="currentColor"
								stroke="white"
								strokeWidth="80"
								className="stroke-background"
							/>
							<path
								d="M71.5342 71L416.602 416.068C321.314 511.356 166.822 511.356 71.5342 416.068C-23.7537 320.78 -23.7537 166.288 71.5342 71Z"
								fill="currentColor"
							/>
						</svg>
					</span>
					<h1 className="text-3xl font-semibold tracking-tight leading-tight text-foreground">
						Everything you need to run your product
					</h1>
					<p className="text-muted-foreground mt-4 leading-relaxed">
						Marketing sites, dashboards, docs, and forms — a single design
						system that keeps every surface consistent.
					</p>
					<ul className="mt-8 space-y-3">
						{[
							["ph--check", "Accessible components, keyboard complete"],
							["ph--palette", "Tokens, themes, and dark mode included"],
							["ph--lightning", "Zero-config install for any React stack"],
						].map(([icon, label]) => (
							<li
								key={label}
								className="flex items-center gap-3 text-sm text-foreground"
							>
								<span className="size-6 border border-border bg-muted/60 text-foreground d-flex-place-center rounded-lg">
									<span
										aria-hidden="true"
										className={`iconify ${icon} size-3.5`}
									/>
								</span>
								{label}
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className="flex flex-col items-center justify-center px-4 sm:px-10 py-10">
				<div className="w-full max-w-md">
					<div className="lg:hidden size-11 bg-title-foreground text-background rounded-xl flex items-center justify-center mb-6">
						<svg
							aria-hidden="true"
							width="488"
							height="488"
							className="size-6"
							viewBox="0 0 488 488"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<circle
								cx="243.429"
								cy="243.759"
								r="110"
								transform="rotate(48.3973 243.429 243.759)"
								fill="currentColor"
								stroke="white"
								strokeWidth="80"
								className="stroke-background"
							/>
						</svg>
					</div>

					<h2 className="text-2xl font-semibold tracking-tight text-foreground">
						Get started free
					</h2>
					<p className="text-sm text-muted-foreground mt-1.5">
						Create an account in less than two minutes
					</p>

					<form className="mt-8 space-y-4">
						<div className="grid grid-cols-2 gap-4">
							<Input type="text" placeholder="First name" label="First name" />
							<Input type="text" placeholder="Last name" label="Last name" />
						</div>
						<Input
							type="email"
							placeholder="you@company.com"
							label="Work email"
						/>
						<div className="flex flex-col space-y-2">
							<Label htmlFor="signup-password">Password</Label>
							<InputGroup>
								<Input
									id="signup-password"
									variant="unstyled"
									type="password"
									placeholder="At least 8 characters"
									className="pe-11 pl-2.5"
								/>
								<InputTrailing absolute clickable className="text-foreground">
									<button
										type="button"
										className="flex items-center cursor-pointer"
										aria-label="Show password"
									>
										<span className="iconify ph--eye text-muted-foreground/80" />
									</button>
								</InputTrailing>
							</InputGroup>
						</div>
						<div className="">
							<Checkbox id="marketing-emails">
								Send me product updates and occasional tips
							</Checkbox>
						</div>
						<Button className="justify-center w-full">
							Create free account
						</Button>
					</form>
					<Separator
						label="Or"
						labelPlacement="middle"
						labelClass="bg-background px-2 text-xs text-title-foreground relative"
						className="mt-4 before:bg-muted "
					/>

					<div className="grid grid-cols-2 gap-3 mt-5">
						<Button variant="outline" className="justify-center">
							<span className="iconify ph--google-logo mr-2" />
							Google
						</Button>
						<Button variant="outline" className="justify-center">
							<span className="iconify ph--github-logo mr-2" />
							GitHub
						</Button>
					</div>

					<p className="text-xs text-muted-foreground leading-relaxed mt-6">
						By creating an account you agree to our{" "}
						<Link href="#" className="text-primary font-medium">
							Terms
						</Link>{" "}
						and{" "}
						<Link href="#" className="text-primary font-medium">
							Privacy Policy
						</Link>
						.
					</p>
				</div>
			</section>
		</main>
	);
};
