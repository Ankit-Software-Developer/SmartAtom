// app/user/layout.js
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // Add this import
import {
  Home,
  Plus,
  Zap,
  Bell,
  Settings,
  User,
  Power,
  Lightbulb,
  Thermometer,
  Tv,
  Coffee,
  Wind,
  Clock,
  Battery,
  Sun,
  Moon,
  BarChart3,
  Calendar,
  Download,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  Search,
  Filter,
  MoreVertical,
  MapPin,
  Users,
  Building2,
  Smartphone,
  CreditCard,
  HelpCircle,
  LogOut,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

export default function UserLayout({ children }) {
  const [user, setUser] = useState({
    name: "John Smith",
    email: "john@smartatom.io",
    plan: "Premium",
    buildings: 2,
    devices: 15,
  });

  const [darkMode, setDarkMode] = useState(false);
  const pathname = usePathname(); // Get current path

  // Determine active tab based on pathname
  const getActiveTab = () => {
    if (pathname.includes("/dashboard")) return "overview";
    if (pathname.includes("/buildings")) return "buildings";
    if (pathname.includes("/devices")) return "devices";
    if (pathname.includes("/energy")) return "energy";
    if (pathname.includes("/schedules")) return "schedules";
    if (pathname.includes("/reports")) return "reports";
    if (pathname.includes("/settings")) return "settings";
    return "overview";
  };

  const activeTab = getActiveTab();

  return (
    <div
      className={`min-h-screen ${
        darkMode
          ? "bg-gray-900"
          : "bg-gradient-to-br from-gray-50 via-white to-blue-50"
      }`}
    >
      {/* Top Navigation */}
      <header
        className={`sticky top-0 z-50 ${
          darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
        } border-b shadow-sm`}
      >
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo & Brand */}
            <div className="flex items-center">
              <Link
                href="/user/dashboard"
                className="flex items-center space-x-3"
              >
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
                  <p className="text-xs opacity-60">
                    Energy Management Dashboard
                  </p>
                </div>
              </Link>
            </div>

            {/* Right Side Controls */}
            <div className="flex items-center space-x-4">
              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg ${
                  darkMode
                    ? "bg-gray-700 hover:bg-gray-600"
                    : "bg-gray-100 hover:bg-gray-200"
                } transition`}
              >
                {darkMode ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>

              {/* Notifications */}
              <div className="relative">
                <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                </button>
              </div>

              {/* User Menu */}
              <div className="relative">
                <button className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs opacity-60">{user.email}</p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-1 border-b border-gray-200 dark:border-gray-700 -mb-px">
            {[
              { id: "overview", label: "Overview", href: "/user/dashboard" },
              {
                id: "buildings",
                label: "My Buildings",
                href: "/user/buildings",
              },
              { id: "devices", label: "Devices", href: "/user/devices" },
              { id: "energy", label: "Energy", href: "/user/energy" },
              { id: "schedules", label: "Schedules", href: "/user/schedules" },
              { id: "reports", label: "Reports", href: "/user/reports" },
              { id: "settings", label: "Settings", href: "/user/settings" },
            ].map((tab) => (
              <Link
                key={tab.id}
                href={tab.href}
                className={`flex items-center px-4 py-3 border-b-2 text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600 dark:text-blue-400"
                    : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <main className="px-4 sm:px-6 lg:px-8 py-6">{children}</main>

      {/* Bottom Navigation for Mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="flex justify-around items-center h-16">
          {[
            {
              id: "overview",
              icon: Home,
              label: "Home",
              href: "/user/dashboard",
            },
            {
              id: "buildings",
              icon: Building2,
              label: "Buildings",
              href: "/user/buildings",
            },
            {
              id: "devices",
              icon: Power,
              label: "Devices",
              href: "/user/devices",
            },
            { id: "energy", icon: Zap, label: "Energy", href: "/user/energy" },
            {
              id: "settings",
              icon: Settings,
              label: "Settings",
              href: "/user/settings",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`flex flex-col items-center p-2 ${
                  activeTab === item.id
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-gray-500 dark:text-gray-400"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs mt-1">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
