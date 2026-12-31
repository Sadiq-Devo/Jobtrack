import Link from "next/link";

export type ApplicationStatus = "Interview" | "In Review" | "Rejected" | "Offer";

export type JobApplication = {
  company: string;
  jobTitle: string;
  appliedOn: string;
  status: ApplicationStatus;
};

type RecentApplicationsProps = {
  applications: JobApplication[];
};

const statusStyles: Record<ApplicationStatus, string> = {
  Interview: "bg-violet-50 text-violet-700",
  "In Review": "bg-amber-50 text-amber-700",
  Rejected: "bg-rose-50 text-rose-700",
  Offer: "bg-emerald-50 text-emerald-700",
};

export default function RecentApplications({ applications }: RecentApplicationsProps) {
  return (
    <section aria-labelledby="recent-applications-heading" className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-6">
        <div>
          <h2 id="recent-applications-heading" className="text-lg font-semibold text-slate-900">Recent Applications</h2>
          <p className="mt-1 text-sm text-slate-500">Keep track of your latest job applications.</p>
        </div>
        <Link href="/applications" className="shrink-0 rounded-md text-sm font-medium text-indigo-600 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600">View all</Link>
      </div>

      <div className="hidden grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,0.8fr)_auto] gap-4 bg-slate-50/70 px-6 py-3 text-xs font-medium uppercase tracking-wide text-slate-500 sm:grid">
        <span>Company &amp; role</span><span>Applied</span><span>Status</span><span className="sr-only">Application status</span>
      </div>
      <div className="divide-y divide-slate-100">
        {applications.map((application) => (
          <article key={`${application.company}-${application.jobTitle}`} className="grid gap-3 px-5 py-4 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,0.8fr)_auto] sm:items-center sm:px-6">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-slate-900">{application.company}</h3>
              <p className="mt-1 truncate text-sm text-slate-500">{application.jobTitle}</p>
            </div>
            <p className="text-sm text-slate-600"><span className="text-slate-400 sm:sr-only">Applied </span>{application.appliedOn}</p>
            <span className={`w-fit rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[application.status]}`}>{application.status}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
