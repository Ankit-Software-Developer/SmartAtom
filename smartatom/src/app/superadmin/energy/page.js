'use client';

import { useState } from 'react';
import { 
  Zap, 
  TrendingUp, 
  TrendingDown, 
  Download, 
  Filter, 
  Calendar,
  Building2,
  BarChart3,
  DollarSign,
  Battery,
  RefreshCw,
  MoreVertical
} from 'lucide-react';

export default function EnergyPage() {
  const [timeRange, setTimeRange] = useState('today');
  const [selectedBuilding, setSelectedBuilding] = useState('all');

  const energyData = {
    today: 25480,
    week: 178360,
    month: 763450,
    savings: 28.5,
    peak: 420,
    average: 272
  };

  const buildingStats = [
    { name: 'Green Valley', usage: 4200, trend: 'up', change: 5.2 },
    { name: 'Sky Towers', usage: 3800, trend: 'down', change: 2.8 },
    { name: 'Ocean View', usage: 3100, trend: 'up', change: 8.1 },
    { name: 'Mountain Peak', usage: 2600, trend: 'stable', change: 0 },
    { name: 'City Center', usage: 5200, trend: 'up', change: 12.4 },
  ];

  const hourlyData = [
    { hour: '00:00', usage: 120, cost: 24 },
    { hour: '04:00', usage: 80, cost: 16 },
    { hour: '08:00', usage: 350, cost: 70 },
    { hour: '12:00', usage: 420, cost: 84 },
    { hour: '16:00', usage: 380, cost: 76 },
    { hour: '20:00', usage: 280, cost: 56 },
  ];

  const timeRanges = [
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'year', label: 'This Year' },
  ];

  const buildings = [
    { id: 'all', label: 'All Buildings' },
    { id: 'green-valley', label: 'Green Valley' },
    { id: 'sky-towers', label: 'Sky Towers' },
    { id: 'ocean-view', label: 'Ocean View' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Energy Analytics</h1>
          <p className="text-gray-600 dark:text-gray-400">Monitor energy consumption and savings</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-lg hover:opacity-90">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Time Range Selector */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {timeRanges.map((range) => (
            <button
              key={range.id}
              onClick={() => setTimeRange(range.id)}
              className={`px-4 py-2 rounded-lg transition ${
                timeRange === range.id
                  ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white'
                  : 'border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={selectedBuilding}
            onChange={(e) => setSelectedBuilding(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
          >
            {buildings.map((building) => (
              <option key={building.id} value={building.id}>{building.label}</option>
            ))}
          </select>
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
            <Calendar className="w-4 h-4" />
            <span>Custom Range</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Energy Today</p>
              <p className="text-2xl font-bold mt-1">{energyData.today.toLocaleString()} kWh</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <Zap className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
            <span className="text-red-500">-5%</span>
            <span className="text-gray-600 dark:text-gray-400 ml-2">from yesterday</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Cost Saved</p>
              <p className="text-2xl font-bold mt-1">${energyData.savings}k</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">+12%</span>
            <span className="text-gray-600 dark:text-gray-400 ml-2">from last month</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Peak Usage</p>
              <p className="text-2xl font-bold mt-1">{energyData.peak} kWh</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400 mt-4">At 12:00 PM</div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Avg Usage</p>
              <p className="text-2xl font-bold mt-1">{energyData.average} kWh</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Battery className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingDown className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">-8%</span>
            <span className="text-gray-600 dark:text-gray-400 ml-2">optimized</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Energy Consumption Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Energy Consumption</h2>
            <button className="text-emerald-600 dark:text-emerald-400 hover:underline">View Details</button>
          </div>
          <div className="h-64">
            <div className="flex items-end h-48 space-x-2">
              {hourlyData.map((data, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-blue-600 via-indigo-600 to-purple-600 rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                    style={{ height: `${data.usage / 5}px` }}
                    title={`${data.usage} kWh - $${data.cost}`}
                  ></div>
                  <span className="mt-2 text-xs text-gray-600 dark:text-gray-400">{data.hour}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 mr-2"></div>
                  <span>Energy Consumption (kWh)</span>
                </div>
                <div className="flex items-center space-x-4">
                  <span>Peak: {energyData.peak} kWh</span>
                  <span className="text-green-500">Avg: {energyData.average} kWh</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Building Comparison */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Building Comparison</h2>
            <button className="text-emerald-600 dark:text-emerald-400 hover:underline">Compare</button>
          </div>
          <div className="space-y-4">
            {buildingStats.map((building, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50">
                <div className="flex items-center">
                  <Building2 className="w-5 h-5 text-gray-400 mr-3" />
                  <span className="font-medium">{building.name}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="font-medium">{building.usage.toLocaleString()} kWh</span>
                  <div className={`flex items-center px-2 py-1 rounded-full text-xs ${
                    building.trend === 'up' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                    building.trend === 'down' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                    'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'
                  }`}>
                    {building.trend === 'up' && <TrendingUp className="w-3 h-3 mr-1" />}
                    {building.trend === 'down' && <TrendingDown className="w-3 h-3 mr-1" />}
                    {building.change}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Energy Usage Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Detailed Energy Usage</h2>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="text-left p-4 font-medium">Time</th>
                <th className="text-left p-4 font-medium">Building</th>
                <th className="text-left p-4 font-medium">Energy (kWh)</th>
                <th className="text-left p-4 font-medium">Cost</th>
                <th className="text-left p-4 font-medium">Peak</th>
                <th className="text-left p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {hourlyData.map((data, index) => (
                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="p-4">
                    <span className="font-medium">{data.hour}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center">
                      <Building2 className="w-4 h-4 mr-2 text-gray-400" />
                      <span>Green Valley</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center">
                      <Zap className="w-4 h-4 mr-2 text-amber-500" />
                      <span>{data.usage} kWh</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center">
                      <DollarSign className="w-4 h-4 mr-2 text-green-500" />
                      <span>${data.cost}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    {data.usage === energyData.peak ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
                        Peak
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="p-4">
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}