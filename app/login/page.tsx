import { Suspense } from "react";
import ConfirmationMessage from "./ConfirmationMessage";
import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#F5F7FB] px-7 py-8 sm:px-10 lg:flex lg:items-center lg:justify-center lg:px-12 lg:py-12">
      <div className="mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-2">
        <section className="hidden min-h-[620px] flex-col justify-between rounded-3xl bg-[#111D38] p-10 text-white xl:p-14 lg:flex">
          <a
            href="/"
            className="flex w-fit items-center gap-3 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span aria-hidden="true" className="text-2xl leading-none">◆</span>
            <span className="text-xl font-semibold tracking-tight">JobTrack</span>
          </a>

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
          aria-labelledby="login-heading"
          className="flex items-center rounded-3xl bg-white px-5 py-8 sm:px-8 lg:min-h-[620px] lg:px-10 lg:py-10 xl:px-14"
        >
          <div className="w-full">
            <a
              href="/"
              className="mb-12 flex w-fit items-center gap-3 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B5CEB] lg:hidden"
            >
              <span aria-hidden="true" className="text-2xl leading-none text-[#5B5CEB]">◆</span>
              <span className="text-xl font-semibold tracking-tight text-[#111D38]">JobTrack</span>
            </a>

            <h1 id="login-heading" className="text-3xl font-semibold tracking-tight text-[#111D38]">
              Welcome back
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              <span className="hidden lg:inline">Sign in to manage your job applications.</span>
              <span className="lg:hidden">Sign in to manage your applications.</span>
            </p>

            <Suspense fallback={null}>
              <ConfirmationMessage />
            </Suspense>

            <form className="mt-8">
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
                type="button"
                className="mt-6 flex h-12 w-full items-center justify-center rounded-lg bg-[#5B5CEB] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#4D4ECD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CEB]"
              >
                Sign in
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-600">
              <span className="lg:hidden">New here? </span>
              <span className="hidden lg:inline">New to JobTrack? </span>
              <Link
                href="/register"
                className="rounded font-semibold text-[#5B5CEB] hover:text-[#4748C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CEB]"
              >
                Create an account
              </Link>
            </p>
            <p className="mt-8 text-center text-xs text-slate-400">
              Secure access to your applications
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
