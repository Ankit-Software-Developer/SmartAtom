'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Power,
  Lightbulb,
  Wind,
  Tv,
  Thermometer,
  Coffee,
  Eye,
  Zap,
  Clock,
  Calendar,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle,
  ChevronDown,
  Building2,
  MapPin,
  Home,
  Battery,
  Shield,
  Lock,
  Mic,
  Volume2,
  Sun,
  Moon,
  Fan,
  Refrigerator,
  WashingMachine,
  Microwave,
  Router,
  Smartphone,
  Tablet,
  Laptop,
  Gamepad2,
  Speaker,
  Camera,
  DoorOpen,
} from 'lucide-react';

export default function DevicesPage() {
  const [devices, setDevices] = useState([
    {
      id: 1,
      name: 'Living Room Lights',
      type: 'light',
      category: 'Lighting',
      status: 'on',
      power: 120,
      lastUsed: '2 hours ago',
      building: 'Green Valley Apartment',
      room: 'Living Room',
      schedule: true,
      connection: 'wifi',
      battery: null,
      temperature: null,
      brightness: 75,
      color: '#FFD700',
    },
    {
      id: 2,
      name: 'Master Bedroom AC',
      type: 'ac',
      category: 'Climate',
      status: 'on',
      power: 1500,
      lastUsed: 'Now',
      building: 'Green Valley Apartment',
      room: 'Master Bedroom',
      schedule: false,
      connection: 'wifi',
      battery: null,
      temperature: 22,
      brightness: null,
      color: null,
    },
    {
      id: 3,
      name: 'Kitchen Lights',
      type: 'light',
      category: 'Lighting',
      status: 'off',
      power: 100,
      lastUsed: '5 hours ago',
      building: 'Green Valley Apartment',
      room: 'Kitchen',
      schedule: true,
      connection: 'zigbee',
      battery: null,
      temperature: null,
      brightness: 0,
      color: '#FFFFFF',
    },
    {
      id: 4,
      name: 'Smart TV',
      type: 'tv',
      category: 'Entertainment',
      status: 'on',
      power: 350,
      lastUsed: 'Now',
      building: 'Green Valley Apartment',
      room: 'Living Room',
      schedule: true,
      connection: 'wifi',
      battery: null,
      temperature: null,
      brightness: 60,
      color: null,
    },
    {
      id: 5,
      name: 'Water Heater',
      type: 'heater',
      category: 'Appliances',
      status: 'off',
      power: 2000,
      lastUsed: '1 day ago',
      building: 'Green Valley Apartment',
      room: 'Bathroom',
      schedule: false,
      connection: 'wifi',
      battery: null,
      temperature: 40,
      brightness: null,
      color: null,
    },
    {
      id: 6,
      name: 'Coffee Maker',
      type: 'appliance',
      category: 'Appliances',
      status: 'off',
      power: 800,
      lastUsed: '3 hours ago',
      building: 'Green Valley Apartment',
      room: 'Kitchen',
      schedule: true,
      connection: 'bluetooth',
      battery: null,
      temperature: null,
      brightness: null,
      color: null,
    },
    {
      id: 7,
      name: 'Security Camera',
      type: 'camera',
      category: 'Security',
      status: 'on',
      power: 15,
      lastUsed: 'Now',
      building: 'Green Valley Apartment',
      room: 'Entrance',
      schedule: true,
      connection: 'wifi',
      battery: 85,
      temperature: null,
      brightness: null,
      color: null,
    },
    {
      id: 8,
      name: 'Smart Lock',
      type: 'lock',
      category: 'Security',
      status: 'on',
      power: 5,
      lastUsed: '5 min ago',
      building: 'Green Valley Apartment',
      room: 'Main Door',
      schedule: false,
      connection: 'zigbee',
      battery: 45,
      temperature: null,
      brightness: null,
      color: null,
    },
    {
      id: 9,
      name: 'Refrigerator',
      type: 'appliance',
      category: 'Appliances',
      status: 'on',
      power: 150,
      lastUsed: 'Now',
      building: 'Vacation Home',
      room: 'Kitchen',
      schedule: false,
      connection: 'wifi',
      battery: null,
      temperature: 4,
      brightness: null,
      color: null,
    },
    {
      id: 10,
      name: 'Washing Machine',
      type: 'appliance',
      category: 'Appliances',
      status: 'off',
      power: 500,
      lastUsed: '2 days ago',
      building: 'Vacation Home',
      room: 'Laundry',
      schedule: false,
      connection: 'wifi',
      battery: null,
      temperature: null,
      brightness: null,
      color: null,
    },
    {
      id: 11,
      name: 'Smart Speaker',
      type: 'speaker',
      category: 'Entertainment',
      status: 'on',
      power: 20,
      lastUsed: 'Now',
      building: 'Green Valley Apartment',
      room: 'Living Room',
      schedule: false,
      connection: 'wifi',
      battery: null,
      temperature: null,
      brightness: null,
      color: null,
    },
    {
      id: 12,
      name: 'Gaming Console',
      type: 'entertainment',
      category: 'Entertainment',
      status: 'off',
      power: 100,
      lastUsed: '8 hours ago',
      building: 'Green Valley Apartment',
      room: 'Game Room',
      schedule: false,
      connection: 'wifi',
      battery: null,
      temperature: null,
      brightness: null,
      color: null,
    },
  ]);

  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const getDeviceIcon = (type) => {
    switch (type) {
      case 'light': return Lightbulb;
      case 'ac': return Wind;
      case 'tv': return Tv;
      case 'heater': return Thermometer;
      case 'appliance': return Coffee;
      case 'camera': return Eye;
      case 'lock': return Lock;
      case 'speaker': return Speaker;
      case 'entertainment': return Gamepad2;
      default: return Power;
    }
  };

  const getDeviceColor = (type) => {
    switch (type) {
      case 'light': return 'bg-yellow-500';
      case 'ac': return 'bg-blue-500';
      case 'tv': return 'bg-purple-500';
      case 'heater': return 'bg-red-500';
      case 'appliance': return 'bg-green-500';
      case 'camera': return 'bg-gray-500';
      case 'lock': return 'bg-indigo-500';
      case 'speaker': return 'bg-pink-500';
      case 'entertainment': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Lighting': return Lightbulb;
      case 'Climate': return Wind;
      case 'Entertainment': return Tv;
      case 'Appliances': return Coffee;
      case 'Security': return Shield;
      default: return Power;
    }
  };

  const toggleDevice = (id) => {
    setDevices(
      devices.map((device) =>
        device.id === id
          ? { ...device, status: device.status === 'on' ? 'off' : 'on' }
          : device
      )
    );
  };

  const filteredDevices = devices.filter((device) => {
    if (filter === 'active' && device.status !== 'on') return false;
    if (filter === 'inactive' && device.status !== 'off') return false;
    if (selectedCategory !== 'all' && device.category !== selectedCategory) return false;
    if (searchQuery && !device.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const categories = [
    { name: 'All', value: 'all', count: devices.length, icon: Power },
    { name: 'Lighting', value: 'Lighting', count: devices.filter(d => d.category === 'Lighting').length, icon: Lightbulb },
    { name: 'Climate', value: 'Climate', count: devices.filter(d => d.category === 'Climate').length, icon: Wind },
    { name: 'Entertainment', value: 'Entertainment', count: devices.filter(d => d.category === 'Entertainment').length, icon: Tv },
    { name: 'Appliances', value: 'Appliances', count: devices.filter(d => d.category === 'Appliances').length, icon: Coffee },
    { name: 'Security', value: 'Security', count: devices.filter(d => d.category === 'Security').length, icon: Shield },
  ];

  const stats = {
    total: devices.length,
    active: devices.filter(d => d.status === 'on').length,
    categories: categories.length - 1,
    power: devices.reduce((sum, d) => sum + (d.status === 'on' ? d.power : 0), 0),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Devices</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage and control all your connected devices</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Device</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Devices</p>
              <p className="text-2xl font-bold mt-1">{stats.total}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <Power className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active Now</p>
              <p className="text-2xl font-bold mt-1">{stats.active}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Power Usage</p>
              <p className="text-2xl font-bold mt-1">{stats.power}W</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Categories</p>
              <p className="text-2xl font-bold mt-1">{stats.categories}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
              <Filter className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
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
                placeholder="Search devices..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              <Filter className="w-4 h-4" />
              <span>Advanced</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-blue-100 text-blue-700 dark:bg-emerald-900/30 dark:text-blue-400' : 'border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            >
              All Devices
            </button>
            <button
              onClick={() => setFilter('active')}
              className={`px-4 py-2 rounded-lg ${filter === 'active' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            >
              Active
            </button>
            <button
              onClick={() => setFilter('inactive')}
              className={`px-4 py-2 rounded-lg ${filter === 'inactive' ? 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300' : 'border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            >
              Inactive
            </button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-4">Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`p-4 rounded-lg border text-center transition-all ${
                  selectedCategory === category.value
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10 dark:border-blue-800/30'
                    : 'border-gray-200 dark:border-gray-700 hover:border-blue-500'
                }`}
              >
                <div className={`w-12 h-12 ${getDeviceColor(category.name === 'All' ? 'default' : category.name.toLowerCase())} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-2xl font-bold">{category.count}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{category.name}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Devices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDevices.map((device) => {
          const Icon = getDeviceIcon(device.type);
          return (
            <div
              key={device.id}
              className={`bg-white dark:bg-gray-800 rounded-xl border shadow-sm overflow-hidden hover:shadow-lg transition-shadow ${
                device.status === 'on'
                  ? 'border-emerald-200 dark:border-emerald-800/30'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              {/* Device Header */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`w-12 h-12 rounded-xl ${getDeviceColor(device.type)} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">{device.name}</h3>
                      <div className="flex items-center mt-2 space-x-3">
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-gray-100 dark:bg-gray-700">
                          {device.category}
                        </span>
                        <span className="inline-flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <Building2 className="w-3 h-3 mr-1" />
                          {device.building}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <button
                      onClick={() => toggleDevice(device.id)}
                      className={`w-14 h-7 rounded-full relative transition-all ${
                        device.status === 'on'
                          ? 'bg-emerald-500'
                          : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${
                          device.status === 'on' ? 'right-1' : 'left-1'
                        }`}
                      ></div>
                    </button>
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Device Details */}
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center justify-center space-x-2">
                      <Zap className="w-4 h-4 text-amber-500" />
                      <div className="text-2xl font-bold">{device.power}W</div>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Power</div>
                  </div>
                  <div className="text-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center justify-center space-x-2">
                      <Clock className="w-4 h-4 text-blue-500" />
                      <div className="text-xl font-bold">{device.lastUsed}</div>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Last Used</div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Room</span>
                    <span className="font-medium">{device.room}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Connection</span>
                    <span className="font-medium capitalize">{device.connection}</span>
                  </div>
                  {device.battery && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Battery</span>
                      <div className="flex items-center">
                        <Battery className="w-4 h-4 mr-2" />
                        <span className={`font-medium ${device.battery < 20 ? 'text-red-500' : device.battery < 50 ? 'text-yellow-500' : 'text-green-500'}`}>
                          {device.battery}%
                        </span>
                      </div>
                    </div>
                  )}
                  {device.temperature && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Temperature</span>
                      <span className="font-medium">{device.temperature}°C</span>
                    </div>
                  )}
                  {device.brightness !== null && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Brightness</span>
                      <span className="font-medium">{device.brightness}%</span>
                    </div>
                  )}
                </div>

                {/* Status & Actions */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${device.status === 'on' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                    <span className="text-sm capitalize">{device.status}</span>
                    {device.schedule && (
                      <span className="inline-flex items-center text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-1 rounded">
                        <Calendar className="w-3 h-3 mr-1" />
                        Scheduled
                      </span>
                    )}
                  </div>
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

        {/* Add Device Card */}
        <button
          onClick={() => setShowAddModal(true)}
          className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-emerald-900/5 transition-colors"
        >
          <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Add New Device</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Connect a new smart device to your network</p>
        </button>
      </div>

      {/* Table View for Large Screens */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden lg:block hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="text-left p-4 font-medium">Device</th>
                <th className="text-left p-4 font-medium">Category</th>
                <th className="text-left p-4 font-medium">Building/Room</th>
                <th className="text-left p-4 font-medium">Power</th>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-left p-4 font-medium">Last Used</th>
                <th className="text-left p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredDevices.map((device) => {
                const Icon = getDeviceIcon(device.type);
                return (
                  <tr key={device.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="p-4">
                      <div className="flex items-center">
                        <div className={`w-10 h-10 rounded-lg ${getDeviceColor(device.type)} flex items-center justify-center mr-3`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium">{device.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">{device.type}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="capitalize">{device.category}</span>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="font-medium">{device.building}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{device.room}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center">
                        <Zap className="w-4 h-4 mr-2 text-amber-500" />
                        <span>{device.power}W</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center">
                        <div className={`w-2 h-2 rounded-full mr-2 ${device.status === 'on' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                        <span className="capitalize">{device.status}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <Clock className="w-4 h-4 mr-2" />
                        {device.lastUsed}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => toggleDevice(device.id)}
                          className={`px-3 py-1 rounded text-sm ${
                            device.status === 'on'
                              ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                              : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                          }`}
                        >
                          {device.status === 'on' ? 'Turn Off' : 'Turn On'}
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
      </div>

      {/* Add Device Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Add New Device</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <form className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Device Name</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
                    placeholder="e.g., Living Room Lights"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Device Type</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent">
                    <option value="">Select device type</option>
                    <option value="light">Light</option>
                    <option value="ac">Air Conditioner</option>
                    <option value="tv">TV</option>
                    <option value="heater">Heater</option>
                    <option value="appliance">Appliance</option>
                    <option value="camera">Camera</option>
                    <option value="lock">Smart Lock</option>
                    <option value="speaker">Speaker</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Building</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent">
                    <option value="">Select building</option>
                    <option value="1">Green Valley Apartment</option>
                    <option value="2">Vacation Home</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Room</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
                    placeholder="e.g., Living Room, Kitchen"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Connection Type</label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input type="radio" name="connection" value="wifi" className="mr-2" />
                      <span>Wi-Fi</span>
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="connection" value="bluetooth" className="mr-2" />
                      <span>Bluetooth</span>
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="connection" value="zigbee" className="mr-2" />
                      <span>Zigbee</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-lg hover:opacity-90"
                >
                  Add Device
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}