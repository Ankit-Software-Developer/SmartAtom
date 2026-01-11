'use client';

import { useState } from 'react';
import { 
  AlertCircle, 
  Bell, 
  Filter, 
  CheckCircle, 
  XCircle,
  Clock,
  Zap,
  Building2,
  User,
  Settings,
  MoreVertical,
  Eye,
  RotateCcw,
  Search,
  ChevronDown
} from 'lucide-react';

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'device', severity: 'high', title: 'Device Running Too Long', description: 'Water heater running for 6+ hours', building: 'Green Valley', apartment: 'A-504', time: '10 min ago', status: 'unread' },
    { id: 2, type: 'energy', severity: 'medium', title: 'Energy Spike Detected', description: 'Sudden increase in energy consumption', building: 'Sky Towers', apartment: 'All Floors', time: '25 min ago', status: 'read' },
    { id: 3, type: 'device', severity: 'high', title: 'Device Offline', description: 'HVAC system offline for 2 hours', building: 'Ocean View', apartment: 'Common', time: '1 hour ago', status: 'unread' },
    { id: 4, type: 'security', severity: 'low', title: 'Failed Login Attempts', description: '3 failed login attempts detected', building: 'All', apartment: 'System', time: '2 hours ago', status: 'read' },
    { id: 5, type: 'energy', severity: 'medium', title: 'Unusual Night Usage', description: 'High energy consumption during off-hours', building: 'Mountain Peak', apartment: 'D-105', time: '3 hours ago', status: 'unread' },
    { id: 6, type: 'device', severity: 'low', title: 'Battery Low', description: 'Smart lock battery at 20%', building: 'Green Valley', apartment: 'A-504', time: '5 hours ago', status: 'read' },
    { id: 7, type: 'system', severity: 'high', title: 'Connectivity Issue', description: 'IoT gateway connectivity degraded', building: 'Ocean View', apartment: 'System', time: '6 hours ago', status: 'unread' },
    { id: 8, type: 'device', severity: 'medium', title: 'Temperature Threshold Exceeded', description: 'Room temperature above 30°C', building: 'Sky Towers', apartment: 'B-210', time: '8 hours ago', status: 'read' },
  ]);

  const stats = {
    total: alerts.length,
    unread: alerts.filter(a => a.status === 'unread').length,
    high: alerts.filter(a => a.severity === 'high').length,
    today: 12
  };

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'low': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'device': return <Zap className="w-4 h-4" />;
      case 'energy': return <AlertCircle className="w-4 h-4" />;
      case 'security': return <User className="w-4 h-4" />;
      case 'system': return <Settings className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const markAsRead = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, status: 'read' } : alert
    ));
  };

  const markAllAsRead = () => {
    setAlerts(alerts.map(alert => ({ ...alert, status: 'read' })));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Alerts & Notifications</h1>
          <p className="text-gray-600 dark:text-gray-400">Monitor system alerts and user notifications</p>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={markAllAsRead}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <CheckCircle className="w-4 h-4" />
            <span>Mark All Read</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-lg hover:opacity-90">
            <Bell className="w-4 h-4" />
            <span>Alert Settings</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Alerts</p>
              <p className="text-2xl font-bold mt-1">{stats.total}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <Bell className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Unread Alerts</p>
              <p className="text-2xl font-bold mt-1">{stats.unread}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">High Priority</p>
              <p className="text-2xl font-bold mt-1">{stats.high}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Today</p>
              <p className="text-2xl font-bold mt-1">{stats.today}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search alerts..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              <Filter className="w-4 h-4" />
              <span>Filter by</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              All
            </button>
            <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              Unread
            </button>
            <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              High
            </button>
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-left p-4 font-medium">Alert</th>
                <th className="text-left p-4 font-medium">Location</th>
                <th className="text-left p-4 font-medium">Severity</th>
                <th className="text-left p-4 font-medium">Time</th>
                <th className="text-left p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {alerts.map((alert) => (
                <tr 
                  key={alert.id} 
                  className={`hover:bg-gray-50 dark:hover:bg-gray-700/50 ${alert.status === 'unread' ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}
                >
                  <td className="p-4">
                    {alert.status === 'unread' ? (
                      <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                    ) : (
                      <CheckCircle className="w-4 h-4 text-gray-400" />
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex items-start">
                      <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center mr-3">
                        {getTypeIcon(alert.type)}
                      </div>
                      <div>
                        <p className="font-medium">{alert.title}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{alert.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div>
                      <div className="flex items-center">
                        <Building2 className="w-4 h-4 mr-2 text-gray-400" />
                        <span>{alert.building}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{alert.apartment}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                      {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <Clock className="w-4 h-4 mr-2" />
                      {alert.time}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => markAsRead(alert.id)}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                        title="Mark as read"
                      >
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg" title="View details">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg" title="Acknowledge">
                        <RotateCcw className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Showing 1 to {alerts.length} of {stats.total} alerts
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              Previous
            </button>
            <button className="px-3 py-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-lg">
              1
            </button>
            <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              2
            </button>
            <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Alert Rules Panel */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-4">Alert Rules Configuration</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: 'Device Running Time', desc: 'Alert if device runs > 4 hours', active: true },
            { title: 'Energy Spike', desc: 'Alert if consumption spikes > 50%', active: true },
            { title: 'Device Offline', desc: 'Alert if device offline > 1 hour', active: true },
            { title: 'Temperature Alert', desc: 'Alert if temp > 30°C or < 15°C', active: false },
            { title: 'Low Battery', desc: 'Alert if battery < 25%', active: true },
            { title: 'Unusual Usage', desc: 'Alert during off-hours', active: true },
          ].map((rule, index) => (
            <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium">{rule.title}</h3>
                <div className={`w-3 h-3 rounded-full ${rule.active ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{rule.desc}</p>
              <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                Configure
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}