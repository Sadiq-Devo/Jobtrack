type StatsCardProps = {
  label: string;
  value: number;
  tone: "indigo" | "amber" | "violet" | "emerald";
};

const toneStyles = {
  indigo: "border-t-indigo-500",
  amber: "border-t-amber-500",
  violet: "border-t-violet-500",
  emerald: "border-t-emerald-500",
};

export default function StatsCard({ label, value, tone }: StatsCardProps) {
  return (
    <article className={`rounded-xl border border-slate-200 border-t-4 bg-white p-5 shadow-sm sm:p-6 ${toneStyles[tone]}`}>
      <h3 className="text-sm font-medium text-slate-600">{label}</h3>
      <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
        {value}
      </p>
    </article>
  );
}
