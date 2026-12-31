"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Sidebar from "../components/Sidebar";
import { type ApplicationStatus, type JobApplication } from "./application-types";

type ApplicationRow = {
  id: string;
  company: string;
  job_title: string;
  applied_on: string;
  status: ApplicationStatus;
};

const statusOptions: ApplicationStatus[] = [
  "Applied",
  "In Review",
  "Interview",
  "Follow up",
  "Offer",
  "Rejected",
];

const statusStyles: Record<ApplicationStatus, string> = {
  Interview: "bg-emerald-100 text-emerald-800",
  Applied: "bg-violet-100 text-violet-800",
  "In Review": "bg-amber-100 text-amber-800",
  "Follow up": "bg-orange-100 text-orange-800",
  Offer: "bg-sky-100 text-sky-800",
  Rejected: "bg-rose-100 text-rose-800",
};

function formatApplicationDate(date: string) {
  const parsedDate = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsedDate.getTime())) return date;

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All statuses");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let isCurrentRequest = true;

    async function loadApplications() {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const supabase = createClient();
        const { data: { user }, error: userError } = await supabase.auth.getUser();

        if (userError || !user) {
          if (isCurrentRequest) {
            setErrorMessage("We couldn't verify your session. Please sign in again.");
          }
          return;
        }

        const { data, error } = await supabase
          .from("applications")
          .select("id, company, job_title, applied_on, status")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        if (error) {
          if (isCurrentRequest) {
            setErrorMessage("We couldn't load your applications. Please try again.");
          }
          return;
        }

        if (isCurrentRequest) {
          const rows = (data ?? []) as ApplicationRow[];
          setApplications(rows.map((row) => ({
            id: row.id,
            company: row.company,
            jobTitle: row.job_title,
            appliedOn: row.applied_on,
            status: row.status,
          })));
        }
      } catch {
        if (isCurrentRequest) {
          setErrorMessage("We couldn't load your applications. Please try again.");
        }
      } finally {
        if (isCurrentRequest) setIsLoading(false);
      }
    }

    void loadApplications();
    return () => {
      isCurrentRequest = false;
    };
  }, [reloadCount]);

  const visibleApplications = applications.filter((application) => {
    const searchText = `${application.company} ${application.jobTitle}`.toLowerCase();
    const matchesSearch = searchText.includes(search.trim().toLowerCase());
    const matchesStatus = selectedStatus === "All statuses" || application.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F7FB] lg:flex-row">
      <Sidebar activePath="/applications" />
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:px-10">
        <section aria-labelledby="applications-heading" className="mx-auto max-w-6xl">
          <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 id="applications-heading" className="text-2xl font-semibold tracking-tight text-slate-900">
                Applications
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                <span className="hidden lg:inline">Manage and organize every opportunity.</span>
                <span className="lg:hidden">Manage your job search.</span>
              </p>
            </div>
            <Link
              href="/applications/new"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#5B5CEB] px-4 text-sm font-semibold text-white shadow-sm hover:bg-[#4D4ECD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CEB] sm:w-auto"
            >
              <span aria-hidden="true" className="text-lg leading-none">+</span>
              Add application
            </Link>
          </header>

          <div className="mt-7 grid gap-3 sm:grid-cols-[minmax(0,1fr)_190px]">
            <div className="relative">
              <label htmlFor="application-search" className="sr-only">Search applications</label>
              <svg aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              <input
                id="application-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search company or job title..."
                className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#5B5CEB] focus:ring-4 focus:ring-[#5B5CEB]/10"
              />
            </div>
            <div>
              <label htmlFor="status-filter" className="sr-only">Filter by application status</label>
              <select
                id="status-filter"
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-700 outline-none focus:border-[#5B5CEB] focus:ring-4 focus:ring-[#5B5CEB]/10"
              >
                <option>All statuses</option>
                {statusOptions.map((status) => <option key={status}>{status}</option>)}
              </select>
            </div>
          </div>

          {isLoading ? (
            <div role="status" aria-live="polite" className="mt-6 rounded-xl border border-slate-200 bg-white px-5 py-12 text-center text-sm text-slate-500 shadow-sm">
              Loading applications…
            </div>
          ) : errorMessage ? (
            <div className="mt-6 rounded-xl border border-red-200 bg-white px-5 py-10 text-center shadow-sm">
              <p role="alert" className="text-sm text-red-800">{errorMessage}</p>
              <button
                type="button"
                onClick={() => setReloadCount((count) => count + 1)}
                className="mt-4 rounded font-medium text-[#5B5CEB] hover:text-[#4748C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CEB]"
              >
                Try again
              </button>
            </div>
          ) : applications.length === 0 ? (
            <div className="mt-6 rounded-xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">No applications yet</h2>
              <p className="mt-2 text-sm text-slate-500">Add your first opportunity to start tracking your search.</p>
              <Link
                href="/applications/new"
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#5B5CEB] px-4 text-sm font-semibold text-white hover:bg-[#4D4ECD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CEB]"
              >
                Add your first application
              </Link>
            </div>
          ) : visibleApplications.length === 0 ? (
            <div role="status" className="mt-6 rounded-xl border border-slate-200 bg-white px-5 py-12 text-center text-sm text-slate-500 shadow-sm">
              No matching applications
            </div>
          ) : (
            <>
              <p className="sr-only" aria-live="polite">
                Showing {visibleApplications.length} applications
              </p>

              <div className="mt-6 hidden overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm md:block">
                <table className="w-full table-fixed text-left">
                  <caption className="sr-only">Your job applications</caption>
                  <colgroup>
                    <col className="w-[40%]" />
                    <col className="w-[22%]" />
                    <col className="w-[20%]" />
                    <col className="w-[18%]" />
                  </colgroup>
                  <thead className="bg-slate-50 text-xs font-medium uppercase tracking-wide text-slate-500">
                    <tr>
                      <th scope="col" className="px-6 py-4">Company / position</th>
                      <th scope="col" className="px-4 py-4">Applied date</th>
                      <th scope="col" className="px-4 py-4">Status</th>
                      <th scope="col" className="px-4 py-4"><span className="sr-only">Details</span></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {visibleApplications.map((application) => (
                      <tr key={application.id}>
                        <td className="px-6 py-4">
                          <p className="break-words text-sm font-semibold text-slate-900">{application.company}</p>
                          <p className="mt-1 break-words text-sm text-slate-500">{application.jobTitle}</p>
                        </td>
                        <td className="px-4 py-4 text-sm text-slate-600">{formatApplicationDate(application.appliedOn)}</td>
                        <td className="px-4 py-4">
                          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusStyles[application.status]}`}>
                            {application.status}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <button
                            type="button"
                            disabled
                            aria-label={`Details for ${application.company} (coming soon)`}
                            className="inline-flex items-center gap-1 rounded text-sm font-medium text-[#5B5CEB] disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CEB]"
                          >
                            Details <span aria-hidden="true">→</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 space-y-3 md:hidden">
                {visibleApplications.map((application) => (
                  <article key={application.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="break-words text-sm font-semibold text-slate-900">{application.company}</h2>
                        <p className="mt-1 break-words text-sm text-slate-500">{application.jobTitle}</p>
                      </div>
                      <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[application.status]}`}>
                        {application.status}
                      </span>
                    </div>
                    <p className="mt-3 text-xs text-slate-500">Applied {formatApplicationDate(application.appliedOn)}</p>
                    <button
                      type="button"
                      disabled
                      aria-label={`View details for ${application.company} (coming soon)`}
                      className="mt-4 inline-flex min-h-9 items-center gap-1 rounded text-sm font-medium text-[#5B5CEB] disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CEB]"
                    >
                      View details <span aria-hidden="true">→</span>
                    </button>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
