"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import AppShell from "../../../components/AppShell";
import { DUMMY_BUILDINGS } from "../../../lib/dummyData";

export default function BuildingDetailsPage() {
  const { buildingId } = useParams();

  const navItems = [
    { href: "/dashboard", label: "Overview", icon: "🏠" },
    { href: "/buildings", label: "My Buildings", icon: "🏢" },
  ];

  const building = DUMMY_BUILDINGS.find((b) => b.id === buildingId);

  return (
    <AppShell title="Building Details" navItems={navItems} guardRole="USER">
      {!building ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-zinc-300">
          Building not found.
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-sm text-zinc-400">{building.city}</div>
            <div className="mt-1 text-2xl font-semibold">{building.name}</div>
            <div className="mt-3 text-sm text-zinc-300">
              Select an apartment to control devices.
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {building.apartments.map((a) => (
              <Link
                key={a.id}
                href={`/devices/${a.id}`}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition"
              >
                <div className="text-xs text-zinc-400">Floor {a.floor}</div>
                <div className="mt-1 text-lg font-semibold">{a.name}</div>
                <div className="mt-2 text-sm text-zinc-300">
                  Devices: <span className="font-medium">{a.devicesCount}</span>
                </div>
                <div className="mt-3 text-xs text-emerald-300">Open controls →</div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </AppShell>
  );
}
