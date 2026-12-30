"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../../components/Sidebar";
import { createClient } from "@/lib/supabase/client";
import type { ApplicationStatus } from "../mock-applications";

const applicationStatuses: ApplicationStatus[] = [
  "Applied",
  "In Review",
  "Interview",
  "Follow up",
  "Offer",
  "Rejected",
];

export default function NewApplicationPage() {
  const router = useRouter();
  const submissionInProgress = useRef(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionInProgress.current) return;

    const formData = new FormData(event.currentTarget);
    const company = String(formData.get("company") ?? "").trim();
    const jobTitle = String(formData.get("jobTitle") ?? "").trim();
    const appliedOn = String(formData.get("appliedOn") ?? "");
    const status = String(formData.get("status") ?? "Applied");
    const jobLink = String(formData.get("jobLink") ?? "").trim();
    const notes = String(formData.get("notes") ?? "").trim();

    if (!company) {
      setErrorMessage("Enter a company name.");
      return;
    }
    if (!jobTitle) {
      setErrorMessage("Enter a job title.");
      return;
    }
    if (!appliedOn) {
      setErrorMessage("Choose the application date.");
      return;
    }
    if (!applicationStatuses.includes(status as ApplicationStatus)) {
      setErrorMessage("Choose a valid application status.");
      return;
    }

    if (jobLink) {
      try {
        const parsedLink = new URL(jobLink);
        if (parsedLink.protocol !== "http:" && parsedLink.protocol !== "https:") {
          setErrorMessage("The job link must start with http:// or https://.");
          return;
        }
      } catch {
        setErrorMessage("Enter a valid HTTP or HTTPS job link.");
        return;
      }
    }

    setErrorMessage(null);
    setIsSaving(true);
    submissionInProgress.current = true;

    try {
      const supabase = createClient();
      const { data: { user }, error: userError } = await supabase.auth.getUser();

      if (userError || !user) {
        setErrorMessage("Your session has expired. Sign in again to save this application.");
        return;
      }

      const { error } = await supabase.from("applications").insert({
        user_id: user.id,
        company,
        job_title: jobTitle,
        applied_on: appliedOn,
        status,
        job_link: jobLink || null,
        notes: notes || null,
      });

      if (error) {
        setErrorMessage(`Could not save this application: ${error.message}`);
        return;
      }

      router.replace("/applications");
      router.refresh();
    } catch {
      setErrorMessage("Could not save this application. Please try again.");
    } finally {
      submissionInProgress.current = false;
      setIsSaving(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F7FB] lg:flex-row">
      <Sidebar activePath="/applications" />
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:px-10">
        <section aria-labelledby="new-application-heading" className="mx-auto max-w-4xl">
          <header>
            <h1 id="new-application-heading" className="text-2xl font-semibold tracking-tight text-[#111D38]">
              Add application
            </h1>
            <p className="mt-1 text-sm text-slate-500">Keep track of your next opportunity.</p>
          </header>

          <section aria-labelledby="application-details-heading" className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <h2 id="application-details-heading" className="text-lg font-semibold text-[#111D38]">
              Application details
            </h2>
            <p className="mt-1 text-sm text-slate-500">Add information about the job you applied for.</p>

            <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
              {errorMessage && (
                <p role="alert" aria-live="assertive" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800">
                  {errorMessage}
                </p>
              )}

              <div>
                <label htmlFor="company" className="mb-2 block text-sm font-medium text-slate-700">
                  Company name <span aria-hidden="true" className="text-red-600">*</span>
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  required
                  placeholder="e.g. Volvo Cars"
                  className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 hover:border-slate-400 focus:border-[#5B5CEB] focus:ring-4 focus:ring-[#5B5CEB]/10"
                />
              </div>

              <div>
                <label htmlFor="jobTitle" className="mb-2 block text-sm font-medium text-slate-700">
                  Job title <span aria-hidden="true" className="text-red-600">*</span>
                </label>
                <input
                  id="jobTitle"
                  name="jobTitle"
                  type="text"
                  required
                  placeholder="e.g. Frontend Developer"
                  className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 hover:border-slate-400 focus:border-[#5B5CEB] focus:ring-4 focus:ring-[#5B5CEB]/10"
                />
              </div>

              <div>
                <label htmlFor="appliedOn" className="mb-2 block text-sm font-medium text-slate-700">
                  Application date <span aria-hidden="true" className="text-red-600">*</span>
                </label>
                <input
                  id="appliedOn"
                  name="appliedOn"
                  type="date"
                  required
                  className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none hover:border-slate-400 focus:border-[#5B5CEB] focus:ring-4 focus:ring-[#5B5CEB]/10"
                />
              </div>

              <div>
                <label htmlFor="status" className="mb-2 block text-sm font-medium text-slate-700">
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  defaultValue="Applied"
                  className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none focus:border-[#5B5CEB] focus:ring-4 focus:ring-[#5B5CEB]/10"
                >
                  {applicationStatuses.map((statusOption) => (
                    <option key={statusOption} value={statusOption}>{statusOption}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="jobLink" className="mb-2 block text-sm font-medium text-slate-700">
                  Job link <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <input
                  id="jobLink"
                  name="jobLink"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  placeholder="https://example.com/job"
                  className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 hover:border-slate-400 focus:border-[#5B5CEB] focus:ring-4 focus:ring-[#5B5CEB]/10"
                />
              </div>

              <div>
                <label htmlFor="notes" className="mb-2 block text-sm font-medium text-slate-700">
                  Notes <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  placeholder="Add notes about this application..."
                  className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 hover:border-slate-400 focus:border-[#5B5CEB] focus:ring-4 focus:ring-[#5B5CEB]/10"
                />
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="flex min-h-12 w-full items-center justify-center rounded-lg bg-[#5B5CEB] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#4D4ECD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CEB] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSaving ? "Saving application…" : "Save application"}
              </button>
              <p className="sr-only" aria-live="polite">{isSaving ? "Saving application" : ""}</p>
            </form>

            <p className="mt-5 text-center text-sm">
              <Link href="/applications" className="rounded font-medium text-slate-600 hover:text-[#5B5CEB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CEB]">
                Cancel and return to applications
              </Link>
            </p>
          </section>
        </section>
      </main>
    </div>
  );
}
