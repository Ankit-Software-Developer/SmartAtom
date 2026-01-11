export default function StatCard({ title, value, hint, icon }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-zinc-300">{title}</div>
          <div className="mt-1 text-2xl font-semibold">{value}</div>
          {hint ? <div className="mt-1 text-xs text-zinc-400">{hint}</div> : null}
        </div>
        <div className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-200">
          {icon || "⚡"}
        </div>
      </div>
    </div>
  );
}
