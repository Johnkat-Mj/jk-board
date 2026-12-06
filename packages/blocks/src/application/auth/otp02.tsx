// TODO(port): unmapped: ui.otp, ui.otp.input
import { Button } from "@/components/jk/button";
import {
	InputOTP,
	InputOTPControl,
	InputOTPGroup,
	InputOTPSlot,
} from "@/components/jk/input-otp";
import { Link } from "@/components/jk/link";

export const Otp02 = () => {
	return (
		<main className="d-flex-place-center w-full h-max min-h-dvh px-6 py-12 ">
			<div className="max-w-md w-full block bg-background ring ring-border-card ui-card [--card-radius:var(--radius-ui)] [--card-padding:--spacing(1)] relative h-fit shadow-xl shadow-gray-950/10">
				<div className="p-10">
					<div>
						<h1 className="block text-title-foreground  text-xl font-semibold mb-1">
							Confirm your email
						</h1>
						<p className="text-muted-foreground text-sm font-normal my-0">
							We sent a 6-digit code to your email address
						</p>
					</div>
					<form className="mx-auto mt-8 space-y-6">
						<InputOTP containerClassName="w-full" maxLength={6}>
							<InputOTPControl>
								<InputOTPGroup className="flex-1">
									{[...Array(6)].map((_, i) => (
										<InputOTPSlot
											// biome-ignore lint/suspicious/noArrayIndexKey: liste de longueur fixe, jamais reordonnee
											key={i + 0}
											className="size-10 flex-1"
											index={i + 0}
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
				</div>
				<div className="block p-4 bg-muted/40 inner-radius">
					<p className="text-muted-foreground text-sm font-normal text-center">
						By clicking continue, you agree to our{" "}
						<Link href="/" underlined className="text-primary">
							Terms of Service
						</Link>{" "}
						and{" "}
						<Link href="/" underlined className="text-primary">
							Privacy Policy
						</Link>
						.
					</p>
				</div>
			</div>
		</main>
	);
};
