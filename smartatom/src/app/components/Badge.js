export default function Badge({ children, tone = "neutral" }) {
  const tones = {
    neutral: "bg-white/10 text-zinc-200 border-white/10",
    good: "bg-emerald-500/15 text-emerald-200 border-emerald-400/20",
    warn: "bg-amber-500/15 text-amber-200 border-amber-400/20",
    bad: "bg-rose-500/15 text-rose-200 border-rose-400/20",
    info: "bg-cyan-500/15 text-cyan-200 border-cyan-400/20",
  };
  return (
    <span className={`inline-flex items-center rounded-lg border px-2 py-0.5 text-xs ${tones[tone]}`}>
      {children}
    </span>
  );
}
