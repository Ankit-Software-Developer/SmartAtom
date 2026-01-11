'use client';

import { useState, useEffect } from 'react';
import {
  Calendar,
  Plus,
  Clock,
  Power,
  Zap,
  Sun,
  Moon,
  Home,
  Coffee,
  Tv,
  Thermometer,
  Edit,
  Trash2,
  Play,
  Pause,
  MoreVertical,
  Bell,
  Repeat,
  CheckCircle,
  XCircle,
  ChevronDown,
  Filter,
  Search,
  Leaf,
  Building
} from 'lucide-react';

export default function SchedulesPage() {
  const [schedules, setSchedules] = useState([
    {
      id: 1,
      name: 'Morning Routine',
      enabled: true,
      type: 'routine',
      devices: ['Living Room Lights', 'Coffee Maker', 'Thermostat'],
      time: '07:00 AM',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      action: 'turn_on',
      building: 'Green Valley Apartment'
    },
    {
      id: 2,
      name: 'Bedtime',
      enabled: true,
      type: 'routine',
      devices: ['All Lights', 'TV', 'Security System'],
      time: '11:00 PM',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      action: 'turn_off',
      building: 'Green Valley Apartment'
    },
    {
      id: 3,
      name: 'Work Hours',
      enabled: true,
      type: 'energy',
      devices: ['Non-essential Devices'],
      time: '09:00 AM - 05:00 PM',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      action: 'power_save',
      building: 'All Buildings'
    },
    {
      id: 4,
      name: 'Weekend Mode',
      enabled: false,
      type: 'routine',
      devices: ['Entertainment System', 'Lights'],
      time: '08:00 AM',
      days: ['Sat', 'Sun'],
      action: 'turn_on',
      building: 'Vacation Beach House'
    },
    {
      id: 5,
      name: 'Away Mode',
      enabled: true,
      type: 'security',
      devices: ['Security Lights', 'Cameras', 'Smart Lock'],
      time: 'When Away',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      action: 'activate',
      building: 'All Buildings'
    },
    {
      id: 6,
      name: 'Energy Saver',
      enabled: true,
      type: 'energy',
      devices: ['AC', 'Water Heater', 'Pool Pump'],
      time: '02:00 PM - 04:00 PM',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      action: 'reduce_power',
      building: 'Green Valley Apartment'
    }
  ]);

  const [showAddSchedule, setShowAddSchedule] = useState(false);
  const [viewMode, setViewMode] = useState('active'); // 'active', 'inactive', 'all'
  const [mounted, setMounted] = useState(false);

  // This fixes hydration errors by only rendering after component mounts
  useEffect(() => {
    setMounted(true);
  }, []);

  const scheduleStats = {
    total: schedules.length,
    active: schedules.filter(s => s.enabled).length,
    routines: schedules.filter(s => s.type === 'routine').length,
    energy: schedules.filter(s => s.type === 'energy').length
  };

  const getScheduleIcon = (type) => {
    switch (type) {
      case 'routine': return Clock;
      case 'energy': return Zap;
      case 'security': return Bell;
      default: return Calendar;
    }
  };

  const getActionColor = (action) => {
    switch (action) {
      case 'turn_on': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'turn_off': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'power_save': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'activate': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getActionText = (action) => {
    switch (action) {
      case 'turn_on': return 'Turn On';
      case 'turn_off': return 'Turn Off';
      case 'power_save': return 'Power Save';
      case 'activate': return 'Activate';
      case 'reduce_power': return 'Reduce Power';
      default: return 'Custom';
    }
  };

  const toggleSchedule = (id) => {
    setSchedules(schedules.map(schedule =>
      schedule.id === id
        ? { ...schedule, enabled: !schedule.enabled }
        : schedule
    ));
  };

  const filteredSchedules = schedules.filter(schedule => {
    if (viewMode === 'active') return schedule.enabled;
    if (viewMode === 'inactive') return !schedule.enabled;
    return true;
  });

  // Don't render anything until mounted to prevent hydration mismatch
  if (!mounted) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Smart Schedules</h1>
            <p className="text-gray-600 dark:text-gray-400">Automate your devices with smart schedules</p>
          </div>
          <div className="h-10 w-40 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-2"></div>
              <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Smart Schedules</h1>
          <p className="text-gray-600 dark:text-gray-400">Automate your devices with smart schedules</p>
        </div>
        <button
          onClick={() => setShowAddSchedule(true)}
          className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Create Schedule</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Schedules</p>
              <p className="text-2xl font-bold mt-1">{scheduleStats.total}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active</p>
              <p className="text-2xl font-bold mt-1">{scheduleStats.active}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <Play className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Routines</p>
              <p className="text-2xl font-bold mt-1">{scheduleStats.routines}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Energy Saves</p>
              <p className="text-2xl font-bold mt-1">{scheduleStats.energy}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <Zap className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search schedules..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('all')}
              className={`px-4 py-2 rounded-lg transition ${viewMode === 'all'
                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                  : 'border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
            >
              All
            </button>
            <button
              onClick={() => setViewMode('active')}
              className={`px-4 py-2 rounded-lg transition ${viewMode === 'active'
                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                  : 'border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
            >
              Active
            </button>
            <button
              onClick={() => setViewMode('inactive')}
              className={`px-4 py-2 rounded-lg transition ${viewMode === 'inactive'
                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                  : 'border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
            >
              Inactive
            </button>
          </div>
        </div>
      </div>

      {/* Schedules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchedules.map((schedule) => {
          const ScheduleIcon = getScheduleIcon(schedule.type);
          return (
            <div key={schedule.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow">
              {/* Schedule Header */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                      <ScheduleIcon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">{schedule.name}</h3>
                      <div className="flex items-center mt-2">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getActionColor(schedule.action)}`}>
                          {getActionText(schedule.action)}
                        </span>
                        <span className={`ml-2 inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${schedule.enabled
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                            : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                          }`}>
                          {schedule.enabled ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Schedule Details */}
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 text-gray-400 mr-3" />
                    <div>
                      <p className="font-medium">{schedule.time}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Time</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <Repeat className="w-5 h-5 text-gray-400 mr-3" />
                    <div>
                      <div className="flex flex-wrap gap-1">
                        {schedule.days.map((day, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs">
                            {day}
                          </span>
                        ))}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Days</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <Home className="w-5 h-5 text-gray-400 mr-3" />
                    <div>
                      <p className="font-medium">{schedule.building}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Building</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-2">Devices ({schedule.devices.length})</p>
                    <div className="flex flex-wrap gap-2">
                      {schedule.devices.map((device, index) => (
                        <span key={index} className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full text-xs">
                          {device}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => toggleSchedule(schedule.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${schedule.enabled
                        ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 hover:bg-red-200'
                        : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 hover:bg-emerald-200'
                      }`}
                  >
                    {schedule.enabled ? (
                      <>
                        <Pause className="w-4 h-4" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        <span>Activate</span>
                      </>
                    )}
                  </button>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Add Schedule Card */}
        <button
          onClick={() => setShowAddSchedule(true)}
          className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/5 transition-colors"
        >
          <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Create New Schedule</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Automate your devices with smart scheduling</p>
        </button>
      </div>

      {/* Pre-built Templates */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-6">Pre-built Schedule Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Eco Mode', desc: 'Reduce energy during peak hours', icon: Leaf, color: 'bg-green-500' },
            { title: 'Vacation Mode', desc: 'Security and minimal energy use', icon: Home, color: 'bg-blue-500' },
            { title: 'Work From Home', desc: 'Optimized for productivity', icon: Coffee, color: 'bg-amber-500' },
            { title: 'Movie Night', desc: 'Perfect entertainment setup', icon: Tv, color: 'bg-purple-500' },
          ].map((template, index) => {
            const Icon = template.icon;
            return (
              <button key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 transition-colors text-left">
                <div className={`w-12 h-12 ${template.color} rounded-lg flex items-center justify-center mb-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-medium">{template.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{template.desc}</p>
                <button className="mt-4 text-sm text-blue-600 dark:text-blue-400 hover:underline">
                  Use Template
                </button>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}