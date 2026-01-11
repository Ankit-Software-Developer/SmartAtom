"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Users,
  Building2,
  Zap,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Lightbulb,
  Thermometer,
  Cpu,
  Tv,
  Server,
  Database,
  Wifi,
  Cloud,
  Globe,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Card({ className, children }) {
  return (
    <div
      className={cx(
        "rounded-3xl border border-white/15 bg-white/70 dark:bg-gray-900/55 backdrop-blur-xl shadow-[0_10px_30px_-18px_rgba(0,0,0,0.35)]",
        "transition-all duration-300 hover:shadow-[0_18px_55px_-28px_rgba(0,0,0,0.45)]",
        className
      )}
    >
      {children}
    </div>
  );
}

function StatCard({
  title,
  value,
  change,
  trend,
  icon: Icon,
  gradient,
  description,
}) {
  return (
    <Card className="p-5 sm:p-6 group overflow-hidden relative">
      {/* glow */}
      <div
        className={cx(
          "absolute -top-24 -right-24 w-56 h-56 rounded-full blur-3xl opacity-25",
          gradient
        )}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs sm:text-sm opacity-70">{title}</div>
          <div className="text-2xl sm:text-3xl font-bold mt-1 truncate">
            {value}
          </div>
          <div className="text-xs sm:text-sm opacity-60 mt-1">
            {description}
          </div>

          <div
            className={cx(
              "mt-4 inline-flex items-center text-xs sm:text-sm font-medium rounded-full px-2.5 py-1 border",
              trend === "up"
                ? "text-blue-600 dark:text-blue-400 border-emerald-500/20 bg-emerald-500/10"
                : "text-rose-500 border-rose-500/20 bg-rose-500/10"
            )}
          >
            {trend === "up" ? (
              <TrendingUp className="w-4 h-4 mr-1" />
            ) : (
              <TrendingDown className="w-4 h-4 mr-1" />
            )}
            <span>{change}</span>
          </div>
        </div>

        <div
          className={cx(
            "w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shadow-lg",
            "ring-1 ring-white/20 group-hover:scale-[1.03] transition-transform",
            gradient
          )}
        >
          <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
        </div>
      </div>

      {/* tiny decorative line */}
      <div className="mt-5 h-px bg-gradient-to-r from-transparent via-gray-200/60 to-transparent dark:via-gray-800/60" />
    </Card>
  );
}

