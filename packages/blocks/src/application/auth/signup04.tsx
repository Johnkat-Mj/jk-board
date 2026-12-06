import { Button } from "@/components/jk/button";
import { Input } from "@/components/jk/input";
import { Link } from "@/components/jk/link";
import { Separator } from "@/components/jk/separator";

export const Signup04 = () => {
	return (
		<main className="flex min-h-dvh justify-center items-center px-4 sm:px-10 lg:px-0 py-4">
			<div className="max-w-lg w-full bg-surface border border-border ui-card [--card-radius:var(--radius-lg)] [--card-padding:--spacing(1)]">
				<div className="bg-background shadow p-6 sm:p-8 flex flex-col inner-radius">
					<div className="size-12 bg-primary text-white text-xl rounded-xl flex items-center justify-center mx-auto mb-4">
						<span className="iconify ph--speedometer"></span>
					</div>
					<div className="text-center">
						<h1 className="text-title-foreground  mb-1 text-xl font-semibold">
							Create your account
						</h1>
						<p className="text-sm text-muted-foreground">
							Fill in your details to get started
						</p>
					</div>
					<Separator className="my-8 border-border-strong/60" />
					<div className="flex flex-col gap-4">
						<div className="grid grid-cols-2 gap-4">
							<Input type="text" placeholder="John" label="First Name" />
							<Input type="text" placeholder="Doe" label="Last Name" />
						</div>
						<Input
							type="email"
							placeholder="johndoe@example.com"
							label="Email"
						/>
						<Input
							type="password"
							placeholder="••••••••"
							label="Create Password"
						/>
						<Input
							type="password"
							placeholder="••••••••"
							label="Confirm Password"
						/>
						<div className="text-xs text-muted-foreground -mt-2">
							Use 8 or more characters with a mix of letters, numbers & symbols
						</div>
						<Button className="justify-center w-full mt-2">
							Create Account
						</Button>
					</div>

					<div className="text-center mt-6">
						<p className="text-sm text-muted-foreground">
							Already have an account?{" "}
							<Link href="/" className="font-medium text-primary ml-1">
								Login
							</Link>
						</p>
					</div>
				</div>
			</div>
		</main>
	);
};
