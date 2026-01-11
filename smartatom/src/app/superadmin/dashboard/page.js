'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Users, 
  Building2, 
  Zap, 
  AlertCircle, 
  Activity,
  TrendingUp,
  TrendingDown,
  Shield,
  Settings,
  BarChart3,
  Clock,
  Power,
  Eye,
  EyeOff,
  Download,
  Filter,
  Search,
  MoreVertical,
  ChevronRight,
  CheckCircle,
  XCircle,
  Battery,
  Thermometer,
  Lightbulb,
  Tv,
  Cpu,
  Bell,
  UserCircle,
  LogOut,
  Moon,
  Sun,
  Home,
  Smartphone,
  Cloud,
  Wifi,
  Database,
  Server,
  Globe,
  BatteryCharging
} from 'lucide-react';

export default function SuperAdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 1542,
    activeUsers: 1248,
    totalBuildings: 89,
    activeDevices: 8920,
    energyToday: 25480,
    alerts: 12,
    savings: 28.5
  });

  const [recentAlerts, setRecentAlerts] = useState([
    { id: 1, type: 'device', building: 'Green Valley', device: 'Water Heater', message: 'Running for 6+ hours', time: '10 min ago', priority: 'high' },
    { id: 2, type: 'energy', building: 'Sky Towers', device: 'All Floors', message: 'Energy spike detected', time: '25 min ago', priority: 'medium' },
    { id: 3, type: 'device', building: 'Ocean View', device: 'HVAC System', message: 'Offline for 2 hours', time: '1 hour ago', priority: 'high' },
    { id: 4, type: 'user', building: 'All', device: 'System', message: '3 failed login attempts', time: '2 hours ago', priority: 'low' },
  ]);

  const [recentUsers, setRecentUsers] = useState([
    { id: 1, name: 'John Smith', email: 'john@smartatom.io', building: 'Green Valley', status: 'active', lastLogin: '2 min ago' },
    { id: 2, name: 'Sarah Johnson', email: 'sarah@smartatom.io', building: 'Sky Towers', status: 'active', lastLogin: '15 min ago' },
    { id: 3, name: 'Mike Wilson', email: 'mike@smartatom.io', building: 'Ocean View', status: 'inactive', lastLogin: '2 days ago' },
    { id: 4, name: 'Emma Davis', email: 'emma@smartatom.io', building: 'Mountain Peak', status: 'active', lastLogin: '1 hour ago' },
  ]);

  const [energyData, setEnergyData] = useState([
    { time: '00:00', usage: 120 },
    { time: '04:00', usage: 80 },
    { time: '08:00', usage: 350 },
    { time: '12:00', usage: 420 },
    { time: '16:00', usage: 380 },
    { time: '20:00', usage: 280 },
  ]);

  const [activeTab, setActiveTab] = useState('overview');
  const [darkMode, setDarkMode] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Mock data for device types
  const deviceTypes = [
    { type: 'lights', count: 2345, icon: Lightbulb, color: 'from-yellow-500 to-orange-500' },
    { type: 'ac', count: 1560, icon: Thermometer, color: 'from-blue-500 to-cyan-500' },
    { type: 'appliances', count: 2890, icon: Cpu, color: 'from-emerald-500 to-green-500' },
    { type: 'entertainment', count: 2125, icon: Tv, color: 'from-purple-500 to-pink-500' },
  ];

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        activeDevices: prev.activeDevices + (Math.random() > 0.5 ? 1 : -1),
        energyToday: prev.energyToday + Math.floor(Math.random() * 10)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`min-h-screen flex ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gradient-to-br from-gray-50 via-white to-blue-50 text-gray-900'}`}>
      {/* Sidebar */}
      <aside className={`${sidebarCollapsed ? 'w-20' : 'w-64'} ${darkMode ? 'bg-gray-800' : 'bg-white/80 backdrop-blur-sm'} border-r ${darkMode ? 'border-gray-700' : 'border-gray-200'} transition-all duration-300 flex flex-col`}>
        {/* Logo */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className={`flex items-center ${sidebarCollapsed ? 'justify-center' : 'justify-between'}`}>
            {!sidebarCollapsed && (
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center shadow-lg">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">SmartAtom</h1>
                  <p className="text-xs opacity-60">Admin Panel</p>
                </div>
              </div>
            )}
            {sidebarCollapsed && (
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center shadow-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
            )}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
            >
              <ChevronRight className={`w-4 h-4 transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3, active: true },
            { id: 'users', label: 'Users', icon: Users },
            { id: 'buildings', label: 'Buildings', icon: Building2 },
            { id: 'devices', label: 'Devices', icon: Cpu },
            { id: 'energy', label: 'Energy', icon: Zap },
            { id: 'alerts', label: 'Alerts', icon: AlertCircle },
            { id: 'analytics', label: 'Analytics', icon: Activity },
            { id: 'reports', label: 'Reports', icon: Download },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href="#"
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center ${sidebarCollapsed ? 'justify-center px-2' : 'px-4'} py-3 rounded-lg transition-all ${activeTab === item.id
                    ? 'bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 text-emerald-600 dark:text-emerald-400 border-l-4 border-emerald-500'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}
              >
                <Icon className="w-5 h-5" />
                {!sidebarCollapsed && <span className="ml-3 font-medium">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className={`flex items-center ${sidebarCollapsed ? 'justify-center' : 'justify-between'}`}>
            {!sidebarCollapsed && (
              <button className="flex items-center space-x-3 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg w-full">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 flex items-center justify-center">
                  <UserCircle className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium">Super Admin</p>
                  <p className="text-xs opacity-60">admin@smartatom.io</p>
                </div>
              </button>
            )}
            {sidebarCollapsed && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 flex items-center justify-center">
                <UserCircle className="w-5 h-5 text-white" />
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className={`sticky top-0 z-50 ${darkMode ? 'bg-gray-800/90 backdrop-blur-sm' : 'bg-white/90 backdrop-blur-sm'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} shadow-sm`}>
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              {/* Left side - Breadcrumb & Search */}
              <div className="flex items-center space-x-4">
                <div>
                  <h2 className="text-xl font-bold">Dashboard Overview</h2>
                  <div className="flex items-center space-x-2 text-sm opacity-60">
                    <Home className="w-4 h-4" />
                    <span>/</span>
                    <span>Super Admin</span>
                    <span>/</span>
                    <span className="text-emerald-600 dark:text-emerald-400">Dashboard</span>
                  </div>
                </div>
              </div>

              {/* Right side - Controls */}
              <div className="flex items-center space-x-4">
                {/* Search */}
                <div className="hidden md:block relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 opacity-60" />
                  <input
                    type="text"
                    placeholder="Search everything..."
                    className="pl-10 pr-4 py-2 w-64 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>

                {/* Dark Mode Toggle */}
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition`}
                >
                  {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>

                {/* Notifications */}
                <div className="relative">
                  <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition relative">
                    <Bell className="w-5 h-5" />
                    {stats.alerts > 0 && (
                      <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
                    )}
                  </button>
                </div>

                {/* Quick Stats */}
                <div className="hidden lg:flex items-center space-x-3 border-l border-gray-300 dark:border-gray-700 pl-4">
                  <div className="text-center">
                    <div className="text-xs opacity-60">Devices</div>
                    <div className="text-lg font-bold">{stats.activeDevices.toLocaleString()}</div>
                  </div>
                  <div className="h-6 w-px bg-gray-300 dark:bg-gray-700"></div>
                  <div className="text-center">
                    <div className="text-xs opacity-60">Energy</div>
                    <div className="text-lg font-bold">{stats.energyToday.toLocaleString()}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6">
          {/* Stats Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              {
                title: 'Total Users',
                value: stats.totalUsers,
                change: '+12%',
                trend: 'up',
                icon: Users,
                color: 'from-blue-500 to-cyan-500',
                description: 'Active in last 30 days'
              },
              {
                title: 'Buildings',
                value: stats.totalBuildings,
                change: '+3',
                trend: 'up',
                icon: Building2,
                color: 'from-purple-500 to-pink-500',
                description: 'Registered properties'
              },
              {
                title: 'Energy Today',
                value: `${stats.energyToday.toLocaleString()} kWh`,
                change: '-5%',
                trend: 'down',
                icon: Zap,
                color: 'from-yellow-500 to-orange-500',
                description: 'Total consumption'
              },
              {
                title: 'Active Alerts',
                value: stats.alerts,
                change: '+2',
                trend: 'up',
                icon: AlertCircle,
                color: 'from-red-500 to-rose-500',
                description: 'Requiring attention'
              },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800/50' : 'bg-white/80 backdrop-blur-sm'} border ${darkMode ? 'border-gray-700/50' : 'border-white/20'} shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]`}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm opacity-60 mb-1">{stat.title}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                    </div>
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm opacity-60">{stat.description}</span>
                    <div className={`flex items-center text-sm ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                      {stat.trend === 'up' ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                      <span>{stat.change}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Energy Chart */}
            <div className="lg:col-span-2">
              <div className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800/50' : 'bg-white/80 backdrop-blur-sm'} border ${darkMode ? 'border-gray-700/50' : 'border-white/20'} shadow-lg h-full`}>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-bold mb-1">Energy Consumption</h3>
                    <p className="text-sm opacity-60">Real-time energy usage across all buildings</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                      Today
                    </button>
                    <button className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                      Week
                    </button>
                    <button className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                      Month
                    </button>
                  </div>
                </div>
                <div className="h-64">
                  <div className="flex items-end h-48 space-x-2">
                    {energyData.map((data, index) => (
                      <div key={index} className="flex-1 group">
                        <div
                          className="w-full bg-gradient-to-t from-emerald-400 to-cyan-400 rounded-t-lg transition-all duration-300 group-hover:opacity-80 cursor-pointer"
                          style={{ height: `${data.usage / 5}px` }}
                          title={`${data.usage} kWh at ${data.time}`}
                        >
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs text-white text-center pt-1">
                            {data.usage}kWh
                          </div>
                        </div>
                        <span className="block mt-2 text-xs opacity-60 text-center">{data.time}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full bg-emerald-400 mr-2"></div>
                          <span className="text-sm">Energy Usage</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full bg-cyan-400 mr-2"></div>
                          <span className="text-sm">Predicted</span>
                        </div>
                      </div>
                      <div className="text-sm opacity-60">
                        Peak: 420 kWh • Avg: 272 kWh • Low: 80 kWh
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* System Status */}
            <div className="space-y-6">
              {/* Active Alerts */}
              <div className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800/50' : 'bg-white/80 backdrop-blur-sm'} border ${darkMode ? 'border-gray-700/50' : 'border-white/20'} shadow-lg`}>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold">Active Alerts</h3>
                  <span className="px-3 py-1 text-sm bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full">
                    {recentAlerts.length} New
                  </span>
                </div>
                <div className="space-y-4">
                  {recentAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-start p-4 rounded-xl bg-gradient-to-r from-red-500/5 to-rose-500/5 border border-red-200 dark:border-red-800/30">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${alert.priority === 'high' ? 'bg-red-500/20' : 'bg-amber-500/20'}`}>
                        <AlertCircle className={`w-5 h-5 ${alert.priority === 'high' ? 'text-red-500' : 'text-amber-500'}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold">{alert.device}</p>
                            <p className="text-sm opacity-60 mt-1">{alert.message}</p>
                          </div>
                          <span className="text-xs opacity-60">{alert.time}</span>
                        </div>
                        <div className="flex items-center mt-2">
                          <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">{alert.building}</span>
                          <span className={`ml-2 text-xs px-2 py-1 rounded ${alert.priority === 'high' ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' : 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'}`}>
                            {alert.priority}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-6 py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition text-sm font-medium">
                  View All Alerts →
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Users */}
            <div className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800/50' : 'bg-white/80 backdrop-blur-sm'} border ${darkMode ? 'border-gray-700/50' : 'border-white/20'} shadow-lg`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Recent Users</h3>
                <Link href="/superadmin/users" className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline">
                  View All →
                </Link>
              </div>
              <div className="space-y-4">
                {recentUsers.map((user) => (
                  <div key={user.id} className="flex items-center p-4 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-all duration-200">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 flex items-center justify-center text-white font-bold text-lg">
                      {user.name.charAt(0)}
                    </div>
                    <div className="ml-4 flex-1">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-semibold">{user.name}</p>
                          <p className="text-sm opacity-60">{user.email}</p>
                        </div>
                        <span className={`px-3 py-1 text-xs rounded-full ${user.status === 'active' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}`}>
                          {user.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm opacity-60">{user.building}</span>
                        <span className="text-xs opacity-60">{user.lastLogin}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Device Distribution */}
            <div className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800/50' : 'bg-white/80 backdrop-blur-sm'} border ${darkMode ? 'border-gray-700/50' : 'border-white/20'} shadow-lg`}>
              <h3 className="text-lg font-bold mb-6">Device Distribution</h3>
              <div className="grid grid-cols-2 gap-4">
                {deviceTypes.map((device, index) => {
                  const Icon = device.icon;
                  return (
                    <div key={index} className={`p-4 rounded-xl bg-gradient-to-br ${device.color} bg-opacity-10 border border-white/20`}>
                      <div className="flex items-center mb-3">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${device.color} flex items-center justify-center mr-3`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold">{device.count.toLocaleString()}</p>
                          <p className="text-sm opacity-80 capitalize">{device.type}</p>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-full rounded-full bg-gradient-to-r ${device.color}`}
                          style={{ width: `${(device.count / 8920) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Actions */}
            <div className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800/50' : 'bg-white/80 backdrop-blur-sm'} border ${darkMode ? 'border-gray-700/50' : 'border-white/20'} shadow-lg`}>
              <h3 className="text-lg font-bold mb-6">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Users, label: 'Add User', color: 'from-blue-500 to-cyan-500', href: '#' },
                  { icon: Building2, label: 'New Building', color: 'from-purple-500 to-pink-500', href: '#' },
                  { icon: Settings, label: 'Settings', color: 'from-gray-600 to-gray-800', href: '#' },
                  { icon: Download, label: 'Export Data', color: 'from-emerald-500 to-green-500', href: '#' },
                  { icon: Shield, label: 'Security', color: 'from-red-500 to-rose-500', href: '#' },
                  { icon: BarChart3, label: 'Reports', color: 'from-amber-500 to-orange-500', href: '#' },
                ].map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={index}
                      className="group"
                    >
                      <div className={`p-4 rounded-xl bg-gradient-to-br ${action.color} bg-opacity-5 hover:bg-opacity-10 border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105`}>
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <p className="text-sm font-medium text-center">{action.label}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* System Health Bar */}
          <div className="mt-8">
            <div className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800/50' : 'bg-white/80 backdrop-blur-sm'} border ${darkMode ? 'border-gray-700/50' : 'border-white/20'} shadow-lg`}>
              <h3 className="text-lg font-bold mb-6">System Health</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { service: 'API Server', status: 'Healthy', uptime: '99.8%', icon: Server, color: 'text-green-500' },
                  { service: 'Database', status: 'Healthy', uptime: '99.9%', icon: Database, color: 'text-green-500' },
                  { service: 'IoT Gateway', status: 'Degraded', uptime: '85.2%', icon: Wifi, color: 'text-amber-500' },
                  { service: 'Cloud Sync', status: 'Healthy', uptime: '98.7%', icon: Cloud, color: 'text-green-500' },
                  { service: 'Global CDN', status: 'Healthy', uptime: '99.5%', icon: Globe, color: 'text-green-500' },
                ].map((sys, index) => {
                  const Icon = sys.icon;
                  return (
                    <div key={index} className="text-center group">
                      <div className={`w-16 h-16 rounded-2xl ${sys.status === 'Healthy' ? 'bg-green-500/10' : 'bg-amber-500/10'} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                        <Icon className={`w-8 h-8 ${sys.color}`} />
                      </div>
                      <p className="font-semibold mb-1">{sys.service}</p>
                      <p className={`text-sm mb-1 ${sys.color}`}>{sys.status}</p>
                      <p className="text-xs opacity-60">{sys.uptime} uptime</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className={`px-6 py-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'} ${darkMode ? 'bg-gray-800/90' : 'bg-white/90'} backdrop-blur-sm`}>
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center">
                <Zap className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm opacity-60">© 2024 SmartAtom. All rights reserved.</span>
            </div>
            <div className="flex items-center space-x-6 text-sm opacity-60">
              <span>Last sync: 2 minutes ago</span>
              <span>•</span>
              <span>API Version: 2.4.1</span>
              <span>•</span>
              <span>Connected devices: {stats.activeDevices.toLocaleString()}</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}