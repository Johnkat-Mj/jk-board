// TODO(port): unmapped: ui.otp, ui.otp.input
import { Button } from "@/components/jk/button";
import {
	InputOTP,
	InputOTPControl,
	InputOTPGroup,
	InputOTPSeparator,
	InputOTPSlot,
} from "@/components/jk/input-otp";
import { Link } from "@/components/jk/link";

export const Otp03 = () => {
	return (
		<main className="min-h-dvh d-flex-place-center px-4 sm:px-10 lg:px-0 py-6">
			<div className="mx-auto max-w-md w-full bg-surface border border-border ui-card [--card-radius:var(--radius-lg)] [--card-padding:--spacing(1)]">
				<div className="bg-background shadow p-6 sm:p-8 flex flex-col inner-radius">
					<div className="text-center mb-8">
						<div className="size-12 bg-primary text-white text-xl rounded-xl flex items-center justify-center mx-auto mb-4">
							<span className="iconify ph--speedometer"></span>
						</div>
						<h2 className="text-2xl font-semibold text-title-foreground ">
							Confirm your email
						</h2>
						<p className="text-muted-foreground mt-1">
							We sent a 6-digit code to your email address
						</p>
					</div>

					<form className="space-y-4" id="login-form">
						<InputOTP containerClassName="w-full" maxLength={6}>
							<InputOTPControl>
								<InputOTPGroup className="flex-1">
									{[...Array(3)].map((_, i) => (
										<InputOTPSlot
											// biome-ignore lint/suspicious/noArrayIndexKey: liste de longueur fixe, jamais reordonnee
											key={i + 0}
											className="size-10 flex-1"
											index={i + 0}
										/>
									))}
								</InputOTPGroup>
								<InputOTPSeparator />
								<InputOTPGroup className="flex-1">
									{[...Array(3)].map((_, i) => (
										<InputOTPSlot
											// biome-ignore lint/suspicious/noArrayIndexKey: liste de longueur fixe, jamais reordonnee
											key={i + 3}
											className="size-10 flex-1"
											index={i + 3}
										/>
									))}
								</InputOTPGroup>
							</InputOTPControl>
						</InputOTP>

						<p className="text-sm text-muted-foreground">
							Didn't receive the code?{" "}
							<Link href="/" underlined className="text-primary">
								Resend
							</Link>
						</p>
						<Button className="w-full justify-center">Continue</Button>
					</form>

					<div className="text-center mt-6">
						<p className="text-sm text-muted-foreground">
							Don't have an account?{" "}
							<Link href="/" className="font-medium text-primary ml-1">
								Sign up
							</Link>
						</p>
					</div>
				</div>
			</div>
		</main>
	);
};
