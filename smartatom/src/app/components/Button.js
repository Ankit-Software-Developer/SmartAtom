export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-emerald-400/40 disabled:opacity-50 disabled:cursor-not-allowed";
  const styles = {
    primary: "bg-emerald-500 text-zinc-950 hover:bg-emerald-400",
    ghost: "border border-white/15 hover:bg-white/5",
    danger: "bg-rose-500 text-white hover:bg-rose-400",
    subtle: "bg-white/10 hover:bg-white/15",
  };
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
