import { useState } from "react";
import { ToggleButton } from "react-aria-components/ToggleButton";
import { Button } from "@/components/jk/button";
import { Input, InputGroup, InputTrailing, Label } from "@/components/jk/input";
import { Link } from "@/components/jk/link";
import { Separator } from "@/components/jk/separator";

export const Login05 = () => {
	const [reveal, setReveal] = useState(false);
	return (
		<main className="grid min-h-dvh lg:grid-cols-2">
			<section className="hidden lg:flex flex-col justify-between bg-surface-background border-r border-border px-14 py-12">
				<div className="flex items-center gap-x-3 font-semibold text-foreground">
					<span className="size-9 bg-title-foreground text-background rounded-lg d-flex-place-center">
						<svg
							aria-hidden="true"
							width="488"
							height="488"
							className="size-7"
							viewBox="0 0 488 488"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<g clipPath="url(#clip0_13_164)">
								<path
									d="M71.5342 71L416.602 416.068V416.068C321.314 511.356 166.822 511.356 71.5342 416.068V416.068C-23.7537 320.78 -23.7537 166.288 71.5342 71V71Z"
									fill="currentColor"
								/>
								<path
									d="M483.659 249.5C483.659 274.629 436.788 344.5 411.659 344.5C386.53 344.5 392.659 274.629 392.659 249.5C392.659 224.371 413.03 204 438.159 204C463.288 204 483.659 224.371 483.659 249.5Z"
									fill="currentColor"
								/>
								<circle
									cx="243.429"
									cy="243.759"
									r="110"
									transform="rotate(48.3973 243.429 243.759)"
									fill="currentColor"
									stroke="white"
									strokeWidth="80"
									className="stroke-primary"
								/>
								<path
									d="M309 71C309 96.129 212.629 101 187.5 101C162.371 101 142 80.629 142 55.5C142 30.371 162.371 10 187.5 10C212.629 10 309 45.871 309 71Z"
									fill="currentColor"
								/>
								<path
									d="M417 101.5C417 126.629 415.129 215.5 390 215.5C364.871 215.5 326 126.629 326 101.5C326 76.371 346.371 56 371.5 56C396.629 56 417 76.371 417 101.5Z"
									fill="currentColor"
								/>
							</g>
							<defs>
								<clipPath id="clip0_13_164">
									<rect
										width="488"
										height="488"
										fill="currentColor"
										className="text-background"
									/>
								</clipPath>
							</defs>
						</svg>
					</span>
					Unoforge
				</div>

				<div>
					<h1 className="text-4xl font-semibold tracking-tight leading-tight text-foreground">
						Ship faster with a design system built for teams
					</h1>
					<ul className="mt-8 space-y-3">
						{[
							"Production-ready components on React Aria",
							"One command to install, no configuration",
							"Dark mode and themes built in",
						].map((point) => (
							<li
								key={point}
								className="flex items-center gap-2.5 text-sm text-muted-foreground"
							>
								<span className="size-5 border border-border bg-muted/60 text-foreground d-flex-place-center rounded-full">
									<span
										aria-hidden="true"
										className="iconify ph--check size-3"
									/>
								</span>
								{point}
							</li>
						))}
					</ul>
				</div>

				<div className="rounded-lg border border-border bg-background p-5">
					<p className="text-sm leading-relaxed text-muted-foreground">
						&ldquo;jk-board cut our build time in half. Everything feels
						considered, nothing fights you.&rdquo;
					</p>
					<div className="flex items-center gap-3 mt-4">
						<img
							src="https://avatars.githubusercontent.com/u/59884686?v=4"
							alt=""
							width="200"
							height="200"
							className="size-9 rounded-full"
						/>
						<div>
							<p className="text-sm font-medium text-foreground">Johnkat MJ</p>
							<p className="text-xs text-muted-foreground">
								Software Developer
							</p>
						</div>
					</div>
				</div>
			</section>

			<section className="flex flex-col items-center justify-center px-4 sm:px-10 py-10">
				<div className="w-full max-w-sm">
					<div className="lg:hidden size-11 bg-title-foreground text-background rounded-xl flex items-center justify-center mb-6">
						<svg
							aria-hidden="true"
							width="488"
							height="488"
							className="size-7"
							viewBox="0 0 488 488"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<g clipPath="url(#clip0_13_164)">
								<path
									d="M71.5342 71L416.602 416.068V416.068C321.314 511.356 166.822 511.356 71.5342 416.068V416.068C-23.7537 320.78 -23.7537 166.288 71.5342 71V71Z"
									fill="currentColor"
								/>
								<path
									d="M483.659 249.5C483.659 274.629 436.788 344.5 411.659 344.5C386.53 344.5 392.659 274.629 392.659 249.5C392.659 224.371 413.03 204 438.159 204C463.288 204 483.659 224.371 483.659 249.5Z"
									fill="currentColor"
								/>
								<circle
									cx="243.429"
									cy="243.759"
									r="110"
									transform="rotate(48.3973 243.429 243.759)"
									fill="currentColor"
									stroke="white"
									strokeWidth="80"
									className="stroke-primary"
								/>
								<path
									d="M309 71C309 96.129 212.629 101 187.5 101C162.371 101 142 80.629 142 55.5C142 30.371 162.371 10 187.5 10C212.629 10 309 45.871 309 71Z"
									fill="currentColor"
								/>
								<path
									d="M417 101.5C417 126.629 415.129 215.5 390 215.5C364.871 215.5 326 126.629 326 101.5C326 76.371 346.371 56 371.5 56C396.629 56 417 76.371 417 101.5Z"
									fill="currentColor"
								/>
							</g>
							<defs>
								<clipPath id="clip0_13_164">
									<rect
										width="488"
										height="488"
										fill="currentColor"
										className="text-background"
									/>
								</clipPath>
							</defs>
						</svg>
					</div>

					<h2 className="text-2xl font-semibold tracking-tight text-foreground">
						Sign in to Unoforge
					</h2>
					<p className="text-sm text-muted-foreground mt-1.5">
						Use your work or personal account to continue
					</p>

					<form className="space-y-4 mt-8">
						<Input
							type="email"
							id="email"
							label="Email address"
							placeholder="you@company.com"
						/>
						<div className="space-y-2">
							<Label htmlFor="login-password">Password</Label>
							<InputGroup>
								<Input
									id="login-password"
									variant="unstyled"
									type={reveal ? "text" : "password"}
									placeholder="Enter your password"
									className="pl-2.5 pe-11"
								/>
								<InputTrailing absolute clickable className="text-foreground">
									<ToggleButton
										isSelected={reveal}
										onChange={setReveal}
										aria-label="Show password"
										className="flex cursor-pointer items-center rounded-sm outline-hidden data-focus-visible:ring-2 data-focus-visible:ring-ring"
									>
										<span
											aria-hidden="true"
											className={`iconify text-muted-foreground/80 ${reveal ? "ph--eye-slash" : "ph--eye"}`}
										/>
									</ToggleButton>
								</InputTrailing>
							</InputGroup>
						</div>
						<div className="flex items-center justify-end">
							<Link href="#" className="text-sm text-primary font-medium">
								Forgot password?
							</Link>
						</div>
						<Button type="submit" className="w-full justify-center">
							Sign in
						</Button>
					</form>

					<Separator
						labelPlacement="middle"
						label="Or continue with"
						className="before:bg-muted my-7"
						labelClass="px-3 bg-background text-foreground relative"
					/>

					<div className="grid grid-cols-2 gap-3">
						<Button variant="outline" className="justify-center">
							<span className="iconify ph--google-logo mr-2" />
							Google
						</Button>
						<Button variant="outline" className="justify-center">
							<span className="iconify ph--github-logo mr-2" />
							GitHub
						</Button>
					</div>

					<p className="text-center text-sm text-muted-foreground mt-8">
						New to Unoforge?{" "}
						<Link href="#" className="font-medium text-primary">
							Create an account
						</Link>
					</p>
				</div>
			</section>
		</main>
	);
};
