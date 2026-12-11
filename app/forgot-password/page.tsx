import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { noIndex } from "@/lib/seo";

export const instant = false;

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Reset your Devarts account password.",
  robots: noIndex,
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow="Account"
      title="Forgot Password"
      description="Enter your email address and we’ll send you a secure password reset link."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}