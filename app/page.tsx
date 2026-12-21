import Sidebar from "./components/Sidebar";
import StatsCard from "./components/StatsCard";

const statistics = [
  { label: "Total Applications", value: 24, tone: "indigo" as const },
  { label: "In Progress", value: 12, tone: "amber" as const },
  { label: "Interviews", value: 5, tone: "violet" as const },
  { label: "Offers", value: 2, tone: "emerald" as const },
];

export default function Home() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-10">
        <section aria-labelledby="dashboard-heading" className="mx-auto max-w-6xl">
          <h1 id="dashboard-heading" className="mb-6 text-2xl font-semibold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statistics.map((statistic) => (
              <StatsCard key={statistic.label} {...statistic} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