function Segmented({ value, onChange, options }) {
  return (
    <div className="inline-flex p-1 rounded-2xl border border-gray-200/70 dark:border-gray-800/70 bg-white/50 dark:bg-gray-900/40">
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={cx(
              "px-3 py-1.5 text-xs sm:text-sm rounded-xl transition",
              active
                ? "bg-gradient-to-r from-blue-600/20 via-indigo-600/20 to-purple-600/20 text-blue-600 dark:text-blue-300 border border-blue-500/20"
                : "opacity-70 hover:opacity-100"
            )}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function Badge({ children, tone = "neutral" }) {
  const styles =
    tone === "high"
      ? "bg-rose-500/10 text-rose-500 border-rose-500/20"
      : tone === "medium"
      ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
      : tone === "low"
      ? "bg-emerald-500/10 text-blue-600 dark:text-blue-400 border-emerald-500/20"
      : "bg-gray-200/60 text-gray-700 border-gray-300/40 dark:bg-gray-800/60 dark:text-gray-200 dark:border-gray-700";

  return (
    <span className={cx("text-xs px-2.5 py-1 rounded-full border", styles)}>
      {children}
    </span>
  );
}

export default function SuperAdminOverview() {
  const [stats, setStats] = useState({
    totalUsers: 1542,
    activeUsers: 1248,
    totalBuildings: 89,
    activeDevices: 8920,
    energyToday: 25480,
    alerts: 12,
  });

  const [range, setRange] = useState("Today");

  const [energyData, setEnergyData] = useState([
    { time: "00:00", usage: 120 },
    { time: "04:00", usage: 80 },
    { time: "08:00", usage: 350 },
    { time: "12:00", usage: 420 },
    { time: "16:00", usage: 380 },
    { time: "20:00", usage: 280 },
  ]);

  const recentAlerts = useMemo(
    () => [
      {
        id: 1,
        building: "Green Valley",
        device: "Water Heater",
        message: "Running for 6+ hours",
        time: "10 min ago",
        priority: "high",
      },
      {
        id: 2,
        building: "Sky Towers",
        device: "All Floors",
        message: "Energy spike detected",
        time: "25 min ago",
        priority: "medium",
      },
      {
        id: 3,
        building: "Ocean View",
        device: "HVAC System",
        message: "Offline for 2 hours",
        time: "1 hour ago",
        priority: "high",
      },
      {
        id: 4,
        building: "All",
        device: "System",
        message: "3 failed login attempts",
        time: "2 hours ago",
        priority: "low",
      },
    ],
    []
  );

  const deviceTypes = useMemo(
    () => [
      {
        type: "Lights",
        count: 2345,
        icon: Lightbulb,
        pill: "from-yellow-500 to-orange-500",
      },
      {
        type: "AC",
        count: 1560,
        icon: Thermometer,
        pill: "from-blue-500 to-cyan-500",
      },
      {
        type: "Appliances",
        count: 2890,
        icon: Cpu,
        pill: "from-emerald-500 to-green-500",
      },
      {
        type: "Entertainment",
        count: 2125,
        icon: Tv,
        pill: "from-purple-500 to-pink-500",
      },
    ],
    []
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => ({
        ...prev,
        activeDevices: Math.max(
          0,
          prev.activeDevices + (Math.random() > 0.5 ? 1 : -1)
        ),
        energyToday: prev.energyToday + Math.floor(Math.random() * 10),
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const maxUsage = Math.max(...energyData.map((d) => d.usage), 1);
  const avg = Math.round(
    energyData.reduce((a, b) => a + b.usage, 0) / energyData.length
  );
  const minUsage = Math.min(...energyData.map((d) => d.usage));

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* HERO HEADER */}
      <Card className="p-5 sm:p-6 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(37,99,235,0.22),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(147,51,234,0.18),transparent_55%)]" />
        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
              <Sparkles className="w-4 h-4" />
              Live platform overview
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight">
              Super Admin Dashboard
            </h2>
            <p className="mt-1 text-sm sm:text-base opacity-70 max-w-2xl">
              Monitor users, buildings, devices and energy usage in one place —
              designed for fast decisions.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Badge tone="low">
                <ShieldCheck className="w-4 h-4 inline -mt-0.5 mr-1" />
                System secured
              </Badge>
              <Badge>Last sync: 2 minutes ago</Badge>
              <Badge>Uptime: 99.5%</Badge>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <Link
              href="/superadmin/reports"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl border border-gray-200/70 dark:border-gray-800/70 bg-white/60 dark:bg-gray-900/40 hover:bg-white/80 dark:hover:bg-gray-900/60 transition"
            >
              View Reports <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/superadmin/alerts"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600

 text-white shadow-lg hover:opacity-95 transition"
            >
              Open Alerts <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Card>

      {/* KPI GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value={stats.totalUsers.toLocaleString()}
          change="+12% MoM"
          trend="up"
          icon={Users}
          gradient="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600"
          description="Active in last 30 days"
        />
        <StatCard
          title="Buildings"
          value={stats.totalBuildings}
          change="+3 this month"
          trend="up"
          icon={Building2}
          gradient="bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600"
          description="Registered properties"
        />
        <StatCard
          title="Energy Today"
          value={`${stats.energyToday.toLocaleString()} kWh`}
          change="-5% vs yesterday"
          trend="down"
          icon={Zap}
          gradient="bg-gradient-to-br from-blue-600 to-indigo-600"
          description="Total consumption"
        />
        <StatCard
          title="Active Alerts"
          value={stats.alerts}
          change="+2 new"
          trend="up"
          icon={AlertCircle}
          gradient="bg-gradient-to-br from-rose-600 to-red-600"
          description="Needs attention"
        />
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* ENERGY */}
        <Card className="xl:col-span-2 p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
            <div>
              <div className="text-lg font-bold">Energy Consumption</div>
              <div className="text-sm opacity-60">
                Real-time usage across all buildings
              </div>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-3">
              <Segmented
                value={range}
                onChange={setRange}
                options={["Today", "Week", "Month"]}
              />
              <Link
                href="/superadmin/energy"
                className="text-sm text-blue-600 dark:text-blue-400
 hover:underline"
              >
                Details →
              </Link>
            </div>
          </div>

          {/* chart with grid lines */}
          <div className="relative rounded-3xl border border-gray-200/60 dark:border-gray-800/60 bg-white/45 dark:bg-gray-900/35 p-4 sm:p-5 overflow-hidden">
            <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgba(0,0,0,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.06)_1px,transparent_1px)] dark:[background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:28px_28px]" />

            <div className="relative h-56 flex items-end gap-2">
              {energyData.map((d) => (
                <div key={d.time} className="flex-1 min-w-[40px] group">
                  <div className="relative">
                    <div
                      className="w-full rounded-2xl bg-gradient-to-t from-blue-600 via-indigo-600 to-purple-600 shadow-sm transition-all duration-300 group-hover:opacity-95 group-hover:scale-[1.01]"
                      style={{
                        height: `${Math.max(16, (d.usage / maxUsage) * 210)}px`,
                      }}
                      title={`${d.usage} kWh at ${d.time}`}
                    />
                    {/* tooltip bubble */}
                    <div className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition">
                      <div className="text-xs px-2 py-1 rounded-lg bg-gray-950 text-white shadow">
                        {d.usage} kWh
                      </div>
                    </div>
                  </div>
                  <div className="text-[11px] sm:text-xs opacity-70 text-center mt-2">
                    {d.time}
                  </div>
                </div>
              ))}
            </div>

            <div className="relative mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm opacity-75">
              <div>
                Peak:{" "}
                <span className="font-semibold opacity-100">{maxUsage}</span>{" "}
                kWh • Avg:{" "}
                <span className="font-semibold opacity-100">{avg}</span> kWh •
                Low:{" "}
                <span className="font-semibold opacity-100">{minUsage}</span>{" "}
                kWh
              </div>
              <div className="text-xs opacity-60">
                Range: <span className="opacity-90">{range}</span>
              </div>
            </div>
          </div>
        </Card>

        {/* ALERTS */}
        <Card className="p-5 max-h-[60vh] sm:p-6 overflow-x-scroll">
          <div className="flex items-center justify-between mb-4">
            <div className="text-lg font-bold">Active Alerts</div>
            <Badge tone="high">{recentAlerts.length} new</Badge>
          </div>

          <div className="space-y-3">
            {recentAlerts.map((a) => (
              <div
                key={a.id}
                className={cx(
                  "rounded-3xl border border-gray-200/60 dark:border-gray-800/60 bg-white/45 dark:bg-gray-900/35",
                  "p-4 hover:shadow-sm transition relative overflow-hidden"
                )}
              >
                {/* priority accent */}
                <div
                  className={cx(
                    "absolute left-0 top-0 h-full w-1.5",
                    a.priority === "high"
                      ? "bg-rose-500"
                      : a.priority === "medium"
                      ? "bg-amber-500"
                      : "bg-emerald-500"
                  )}
                />

                <div className="pl-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-semibold truncate">{a.device}</div>
                      <div className="text-sm opacity-70 mt-1">{a.message}</div>
                    </div>
                    <div className="text-xs opacity-60 whitespace-nowrap">
                      {a.time}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mt-3">
                    <Badge>{a.building}</Badge>
                    <Badge tone={a.priority}>{a.priority}</Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/superadmin/alerts"
            className="mt-4 block text-center rounded-2xl border border-gray-200/70 dark:border-gray-800/70 py-2.5 hover:bg-gray-100/70 dark:hover:bg-gray-800/40 transition text-sm font-medium"
          >
            View all alerts →
          </Link>
        </Card>
      </div>

      {/* BOTTOM GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* RECENT USERS */}
        <Card className="p-5 sm:p-6 max-h-[60vh] overflow-x-scroll">
          <div className="flex items-center justify-between mb-4">
            <div className="text-lg font-bold">Recent Users</div>
            <Link
              href="/superadmin/users"
              className="text-sm text-blue-600 dark:text-blue-400
 hover:underline"
            >
              View all →
            </Link>
          </div>

          <div className="space-y-3">
            {[
              {
                id: 1,
                name: "John Smith",
                email: "john@smartatom.io",
                building: "Green Valley",
                status: "active",
                lastLogin: "2 min ago",
              },
              {
                id: 2,
                name: "Sarah Johnson",
                email: "sarah@smartatom.io",
                building: "Sky Towers",
                status: "active",
                lastLogin: "15 min ago",
              },
              {
                id: 3,
                name: "Mike Wilson",
                email: "mike@smartatom.io",
                building: "Ocean View",
                status: "inactive",
                lastLogin: "2 days ago",
              },
              {
                id: 4,
                name: "Emma Davis",
                email: "emma@smartatom.io",
                building: "Mountain Peak",
                status: "active",
                lastLogin: "1 hour ago",
              },
            ].map((u) => (
              <div
                key={u.id}
                className="rounded-3xl border border-gray-200/60 dark:border-gray-800/60 bg-white/45 dark:bg-gray-900/35 p-4 hover:bg-white/60 dark:hover:bg-gray-900/45 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold shrink-0">
                    {u.name.slice(0, 1)}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-semibold truncate">{u.name}</div>
                        <div className="text-sm opacity-60 truncate">
                          {u.email}
                        </div>
                      </div>
                      <Badge tone={u.status === "active" ? "low" : "neutral"}>
                        {u.status}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between mt-2 text-xs opacity-60">
                      <span className="truncate">{u.building}</span>
                      <span className="whitespace-nowrap">{u.lastLogin}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* DEVICE DISTRIBUTION */}
        <Card className="p-5 sm:p-6 max-h-[60vh] overflow-x-scroll">
          <div className="text-lg font-bold mb-4">Device Distribution</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {deviceTypes.map((d) => {
              const Icon = d.icon;
              const pct = Math.round((d.count / stats.activeDevices) * 100);
              return (
                <div
                  key={d.type}
                  className="rounded-3xl border border-gray-200/60 dark:border-gray-800/60 bg-white/45 dark:bg-gray-900/35 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cx(
                        "w-11 h-11 rounded-2xl bg-gradient-to-br flex items-center justify-center shadow",
                        d.pill
                      )}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-2xl font-bold">
                        {d.count.toLocaleString()}
                      </div>
                      <div className="text-sm opacity-70">{d.type}</div>
                    </div>
                  </div>

                  <div className="mt-3 h-2 rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
                    <div
                      className={cx(
                        "h-full rounded-full bg-gradient-to-r",
                        d.pill
                      )}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-2 text-xs opacity-60">
                    {pct}% of devices
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* SYSTEM HEALTH */}
        <Card className="p-5 sm:p-6 max-h-[60vh] overflow-x-scroll">
          <div className="text-lg font-bold mb-4">System Health</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                service: "API Server",
                status: "Healthy",
                uptime: "99.8%",
                icon: Server,
                tone: "text-blue-600 dark:text-blue-400",
              },
              {
                service: "Database",
                status: "Healthy",
                uptime: "99.9%",
                icon: Database,
                tone: "text-blue-600 dark:text-blue-400",
              },
              {
                service: "IoT Gateway",
                status: "Degraded",
                uptime: "85.2%",
                icon: Wifi,
                tone: "text-amber-500",
              },
              {
                service: "Cloud Sync",
                status: "Healthy",
                uptime: "98.7%",
                icon: Cloud,
                tone: "text-blue-600 dark:text-blue-400",
              },
              {
                service: "Global CDN",
                status: "Healthy",
                uptime: "99.5%",
                icon: Globe,
                tone: "text-blue-600 dark:text-blue-400",
              },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.service}
                  className="rounded-3xl border border-gray-200/60 dark:border-gray-800/60 bg-white/45 dark:bg-gray-900/35 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                      <Icon className={cx("w-6 h-6", s.tone)} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold truncate">{s.service}</div>
                      <div className={cx("text-sm", s.tone)}>{s.status}</div>
                      <div className="text-xs opacity-60">
                        {s.uptime} uptime
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <Link
            href="/superadmin/analytics"
            className="mt-4 inline-block text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            Open analytics →
          </Link>
        </Card>
      </div>
    </div>
  );
}
