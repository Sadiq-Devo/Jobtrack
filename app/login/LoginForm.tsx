"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        const message = error.message.toLowerCase().includes("invalid login credentials")
          ? "The email or password is incorrect."
          : `Unable to sign in: ${error.message}`;
        setErrorMessage(message);
        return;
      }

      router.replace("/");
      router.refresh();
    } catch {
      setErrorMessage("Unable to connect right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="mt-8" onSubmit={handleSubmit}>
      {errorMessage && (
        <p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800">
          {errorMessage}
        </p>
      )}

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 hover:border-slate-400 focus:border-[#5B5CEB] focus:ring-4 focus:ring-[#5B5CEB]/10"
        />
      </div>

      <div className="mt-5">
        <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder="Enter your password"
          className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 hover:border-slate-400 focus:border-[#5B5CEB] focus:ring-4 focus:ring-[#5B5CEB]/10"
        />
      </div>

      <div className="mt-4 hidden items-center justify-between gap-4 lg:flex">
        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            name="remember"
            className="size-4 rounded border-slate-300 accent-[#5B5CEB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CEB]"
          />
          Remember me
        </label>
        <a
          href="#forgot-password"
          className="rounded text-sm font-medium text-[#5B5CEB] hover:text-[#4748C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CEB]"
        >
          Forgot password?
        </a>
      </div>

      <div className="mt-3 lg:hidden">
        <a
          href="#forgot-password"
          className="rounded text-sm font-medium text-[#5B5CEB] hover:text-[#4748C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CEB]"
        >
          Forgot password?
        </a>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 flex h-12 w-full items-center justify-center rounded-lg bg-[#5B5CEB] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#4D4ECD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CEB] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
