"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    // Simple form submission - just log the data
    console.log("Forgot password email:", email.trim());

    // Simulate loading and redirect
    setTimeout(() => {
      setIsLoading(false);
      router.push("/auth/verify-email");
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
          Forget Your Password
        </CardTitle>
        <p className="text-gray-500 text-lg">
          Search your account email address
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-800 font-medium">
              Email Address *
            </Label>
            <Input
              id="email"
              type="email"
              placeholder=""
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-[#fffdf6] border-0 focus:ring-2 focus:ring-yellow-400"
              required
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-semibold"
          >
            {isLoading ? "Sending..." : "Next"}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
