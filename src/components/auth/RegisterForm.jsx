"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { PrismLogo } from "@/components/brand/PrismLogo";

export function RegisterForm() {
  const searchParams = useSearchParams();
  const [confirmError, setConfirmError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center px-6">
      <div className="w-full max-w-md p-10 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <PrismLogo size={48} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Create your workspace</h2>
          <p className="text-sm text-violet-400/60">Start designing with Prism in minutes</p>
        </div>
        <form
          className="space-y-4"
          onSubmit={async (event) => {
            event.preventDefault();
            setSubmitting(true);
            setSubmitError("");

            const form = event.currentTarget;
            const formData = new FormData(form);
            const pwd = String(formData.get("password") || "");
            const confirm = String(formData.get("confirmPassword") || "");
            if (pwd !== confirm) {
              setConfirmError("Passwords do not match.");
              setSubmitting(false);
              return;
            }

            setConfirmError("");

            try {
              const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  name: formData.get("name"),
                  email: formData.get("email"),
                  password: formData.get("password"),
                }),
              });

              const data = await response.json();
              if (!response.ok) {
                setSubmitError(mapRegisterError(data?.error));
                return;
              }

              const destination = searchParams.get("next") || "/chat";
              window.location.assign(destination);
            } catch {
              setSubmitError("Unable to create your account right now. Please try again.");
            } finally {
              setSubmitting(false);
            }
          }}
        >
          <div>
            <label className="text-[10px] font-mono text-violet-500 uppercase tracking-widest mb-2 block font-bold">Full name</label>
            <input
              type="text"
              required
              name="name"
              autoComplete="name"
              minLength={2}
              maxLength={80}
              placeholder="Avery Chen"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white outline-none focus:border-violet-500/50 transition-all placeholder:text-violet-400/20"
            />
          </div>
          <div>
            <label className="text-[10px] font-mono text-violet-500 uppercase tracking-widest mb-2 block font-bold">Work email</label>
            <input
              type="email"
              required
              name="email"
              autoComplete="email"
              placeholder="you@company.com"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white outline-none focus:border-violet-500/50 transition-all placeholder:text-violet-400/20"
            />
          </div>
          <div>
            <label className="text-[10px] font-mono text-violet-500 uppercase tracking-widest mb-2 block font-bold">Password</label>
            <input
              type="password"
              required
              minLength={10}
              maxLength={128}
              name="password"
              autoComplete="new-password"
              placeholder="At least 10 characters"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white outline-none focus:border-violet-500/50 transition-all placeholder:text-violet-400/20"
            />
          </div>
          <div className="pb-2">
            <label className="text-[10px] font-mono text-violet-500 uppercase tracking-widest mb-2 block font-bold">Confirm password</label>
            <input
              type="password"
              required
              minLength={10}
              maxLength={128}
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="Repeat password"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white outline-none focus:border-violet-500/50 transition-all placeholder:text-violet-400/20"
            />
          </div>
          {confirmError ? <p className="text-sm text-rose-400">{confirmError}</p> : null}
          {submitError ? <p className="text-sm text-rose-400">{submitError}</p> : null}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 bg-white text-black font-bold rounded-2xl hover:bg-violet-100 transition-all shadow-xl shadow-white/5 disabled:opacity-60"
          >
            {submitting ? "Creating account..." : "Create account"}
          </button>
          <div className="relative py-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5" />
            </div>
            <div className="relative flex justify-center text-[10px] uppercase font-mono text-violet-400/40">
              <span className="bg-[#0A0A0F] px-4">Or continue with</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              className="flex items-center justify-center gap-2 py-3.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 text-sm font-bold transition-all"
            >
              <ShieldCheck size={16} /> SSO
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 py-3.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 text-sm font-bold transition-all"
            >
              Google
            </button>
          </div>
        </form>
        <p className="text-center text-xs text-violet-400/40 mt-10">
          Already have an account?{" "}
          <Link href="/login" className="text-white font-bold hover:underline underline-offset-4">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

function mapRegisterError(error) {
  switch (error) {
    case "valid_email_required":
      return "Enter a valid work email address.";
    case "password_length_invalid":
      return "Passwords must be between 10 and 128 characters.";
    case "name_length_invalid":
      return "Enter your full name.";
    case "email_already_exists":
      return "An account already exists for this email.";
    default:
      return "Unable to create your account right now. Please try again.";
  }
}
