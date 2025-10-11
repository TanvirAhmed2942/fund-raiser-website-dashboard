"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
export default function VerifyEmail() {
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    // Simple form submission - just log the data
    console.log("Verification code:", otp);

    // Simulate loading and redirect
    setTimeout(() => {
      setIsLoading(false);
      router.push("/auth/reset-password");
    }, 1000);
  };

  const handleResendOtp = () => {
    setIsResending(true);

    // Simple resend - just log
    console.log("Resending verification code...");

    // Simulate loading
    setTimeout(() => {
      setIsResending(false);
      setOtp(""); // Clear OTP input
    }, 1000);
  };

  return (
    <Card className="w-full max-w-md bg-white shadow-lg border-0">
      <CardHeader className="text-center space-y-4 pb-8">
        <Image
          src="/Logo.png"
          alt="logo"
          width={60}
          height={60}
          className="mx-auto"
        />
        <CardTitle className="text-3xl font-bold text-gray-800">
          Account Recovery
        </CardTitle>
        <p className="text-gray-500 text-lg">
          To help keep your account safe, House Finder wants to make sure
          it&apos;s really you trying to sign in.
        </p>
        <h2 className="text-xl font-bold text-gray-800">
          Get a Verification Code
        </h2>
        <p className="text-gray-500 text-sm">
          To get a verification code, first confirm the phone number you added
          to your account r.......@coredevs.ltd. Standard rates apply.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-center">
            <InputOTP maxLength={4} value={otp} onChange={setOtp}>
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
              </InputOTPGroup>
            </InputOTP>
          </div>

          <Button
            type="submit"
            disabled={isLoading || otp.length !== 4}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-semibold"
          >
            {isLoading ? "Verifying..." : "Verified"}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>

          <p className="text-center text-gray-600">
            Didn&apos;t receive the code?{" "}
            <button
              type="button"
              onClick={handleResendOtp}
              disabled={isResending}
              className="text-teal-500 hover:text-teal-600 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isResending ? "Sending..." : "Resend"}
            </button>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
