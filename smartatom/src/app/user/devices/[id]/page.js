"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import AppShell from "../../../components/AppShell";
import DeviceCard from "../../../components/DeviceCard";
import Input from "../../../components/Input";
import Badge from "../../../components/Badge";
import { DUMMY_DEVICES_BY_APT, DUMMY_BUILDINGS } from "../../../lib/dummyData";

export default function DevicesPage() {
  // const { apartmentId } = useParams();

  const navItems = [
    { href: "/dashboard", label: "Overview", icon: "🏠" },
    { href: "/buildings", label: "My Buildings", icon: "🏢" },
  ];

  const [query, setQuery] = useState("");
  const [devicesByApt, setDevicesByApt] = useState(DUMMY_DEVICES_BY_APT);

  const aptMeta = useMemo(() => {
    for (const b of DUMMY_BUILDINGS) {
      const a = b.apartments.find((x) => x.id === apartmentId);
      if (a) return { building: b, apartment: a };
    }
    return null;
  }, [apartmentId]);

  const devices = devicesByApt[apartmentId] || [];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return devices;
    return devices.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.type.toLowerCase().includes(q)
    );
  }, [devices, query]);

  function toggleDevice(deviceId) {
    // Later: call your .NET API here
    setDevicesByApt((prev) => {
      const next = structuredClone(prev);
      const idx = next[apartmentId]?.findIndex((d) => d.id === deviceId) ?? -1;
      if (idx >= 0) {
        const curr = next[apartmentId][idx];
        const newState = curr.state === "ON" ? "OFF" : "ON";
        next[apartmentId][idx] = {
          ...curr,
          state: newState,
          forgottenOn: newState === "ON" ? curr.forgottenOn : false,
        };
      }
      return next;
    });
  }

  const onCount = devices.filter((d) => d.state === "ON").length;

  return (
    <AppShell title="Device Controls" navItems={navItems} guardRole="USER">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="text-sm text-zinc-400">
              {aptMeta ? `${aptMeta.building.name} • ${aptMeta.apartment.name}` : `Apartment: ${apartmentId}`}
            </div>
            <div className="mt-1 text-xl font-semibold">Control Devices</div>
            <div className="mt-3 flex items-center gap-2">
              <Badge tone="info">{devices.length} total</Badge>
              <Badge tone={onCount ? "good" : "neutral"}>{onCount} ON</Badge>
            </div>
          </div>

          <div className="w-full md:w-80">
            <Input
              label="Search devices"
              placeholder="Light, Fan, Kitchen..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((d) => (
          <DeviceCard key={d.id} device={d} onToggle={toggleDevice} />
        ))}
      </div>
    </AppShell>
  );
}
