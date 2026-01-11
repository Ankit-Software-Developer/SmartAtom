'use client';

import { useState } from 'react';
import {
  Zap,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  Download,
  Filter,
  Building2,
  BarChart3,
  PieChart,
  Battery,
  Clock,
  Activity,
  Target,
  Leaf,
  Award,
  RefreshCw,
  Eye,
  Share2,
  MoreVertical,
  Thermometer,
  Power
} from 'lucide-react';

export default function EnergyPage() {
  const [timeRange, setTimeRange] = useState('week');
  const [selectedBuilding, setSelectedBuilding] = useState('all');

  const energyData = {
    today: {
      usage: 42.5,
      cost: 8.5,
      peak: 6.2,
      savings: 2.1,
      trend: 'down'
    },
    week: {
      usage: 298.3,
      cost: 59.7,
      peak: 8.5,
      savings: 15.2,
      trend: 'up'
    },
    month: {
      usage: 1250.8,
      cost: 250.2,
      peak: 10.2,
      savings: 85.5,
      trend: 'up'
    }
  };

  const buildingEnergy = [
    { name: 'Green Valley Apartment', usage: 42.5, percentage: 65, trend: 'down', color: 'bg-emerald-500' },
    { name: 'Vacation Beach House', usage: 18.2, percentage: 28, trend: 'up', color: 'bg-blue-500' },
    { name: 'Downtown Office', usage: 8.6, percentage: 7, trend: 'stable', color: 'bg-purple-500' }
  ];

  const hourlyUsage = [
    { hour: '12 AM', usage: 0.8 },
    { hour: '2 AM', usage: 0.5 },
    { hour: '4 AM', usage: 0.6 },
    { hour: '6 AM', usage: 1.2 },
    { hour: '8 AM', usage: 3.5 },
    { hour: '10 AM', usage: 4.2 },
    { hour: '12 PM', usage: 5.8 },
    { hour: '2 PM', usage: 6.2 },
    { hour: '4 PM', usage: 7.1 },
    { hour: '6 PM', usage: 8.5 },
    { hour: '8 PM', usage: 7.3 },
    { hour: '10 PM', usage: 3.8 }
  ];

  const peakHours = [
    { hour: '6 PM - 7 PM', usage: '8.5 kWh', cost: '$1.70' },
    { hour: '5 PM - 6 PM', usage: '7.8 kWh', cost: '$1.56' },
    { hour: '7 PM - 8 PM', usage: '7.3 kWh', cost: '$1.46' }
  ];

  const efficiencyTips = [
    { title: 'Turn off unused lights', savings: 'Save up to $15/month', icon: Zap },
    { title: 'Adjust thermostat', savings: 'Save up to $25/month', icon: Thermometer },
    { title: 'Unplug idle devices', savings: 'Save up to $10/month', icon: Power },
    { title: 'Use off-peak hours', savings: 'Save up to $20/month', icon: Clock }
  ];

  const timeRanges = [
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'year', label: 'This Year' }
  ];

  const buildings = [
    { id: 'all', label: 'All Buildings' },
    { id: 'green-valley', label: 'Green Valley Apartment' },
    { id: 'beach-house', label: 'Vacation Beach House' },
    { id: 'office', label: 'Downtown Office' }
  ];

  const currentData = energyData[timeRange];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Energy Analytics</h1>
          <p className="text-gray-600 dark:text-gray-400">Monitor and optimize your energy consumption</p>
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

      {/* Time Range & Building Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          {timeRanges.map((range) => (
            <button
              key={range.id}
              onClick={() => setTimeRange(range.id)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition ${timeRange === range.id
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

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Energy Usage</p>
              <p className="text-2xl font-bold mt-1">{currentData.usage.toLocaleString()} kWh</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <Zap className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            {currentData.trend === 'up' ? (
              <TrendingUp className="w-4 h-4 text-red-500 mr-1" />
            ) : (
              <TrendingDown className="w-4 h-4 text-green-500 mr-1" />
            )}
            <span className={currentData.trend === 'up' ? 'text-red-500' : 'text-green-500'}>
              {currentData.trend === 'up' ? '+8%' : '-5%'}
            </span>
            <span className="text-gray-600 dark:text-gray-400 ml-2">from previous period</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Estimated Cost</p>
              <p className="text-2xl font-bold mt-1">${currentData.cost.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              @ $0.20 per kWh
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Peak Usage</p>
              <p className="text-2xl font-bold mt-1">{currentData.peak} kWh</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <Activity className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Highest hourly consumption
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Savings</p>
              <p className="text-2xl font-bold mt-1">${currentData.savings.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">+12%</span>
            <span className="text-gray-600 dark:text-gray-400 ml-2">efficiency</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Usage Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Hourly Energy Consumption</h2>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Eye className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="h-64">
            <div className="flex items-end h-48 space-x-1">
              {hourlyUsage.map((data, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-blue-600 via-indigo-600 to-purple-600 rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                    style={{ height: `${data.usage * 6}px` }}
                    title={`${data.usage} kWh at ${data.hour}`}
                  ></div>
                  <span className="mt-2 text-xs text-gray-600 dark:text-gray-400">{data.hour}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 mr-2"></div>
                  <span>Energy Usage (kWh)</span>
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  Peak: 8.5 kWh at 6 PM
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Building Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Usage by Building</h2>
            <button className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline">
              View Details
            </button>
          </div>
          <div className="space-y-4">
            {buildingEnergy.map((building, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Building2 className="w-4 h-4 mr-2 text-gray-400" />
                    <span className="font-medium">{building.name}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="font-medium">{building.usage} kWh</span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">{building.percentage}%</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-full rounded-full ${building.color}`}
                    style={{ width: `${building.percentage}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {building.trend === 'up' ? 'Increased' : building.trend === 'down' ? 'Decreased' : 'Stable'}
                  </span>
                  <span className={building.trend === 'up' ? 'text-red-500' : building.trend === 'down' ? 'text-green-500' : 'text-gray-500'}>
                    {building.trend === 'up' ? '+5%' : building.trend === 'down' ? '-3%' : '0%'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Peak Hours & Efficiency Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Peak Hours */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Peak Usage Hours</h2>
            <span className="text-sm px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full">
              Avoid These Times
            </span>
          </div>
          <div className="space-y-4">
            {peakHours.map((peak, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div>
                  <p className="font-medium">{peak.hour}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Peak consumption period</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{peak.usage}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{peak.cost}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-sm text-blue-700 dark:text-blue-300">
              💡 Tip: Shift non-essential usage to off-peak hours (10 PM - 6 AM) to save up to 30% on costs.
            </p>
          </div>
        </div>

        {/* Efficiency Tips */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Energy Efficiency Tips</h2>
            <Award className="w-5 h-5 text-blue-500" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {efficiencyTips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 transition-colors">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-emerald-900/30 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-medium">{tip.title}</h3>
                      <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">{tip.savings}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <button className="w-full mt-6 py-3 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/5 transition-colors">
            <span className="text-blue-600 dark:text-blue-400 font-medium">View More Tips</span>
          </button>
        </div>
      </div>

      {/* Energy Goals */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h2 className="text-xl font-bold mb-2">Energy Saving Goal</h2>
            <p className="text-emerald-100">You've saved 65% of your monthly target</p>
          </div>
          <div className="mt-4 md:mt-0">
            <div className="relative w-48 h-48 mx-auto">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                {/* Background circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="8"
                />
                {/* Progress circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="white"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="283"
                  strokeDashoffset="283"
                  style={{ strokeDashoffset: '283 - (283 * 0.65)' }}
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold">65%</span>
                <span className="text-sm opacity-90">of goal</span>
              </div>
            </div>
            <div className="text-center mt-4">
              <p className="text-lg font-bold">${currentData.savings.toLocaleString()} Saved</p>
              <p className="text-sm opacity-90">Target: ${(currentData.savings / 0.65).toFixed(0)} this month</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}