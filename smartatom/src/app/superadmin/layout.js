"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Zap,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Search,
  Bell,
  Moon,
  Sun,
  UserCircle,
  BarChart3,
  Users,
  Building2,
  Cpu,
  AlertCircle,
  Activity,
  Download,
  Home,
} from "lucide-react";

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function SuperAdminLayout({ children }) {
  const pathname = usePathname();
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = useMemo(
    () => [
      { href: "/superadmin", label: "Overview", icon: BarChart3 },
      { href: "/superadmin/users", label: "Users", icon: Users },
      { href: "/superadmin/buildings", label: "Buildings", icon: Building2 },
      { href: "/superadmin/devices", label: "Devices", icon: Cpu },
      { href: "/superadmin/energy", label: "Energy", icon: Zap },
      { href: "/superadmin/alerts", label: "Alerts", icon: AlertCircle },
      { href: "/superadmin/analytics", label: "Analytics", icon: Activity },
      { href: "/superadmin/settings", label: "Settings", icon: Activity },
      { href: "/superadmin/reports", label: "Reports", icon: Download },
    ],
    []
  );

  const shellBg = darkMode
    ? "bg-[#070A13] text-gray-100"
    : "bg-gradient-to-br from-slate-50 via-white to-indigo-50 text-gray-900";

  const panelBg = darkMode ? "bg-gray-900/70" : "bg-white/70";
  const border = darkMode ? "border-gray-800" : "border-gray-200";
  const hover = darkMode ? "hover:bg-gray-800/60" : "hover:bg-gray-100/70";

  return (
    <div className={cx("min-h-screen", shellBg)}>
      {/* Mobile top bar */}
      <div
        className={cx(
          "lg:hidden sticky top-0 z-50 border-b backdrop-blur",
          border,
          panelBg
        )}
      >
        <div className="px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => setMobileOpen(true)}
            className={cx("p-2 rounded-lg", hover)}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <div
              className="w-9 h-9 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600
 flex items-center justify-center shadow"
            >
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <div className="font-bold">SmartAtom</div>
              <div className="text-xs opacity-60">Super Admin</div>
            </div>
          </div>

          <button
            onClick={() => setDarkMode((v) => !v)}
            className={cx("p-2 rounded-lg", hover)}
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-[60]">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <div
            className={cx(
              "absolute left-0 top-0 h-full w-80 max-w-[85%] border-r",
              border,
              panelBg,
              "backdrop-blur-xl"
            )}
          >
            <div
              className={cx(
                "p-4 border-b",
                border,
                "flex items-center justify-between"
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600
 flex items-center justify-center shadow"
                >
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-lg font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    SmartAtom
                  </div>
                  <div className="text-xs opacity-60">Admin Panel</div>
                </div>
              </div>
              <button
                className={cx("p-2 rounded-lg", hover)}
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="p-3 space-y-1">
              {nav.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cx(
                      "flex items-center gap-3 px-4 py-3 rounded-xl transition",
                      active
                        ? "bg-gradient-to-r from-blue-600/15 via-indigo-600/15 to-purple-600/15 text-blue-500 dark:text-blue-300 border border-blue-500/20"
                        : cx(hover, "text-gray-600 dark:text-gray-300")
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className={cx("p-4 border-t", border)}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center">
                  <UserCircle className="w-6 h-6 text-white" />
                </div>
                <div className="leading-tight">
                  <div className="font-semibold">Super Admin</div>
                  <div className="text-xs opacity-60">admin@smartatom.io</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop layout */}
      <div className="hidden lg:flex min-h-screen">
        <aside
          className={cx(
            "sticky top-0 h-screen flex flex-col border-r backdrop-blur-xl transition-all duration-300",
            border,
            panelBg,
            sidebarCollapsed ? "w-20" : "w-72"
          )}
        >
          {/* Logo */}
          <div className={cx("p-5 border-b", border)}>
            <div
              className={cx(
                "flex items-center",
                sidebarCollapsed ? "justify-center" : "justify-between"
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600
 flex items-center justify-center shadow"
                >
                  <Zap className="w-6 h-6 text-white" />
                </div>
                {!sidebarCollapsed && (
                  <div>
                    <div className="text-xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                      SmartAtom
                    </div>
                    <div className="text-xs opacity-60">Admin Panel</div>
                  </div>
                )}
              </div>

              <button
                onClick={() => setSidebarCollapsed((v) => !v)}
                className={cx("p-2 rounded-lg", hover)}
                aria-label="Collapse sidebar"
              >
                {sidebarCollapsed ? (
                  <ChevronRight className="w-4 h-4" />
                ) : (
                  <ChevronLeft className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 p-3 space-y-1">
            {nav.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cx(
                    "flex items-center rounded-xl transition",
                    sidebarCollapsed
                      ? "justify-center px-3 py-3"
                      : "px-4 py-3 gap-3",
                    active
                      ? "bg-gradient-to-r from-blue-600/15 via-indigo-600/15 to-purple-600/15 text-blue-500 dark:text-blue-300 border border-blue-500/20"
                      : cx(hover, "text-gray-600 dark:text-gray-300")
                  )}
                  title={sidebarCollapsed ? item.label : undefined}
                >
                  <Icon className="w-5 h-5" />
                  {!sidebarCollapsed && (
                    <span className="font-medium">{item.label}</span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className={cx("p-4 border-t", border)}>
            <div
              className={cx(
                "flex items-center",
                sidebarCollapsed ? "justify-center" : "gap-3"
              )}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center">
                <UserCircle className="w-6 h-6 text-white" />
              </div>
              {!sidebarCollapsed && (
                <div className="leading-tight">
                  <div className="font-semibold">Super Admin</div>
                  <div className="text-xs opacity-60">admin@smartatom.io</div>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 flex flex-col">
          <header
            className={cx(
              "sticky top-0 z-50 border-b backdrop-blur-xl",
              border,
              panelBg
            )}
          >
            <div className="px-6 py-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm opacity-70">
                  <Home className="w-4 h-4" />
                  <span className="truncate">
                    / Super Admin{" "}
                    {pathname === "/superadmin"
                      ? "/ Overview"
                      : pathname.replace("/superadmin", "")}
                  </span>
                </div>
                <h1 className="text-xl font-bold mt-1 truncate">
                  {pathname === "/superadmin"
                    ? "Dashboard Overview"
                    : nav.find((n) => n.href === pathname)?.label}
                </h1>
              </div>

              <div className="flex items-center gap-3">
                {/* Search */}
                <div className="hidden xl:block relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-60" />
                  <input
                    className={cx(
                      "pl-10 pr-4 py-2 w-72 text-sm rounded-xl border bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500",
                      border
                    )}
                    placeholder="Search users, buildings, devices..."
                  />
                </div>

                <button
                  onClick={() => setDarkMode((v) => !v)}
                  className={cx("p-2 rounded-xl", hover)}
                  aria-label="Toggle dark mode"
                >
                  {darkMode ? (
                    <Sun className="w-5 h-5" />
                  ) : (
                    <Moon className="w-5 h-5" />
                  )}
                </button>

                <button
                  className={cx("p-2 rounded-xl relative", hover)}
                  aria-label="Notifications"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
                </button>
              </div>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6">{children}</main>

          <footer
            className={cx(
              "px-6 py-4 border-t backdrop-blur-xl",
              border,
              panelBg
            )}
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-sm opacity-70">
              <div className="flex items-center gap-2">
                <div
                  className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600
 flex items-center justify-center"
                >
                  <Zap className="w-3 h-3 text-white" />
                </div>
                <span>© 2026 SmartAtom. All rights reserved.</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Last sync: 2 minutes ago</span>
                <span className="opacity-40">•</span>
                <span>API Version: 2.4.1</span>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Mobile main content (children) */}
      <div className="lg:hidden p-4 sm:p-6">{children}</div>
    </div>
  );
}
