"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Zap,
  Power,
  CreditCard,
  AlertCircle,
  TrendingDown,
  TrendingUp,
  Building2,
  MapPin,
  Lightbulb,
  Wind,
  Tv,
  Thermometer,
  Coffee,
  Eye,
  Clock,
  Calendar,
  Download,
  Filter,
  Search,
  Home,
  Building,
  Warehouse,
  BuildingOffice2,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
} from "lucide-react";

export default function DashboardPage() {
  const [user, setUser] = useState({
    name: "John Smith",
    email: "john@smartatom.io",
    plan: "Premium",
    buildings: 2,
    devices: 15,
  });

  const [devices, setDevices] = useState([
    {
      id: 1,
      name: "Living Room Lights",
      type: "light",
      status: "on",
      power: 120,
      lastUsed: "2 hours ago",
      room: "Living Room",
      schedule: true,
    },
    {
      id: 2,
      name: "Master Bedroom AC",
      type: "ac",
      status: "on",
      power: 1500,
      lastUsed: "Now",
      room: "Bedroom",
      schedule: false,
    },
    {
      id: 3,
      name: "Kitchen Lights",
      type: "light",
      status: "off",
      power: 100,
      lastUsed: "5 hours ago",
      room: "Kitchen",
      schedule: true,
    },
    {
      id: 4,
      name: "TV & Entertainment",
      type: "tv",
      status: "on",
      power: 350,
      lastUsed: "Now",
      room: "Living Room",
      schedule: true,
    },
    {
      id: 5,
      name: "Water Heater",
      type: "heater",
      status: "off",
      power: 2000,
      lastUsed: "1 day ago",
      room: "Bathroom",
      schedule: false,
    },
    {
      id: 6,
      name: "Coffee Maker",
      type: "appliance",
      status: "off",
      power: 800,
      lastUsed: "3 hours ago",
      room: "Kitchen",
      schedule: true,
    },
    {
      id: 7,
      name: "Security Camera",
      type: "camera",
      status: "on",
      power: 15,
      lastUsed: "Now",
      room: "Entrance",
      schedule: true,
    },
    {
      id: 8,
      name: "Smart Lock",
      type: "lock",
      status: "on",
      power: 5,
      lastUsed: "5 min ago",
      room: "Main Door",
      schedule: false,
    },
  ]);

  const [buildings, setBuildings] = useState([
    {
      id: 1,
      name: "Green Valley Apartment",
      address: "123 Main St, San Francisco",
      type: "Apartment",
      units: 1,
      devices: 8,
      energy: 42.5,
      status: "active",
    },
    {
      id: 2,
      name: "Vacation Home",
      address: "456 Beach Rd, Malibu",
      type: "House",
      units: 1,
      devices: 7,
      energy: 18.2,
      status: "active",
    },
  ]);

  const [energyData, setEnergyData] = useState({
    today: 42.5,
    week: 298.3,
    month: 1250.8,
    savings: 15.2,
    peak: 420,
    average: 272,
  });

  const [forgottenDevices, setForgottenDevices] = useState([
    { id: 3, name: "Kitchen Lights", offSince: "5 hours", room: "Kitchen" },
    { id: 5, name: "Water Heater", offSince: "1 day", room: "Bathroom" },
  ]);

  const [recentActivity, setRecentActivity] = useState([
    {
      id: 1,
      action: "Living Room Lights turned ON",
      time: "2 min ago",
      device: "Light",
    },
    {
      id: 2,
      action: "Coffee Maker scheduled",
      time: "15 min ago",
      device: "Appliance",
    },
    {
      id: 3,
      action: "Energy report generated",
      time: "1 hour ago",
      device: "System",
    },
    {
      id: 4,
      action: "New device added",
      time: "2 hours ago",
      device: "Camera",
    },
    {
      id: 5,
      action: "Temperature adjusted",
      time: "3 hours ago",
      device: "AC",
    },
  ]);

  const [showAddBuilding, setShowAddBuilding] = useState(false);
  const [newBuilding, setNewBuilding] = useState({
    name: "",
    type: "apartment",
    address: "",
    units: 1,
  });

  const toggleDevice = (id) => {
    setDevices(
      devices.map((device) =>
        device.id === id
          ? { ...device, status: device.status === "on" ? "off" : "on" }
          : device
      )
    );
  };

  const getDeviceIcon = (type) => {
    switch (type) {
      case "light":
        return Lightbulb;
      case "ac":
        return Wind;
      case "tv":
        return Tv;
      case "heater":
        return Thermometer;
      case "appliance":
        return Coffee;
      case "camera":
        return Eye;
      case "lock":
        return Power;
      default:
        return Power;
    }
  };

  const getDeviceColor = (type) => {
    switch (type) {
      case "light":
        return "bg-yellow-500";
      case "ac":
        return "bg-blue-500";
      case "tv":
        return "bg-purple-500";
      case "heater":
        return "bg-red-500";
      case "appliance":
        return "bg-green-500";
      case "camera":
        return "bg-gray-500";
      case "lock":
        return "bg-indigo-500";
      default:
        return "bg-gray-500";
    }
  };

  const handleAddBuilding = (e) => {
    e.preventDefault();
    const newBuildingObj = {
      id: buildings.length + 1,
      ...newBuilding,
      devices: 0,
      energy: 0,
      status: "active",
    };
    setBuildings([...buildings, newBuildingObj]);
    setShowAddBuilding(false);
    setNewBuilding({ name: "", type: "apartment", address: "", units: 1 });
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">
                Welcome back, {user.name}! 👋
              </h2>
              <p className="text-blue-100">
                Monitor and control your home energy usage across{" "}
                {user.buildings} buildings
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-6">
              <div className="text-center">
                <div className="text-3xl font-bold">{user.devices}</div>
                <div className="text-sm text-blue-200">Devices</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">${energyData.savings}</div>
                <div className="text-sm text-blue-200">
                  Saved This Month
                </div>
              </div>
              <button
                onClick={() => setShowAddBuilding(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-emerald-50 transition"
              >
                <Plus className="w-4 h-4" />
                <span>Add Building</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="rounded-xl p-6 bg-white border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-60">Energy Today</p>
              <p className="text-2xl font-bold mt-2">{energyData.today} kWh</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <Zap className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingDown className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">-8%</span>
            <span className="opacity-60 ml-2">from yesterday</span>
          </div>
        </div>

        <div className="rounded-xl p-6 bg-white border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-60">Active Devices</p>
              <p className="text-2xl font-bold mt-2">
                {devices.filter((d) => d.status === "on").length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Power className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-sm opacity-60">
              of {devices.length} total devices
            </span>
          </div>
        </div>

        <div className="rounded-xl p-6 bg-white border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-60">Savings This Month</p>
              <p className="text-2xl font-bold mt-2">${energyData.savings}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">+12%</span>
            <span className="opacity-60 ml-2">from last month</span>
          </div>
        </div>

        <div className="rounded-xl p-6 bg-white border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-60">Forgot to Turn Off</p>
              <p className="text-2xl font-bold mt-2">
                {forgottenDevices.length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
          <div className="mt-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400">
              Requires attention
            </span>
          </div>
        </div>
      </div>

      {/* Buildings & Devices Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* My Buildings */}
        <div className="rounded-xl p-6 bg-white border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">My Buildings</h2>
            <Link
              href="/user/buildings"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {buildings.map((building) => (
              <div
                key={building.id}
                className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-emerald-900/30 flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-medium">{building.name}</h3>
                      <div className="flex items-center text-sm opacity-60 mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {building.address}
                      </div>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-sm">{building.devices} devices</span>
                        <span className="text-sm">{building.energy} kWh</span>
                      </div>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded text-xs ${
                      building.status === "active"
                        ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {building.status}
                  </span>
                </div>
              </div>
            ))}
            <button
              onClick={() => setShowAddBuilding(true)}
              className="w-full p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-emerald-900/5 transition-colors text-center"
            >
              <Plus className="w-6 h-6 text-gray-400 mx-auto mb-2" />
              <span className="text-sm font-medium">Add New Building</span>
            </button>
          </div>
        </div>

        {/* Device Control */}
        <div className="lg:col-span-2">
          <div className="rounded-xl p-6 bg-white border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Device Control</h2>
              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                  <Filter className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {devices.map((device) => {
                const Icon = getDeviceIcon(device.type);
                return (
                  <div
                    key={device.id}
                    className={`p-4 rounded-lg border ${
                      device.status === "on"
                        ? "border-blue-200 bg-blue-50 dark:bg-emerald-900/10 dark:border-emerald-800/30"
                        : "border-gray-200 dark:border-gray-700"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-10 h-10 rounded-lg ${getDeviceColor(
                            device.type
                          )} flex items-center justify-center`}
                        >
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-medium">{device.name}</h3>
                          <p className="text-sm opacity-60">{device.room}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleDevice(device.id)}
                        className={`w-14 h-7 rounded-full relative transition-all ${
                          device.status === "on"
                            ? "bg-emerald-500"
                            : "bg-gray-300 dark:bg-gray-600"
                        }`}
                      >
                        <div
                          className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${
                            device.status === "on" ? "right-1" : "left-1"
                          }`}
                        ></div>
                      </button>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span
                        className={`flex items-center ${
                          device.status === "on"
                            ? "text-green-600"
                            : "text-gray-500"
                        }`}
                      >
                        <Power className="w-3 h-3 mr-1" />
                        {device.status === "on" ? "Active" : "Inactive"}
                      </span>
                      <span className="flex items-center opacity-60">
                        <Zap className="w-3 h-3 mr-1" />
                        {device.power}W
                      </span>
                      <span className="flex items-center opacity-60">
                        <Clock className="w-3 h-3 mr-1" />
                        {device.lastUsed}
                      </span>
                    </div>
                    {device.schedule && (
                      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                        <span className="inline-flex items-center text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-1 rounded">
                          <Calendar className="w-3 h-3 mr-1" />
                          Scheduled
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Forgotten Devices & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Forgotten Devices Alert */}
        {forgottenDevices.length > 0 && (
          <div className="rounded-xl p-6 bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <div className="flex items-center mb-4">
              <AlertCircle className="w-6 h-6 text-orange-600 mr-2" />
              <h3 className="text-lg font-semibold">Forgot to Turn Off?</h3>
            </div>
            <p className="text-sm opacity-80 mb-4">
              These devices have been off for a while. Did you forget to
              turn them on?
            </p>
            <div className="space-y-3">
              {forgottenDevices.map((device) => (
                <div
                  key={device.id}
                  className="flex items-center justify-between p-3 bg-white/50 dark:bg-white/5 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{device.name}</p>
                    <p className="text-sm opacity-60">
                      {device.room} • Off for {device.offSince}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleDevice(device.id)}
                    className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded-lg text-sm font-medium hover:bg-orange-200 dark:hover:bg-orange-800/30"
                  >
                    Turn On
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Activity */}
        <div className="rounded-xl p-6 bg-white border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Recent Activity</h2>
            <Link
              href="/user/activity"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-emerald-900/30 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm opacity-60">{activity.device}</p>
                  </div>
                </div>
                <span className="text-sm opacity-60">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Energy Chart */}
      <div className="rounded-xl p-6 bg-white border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Daily Energy Usage</h2>
          <div className="flex items-center space-x-4">
            <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
              View Details
            </button>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="h-64">
          <div className="flex items-end h-48 space-x-2">
            {[65, 40, 85, 120, 95, 70, 50].map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-gradient-to-t from-blue-600 via-indigo-600 to-purple-600 rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                  style={{ height: `${value}px` }}
                  title={`${value} kWh`}
                ></div>
                <span className="mt-2 text-xs opacity-60">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
                <span>Energy Consumption (kWh)</span>
              </div>
              <div className="flex items-center space-x-4">
                <span>Peak: {energyData.peak} kWh</span>
                <span className="text-blue-500">
                  Avg: {energyData.average} kWh
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Building Modal */}
      {showAddBuilding && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="rounded-2xl bg-white dark:bg-gray-800 w-full max-w-md">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Add New Building</h3>
                <button
                  onClick={() => setShowAddBuilding(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <form onSubmit={handleAddBuilding} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Building Name
                  </label>
                  <input
                    type="text"
                    value={newBuilding.name}
                    onChange={(e) =>
                      setNewBuilding({ ...newBuilding, name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
                    placeholder="e.g., My Home, Office Building"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Building Type
                  </label>
                  <select
                    value={newBuilding.type}
                    onChange={(e) =>
                      setNewBuilding({ ...newBuilding, type: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
                  >
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="office">Office Building</option>
                    <option value="villa">Villa</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Address
                  </label>
                  <textarea
                    value={newBuilding.address}
                    onChange={(e) =>
                      setNewBuilding({
                        ...newBuilding,
                        address: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
                    rows="2"
                    placeholder="Full address including city and zip code"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Number of Units/Apartments
                  </label>
                  <input
                    type="number"
                    value={newBuilding.units}
                    onChange={(e) =>
                      setNewBuilding({
                        ...newBuilding,
                        units: parseInt(e.target.value) || 1,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
                    min="1"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button
                  type="button"
                  onClick={() => setShowAddBuilding(false)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-lg hover:opacity-90"
                >
                  Add Building
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}