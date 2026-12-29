"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type Feedback = {
  type: "error" | "success";
  message: string;
};

export default function RegisterPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (password !== confirmPassword) {
      setFeedback({ type: "error", message: "The passwords do not match." });
      return;
    }

    setIsSubmitting(true);

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/confirm`,
        },
      });

      if (error) {
        setFeedback({
          type: "error",
          message: `We couldn't create your account: ${error.message}`,
        });
      } else if (data.session) {
        setFeedback({
          type: "success",
          message: "Your account is ready. Opening your dashboard…",
        });
        router.replace("/");
        router.refresh();
      } else {
        setFeedback({
          type: "success",
          message: "Check your email for a confirmation link to finish creating your account.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        message: "We couldn't connect to the registration service. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F5F7FB] px-7 py-8 sm:px-10 lg:flex lg:items-center lg:justify-center lg:px-12 lg:py-12">
      <div className="mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-2">
        <section className="hidden min-h-[620px] flex-col justify-between rounded-3xl bg-[#111D38] p-10 text-white lg:flex xl:p-14">
          <Link
            href="/"
            className="flex w-fit items-center gap-3 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span aria-hidden="true" className="text-2xl leading-none">◆</span>
            <span className="text-xl font-semibold tracking-tight">JobTrack</span>
          </Link>

          <div className="max-w-md py-12">
            <h2 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
              Make every application count.
            </h2>
            <p className="mt-5 max-w-sm text-base leading-7 text-slate-300">
              Organize your search and move your career forward.
            </p>
            <ul aria-label="Your job search activity" className="mt-8 flex flex-wrap gap-3">
              <li className="rounded-full bg-[#EAE9FF] px-4 py-2 text-sm font-medium text-[#514FC3]">
                24 applications
              </li>
              <li className="rounded-full bg-[#E3F7EC] px-4 py-2 text-sm font-medium text-[#287A4A]">
                5 interviews
              </li>
            </ul>
          </div>

          <p className="text-sm text-slate-300">Your career journey. One clear place.</p>
        </section>

        <section
          aria-labelledby="register-heading"
          className="flex items-center rounded-3xl bg-white px-5 py-8 sm:px-8 lg:min-h-[620px] lg:px-10 lg:py-10 xl:px-14"
        >
          <div className="w-full">
            <Link
              href="/"
              className="mb-10 flex w-fit items-center gap-3 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B5CEB] lg:hidden"
            >
              <span aria-hidden="true" className="text-2xl leading-none text-[#5B5CEB]">◆</span>
              <span className="text-xl font-semibold tracking-tight text-[#111D38]">JobTrack</span>
            </Link>

            <h1 id="register-heading" className="text-3xl font-semibold tracking-tight text-[#111D38]">
              Create your account
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Get started organizing your job search.
            </p>

            {feedback && (
              <p
                role={feedback.type === "error" ? "alert" : "status"}
                aria-live="polite"
                className={`mt-5 rounded-lg border px-4 py-3 text-sm leading-6 ${
                  feedback.type === "error"
                    ? "border-red-200 bg-red-50 text-red-800"
                    : "border-green-200 bg-green-50 text-green-800"
                }`}
              >
                {feedback.message}
              </p>
            )}

            <form className="mt-7" onSubmit={handleSubmit}>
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

              <div className="mt-4">
                <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  placeholder="Create a password"
                  className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 hover:border-slate-400 focus:border-[#5B5CEB] focus:ring-4 focus:ring-[#5B5CEB]/10"
                />
              </div>

              <div className="mt-4">
                <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-slate-700">
                  Confirm password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  placeholder="Enter your password again"
                  className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 hover:border-slate-400 focus:border-[#5B5CEB] focus:ring-4 focus:ring-[#5B5CEB]/10"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 flex h-12 w-full items-center justify-center rounded-lg bg-[#5B5CEB] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#4D4ECD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CEB] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Creating account…" : "Create account"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              Already have an account?{" "}
              <Link
                href="/login"
                className="rounded font-semibold text-[#5B5CEB] hover:text-[#4748C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CEB]"
              >
                Sign in
              </Link>
            </p>
            <p className="mt-7 text-center text-xs text-slate-400">
              Secure access to your applications
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
