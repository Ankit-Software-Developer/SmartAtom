export default function Input({ label, className = "", ...props }) {
  return (
    <label className="block">
      {label ? <div className="mb-1 text-sm text-zinc-300">{label}</div> : null}
      <input
        className={
          "w-full rounded-xl border border-white/10 bg-zinc-900/60 px-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-emerald-400/40 focus:ring-2 focus:ring-emerald-400/20 " +
          className
        }
        {...props}
      />
    </label>
  );
}
