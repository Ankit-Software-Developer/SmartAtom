import Button from "./Button";

export default function Topbar({ title, userName, onLogout }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-zinc-950/40 px-4 py-3 md:px-6">
      <div>
        <div className="text-sm text-zinc-400">SmartAtom</div>
        <h1 className="text-lg font-semibold">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:block text-right">
          <div className="text-sm font-medium">{userName || "User"}</div>
          <div className="text-xs text-zinc-400">Welcome back</div>
        </div>
        <div className="h-9 w-9 rounded-xl bg-white/5 border border-white/10" />
        <Button variant="ghost" onClick={onLogout}>Logout</Button>
      </div>
    </div>
  );
}
