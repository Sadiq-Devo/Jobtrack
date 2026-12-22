import Sidebar from "./components/Sidebar";
import StatsCard from "./components/StatsCard";
import RecentApplications, { type JobApplication } from "./components/RecentApplications";

const statistics = [
  { label: "Total Applications", value: 24, tone: "indigo" as const },
  { label: "In Progress", value: 12, tone: "amber" as const },
  { label: "Interviews", value: 5, tone: "violet" as const },
  { label: "Offers", value: 2, tone: "emerald" as const },
];

const recentApplications: JobApplication[] = [
  { company: "Stripe", jobTitle: "Frontend Engineer", appliedOn: "May 18, 2025", status: "Interview" },
  { company: "Notion", jobTitle: "Product Designer", appliedOn: "May 16, 2025", status: "In Review" },
  { company: "Figma", jobTitle: "Software Engineer", appliedOn: "May 14, 2025", status: "In Review" },
  { company: "Linear", jobTitle: "UX Designer", appliedOn: "May 12, 2025", status: "Offer" },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      <Sidebar />
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:px-10">
        <section aria-labelledby="dashboard-heading" className="mx-auto max-w-6xl">
          <h1 id="dashboard-heading" className="mb-6 text-2xl font-semibold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            {statistics.map((statistic) => (
              <StatsCard key={statistic.label} {...statistic} />
            ))}
          </div>
          <RecentApplications applications={recentApplications} />
        </section>
      </main>
    </div>
  );
}
