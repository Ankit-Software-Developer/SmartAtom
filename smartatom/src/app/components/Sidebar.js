import Link from "next/link";

export default function Sidebar({ items = [], brandHref = "/", brandSubtitle = "" }) {
  return (
    <aside className="hidden md:flex md:w-72 md:flex-col border-r border-white/10 bg-zinc-950/60">
      <div className="p-5">
        <Link href={brandHref} className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400" />
          <div>
            <div className="text-lg font-semibold leading-tight">SmartAtom</div>
            <div className="text-xs text-zinc-400">{brandSubtitle || "IoT Energy Control SaaS"}</div>
          </div>
        </Link>
      </div>

      <nav className="px-3 pb-5 space-y-1">
        {items.map((it) => (
          <Link
            key={it.href}
            href={it.href}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-zinc-200 hover:bg-white/5 transition border border-transparent hover:border-white/10"
          >
            <span className="text-base">{it.icon || "•"}</span>
            <span>{it.label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto p-4">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-zinc-300">
          Tip: Add “Auto-off rules” later to reduce forgotten devices.
        </div>
      </div>
    </aside>
  );
}
