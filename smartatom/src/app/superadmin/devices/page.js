'use client';

import { useState } from 'react';
import { 
  Cpu, 
  Wifi, 
  Battery, 
  Power, 
  Filter, 
  Download,
  Edit,
  Trash2,
  RefreshCw,
  Search,
  MoreVertical,
  AlertCircle,
  CheckCircle,
  XCircle,
  Clock,
  Thermometer,
  Lightbulb,
  Tv,
  Coffee,
  Wind,
  Zap
} from 'lucide-react';

export default function DevicesPage() {
  const [devices, setDevices] = useState([
    { id: 1, name: 'Living Room Light', type: 'light', building: 'Green Valley', apartment: 'A-504', status: 'online', power: '120W', lastActive: '2 min ago', battery: null },
    { id: 2, name: 'Master Bedroom AC', type: 'ac', building: 'Green Valley', apartment: 'A-504', status: 'online', power: '1500W', lastActive: 'Now', battery: null },
    { id: 3, name: 'Kitchen Lights', type: 'light', building: 'Sky Towers', apartment: 'B-210', status: 'offline', power: '100W', lastActive: '5 hours ago', battery: null },
    { id: 4, name: 'TV & Entertainment', type: 'tv', building: 'Ocean View', apartment: 'C-301', status: 'online', power: '350W', lastActive: 'Now', battery: null },
    { id: 5, name: 'Water Heater', type: 'heater', building: 'Mountain Peak', apartment: 'D-105', status: 'warning', power: '2000W', lastActive: '1 day ago', battery: '85%' },
    { id: 6, name: 'Coffee Maker', type: 'appliance', building: 'Green Valley', apartment: 'A-504', status: 'offline', power: '800W', lastActive: '3 hours ago', battery: '60%' },
    { id: 7, name: 'Security Camera', type: 'camera', building: 'Sky Towers', apartment: 'Lobby', status: 'online', power: '15W', lastActive: 'Now', battery: '45%' },
    { id: 8, name: 'HVAC System', type: 'ac', building: 'Ocean View', apartment: 'Common', status: 'maintenance', power: '3000W', lastActive: '30 min ago', battery: null },
    { id: 9, name: 'Refrigerator', type: 'appliance', building: 'Mountain Peak', apartment: 'D-105', status: 'online', power: '150W', lastActive: 'Now', battery: null },
    { id: 10, name: 'Smart Lock', type: 'lock', building: 'Green Valley', apartment: 'A-504', status: 'online', power: '5W', lastActive: '5 min ago', battery: '20%' },
  ]);

  const stats = {
    total: 8920,
    online: 7560,
    offline: 860,
    warning: 500
  };

  const deviceTypes = [
    { type: 'light', count: 2345, icon: Lightbulb, color: 'bg-yellow-500' },
    { type: 'ac', count: 1560, icon: Thermometer, color: 'bg-blue-500' },
    { type: 'appliance', count: 2890, icon: Coffee, color: 'bg-green-500' },
    { type: 'tv', count: 850, icon: Tv, color: 'bg-purple-500' },
    { type: 'camera', count: 625, icon: Wind, color: 'bg-gray-500' },
    { type: 'other', count: 650, icon: Cpu, color: 'bg-red-500' },
  ];

  const getDeviceIcon = (type) => {
    switch(type) {
      case 'light': return Lightbulb;
      case 'ac': return Thermometer;
      case 'tv': return Tv;
      case 'heater': return Zap;
      case 'appliance': return Coffee;
      case 'camera': return Wind;
      case 'lock': return Power;
      default: return Cpu;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'online': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'offline': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400';
      case 'warning': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'maintenance': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Device Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Monitor and manage all connected devices</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Devices</p>
              <p className="text-2xl font-bold mt-1">{stats.total.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <Cpu className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Online</p>
              <p className="text-2xl font-bold mt-1">{stats.online.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Offline</p>
              <p className="text-2xl font-bold mt-1">{stats.offline.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Needs Attention</p>
              <p className="text-2xl font-bold mt-1">{stats.warning.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Device Type Distribution */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-6">Device Type Distribution</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {deviceTypes.map((deviceType, index) => {
            const Icon = deviceType.icon;
            return (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 ${deviceType.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <p className="text-2xl font-bold">{deviceType.count.toLocaleString()}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">{deviceType.type}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search devices by name, building, or type..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Devices Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="text-left p-4 font-medium">Device</th>
                <th className="text-left p-4 font-medium">Type</th>
                <th className="text-left p-4 font-medium">Location</th>
                <th className="text-left p-4 font-medium">Power</th>
                <th className="text-left p-4 font-medium">Battery</th>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-left p-4 font-medium">Last Active</th>
                <th className="text-left p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {devices.map((device) => {
                const DeviceIcon = getDeviceIcon(device.type);
                return (
                  <tr key={device.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="p-4">
                      <div className="flex items-center">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center mr-3`}>
                          <DeviceIcon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium">{device.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">{device.type}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="capitalize">{device.type}</span>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="font-medium">{device.building}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{device.apartment}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center">
                        <Zap className="w-4 h-4 mr-2 text-gray-400" />
                        <span>{device.power}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      {device.battery ? (
                        <div className="flex items-center">
                          <Battery className="w-4 h-4 mr-2 text-gray-400" />
                          <span>{device.battery}</span>
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(device.status)}`}>
                        {device.status === 'online' && <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>}
                        {device.status === 'offline' && <div className="w-2 h-2 rounded-full bg-gray-500 mr-2"></div>}
                        {device.status === 'warning' && <div className="w-2 h-2 rounded-full bg-yellow-500 mr-2"></div>}
                        {device.status === 'maintenance' && <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>}
                        {device.status.charAt(0).toUpperCase() + device.status.slice(1)}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <Clock className="w-4 h-4 mr-2" />
                        {device.lastActive}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Showing 1 to 10 of {devices.length} devices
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
    </div>
  );
}