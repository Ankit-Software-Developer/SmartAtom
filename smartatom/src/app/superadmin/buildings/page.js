'use client';

import { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Users, 
  Zap, 
  Plus, 
  Filter,
  Download,
  Edit,
  Trash2,
  Eye,
  MoreVertical,
  Search,
  CheckCircle,
  AlertCircle,
  Wifi,
  Battery
} from 'lucide-react';

export default function BuildingsPage() {
  const [buildings, setBuildings] = useState([
    { id: 1, name: 'Green Valley Apartments', location: 'San Francisco, CA', apartments: 120, users: 450, energy: 4200, status: 'active', devices: 890, connectivity: 99.8 },
    { id: 2, name: 'Sky Towers', location: 'New York, NY', apartments: 85, users: 320, energy: 3800, status: 'active', devices: 720, connectivity: 99.5 },
    { id: 3, name: 'Ocean View Residences', location: 'Miami, FL', apartments: 60, users: 220, energy: 3100, status: 'warning', devices: 540, connectivity: 85.2 },
    { id: 4, name: 'Mountain Peak Villas', location: 'Denver, CO', apartments: 45, users: 180, energy: 2600, status: 'active', devices: 420, connectivity: 99.9 },
    { id: 5, name: 'City Center Tower', location: 'Chicago, IL', apartments: 150, users: 550, energy: 5200, status: 'maintenance', devices: 980, connectivity: 92.4 },
    { id: 6, name: 'Riverside Gardens', location: 'Seattle, WA', apartments: 75, users: 280, energy: 3400, status: 'active', devices: 630, connectivity: 99.7 },
    { id: 7, name: 'Sunset Heights', location: 'Los Angeles, CA', apartments: 95, users: 380, energy: 4100, status: 'active', devices: 750, connectivity: 99.6 },
    { id: 8, name: 'Pine Grove Estates', location: 'Portland, OR', apartments: 50, users: 190, energy: 2800, status: 'inactive', devices: 410, connectivity: 0 },
  ]);

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'warning': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'maintenance': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'inactive': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'active': return <CheckCircle className="w-4 h-4" />;
      case 'warning': return <AlertCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Building Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage all buildings and their configurations</p>
        </div>
        <button className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition">
          <Plus className="w-4 h-4" />
          <span>Add New Building</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Buildings</p>
              <p className="text-2xl font-bold mt-1">{buildings.length}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <Building2 className="w-6 h-6 from-blue-600 via-indigo-600 to-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Apartments</p>
              <p className="text-2xl font-bold mt-1">{buildings.reduce((sum, b) => sum + b.apartments, 0)}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Energy Today</p>
              <p className="text-2xl font-bold mt-1">{buildings.reduce((sum, b) => sum + b.energy, 0).toLocaleString()} kWh</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <Zap className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active Devices</p>
              <p className="text-2xl font-bold mt-1">{buildings.reduce((sum, b) => sum + b.devices, 0).toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
              <Wifi className="w-6 h-6 text-purple-600 dark:text-purple-400" />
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
                placeholder="Search buildings..."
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

      {/* Buildings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {buildings.map((building) => (
          <div key={building.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow">
            {/* Building Header */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold">{building.name}</h3>
                  <div className="flex items-center mt-2 text-sm text-gray-600 dark:text-gray-400">
                    <MapPin className="w-4 h-4 mr-2" />
                    {building.location}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(building.status)}`}>
                    {getStatusIcon(building.status)}
                    <span className="ml-1">{building.status.charAt(0).toUpperCase() + building.status.slice(1)}</span>
                  </span>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Building Stats */}
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">{building.apartments}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Apartments</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{building.users}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Users</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{building.energy.toLocaleString()}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">kWh Today</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{building.devices}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Devices</div>
                </div>
              </div>

              {/* Connectivity */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Connectivity</span>
                  <span className="text-sm">{building.connectivity}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className={`h-full rounded-full ${
                      building.connectivity > 95 ? 'bg-green-500' : 
                      building.connectivity > 85 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${building.connectivity}%` }}
                  ></div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
                <button className="flex items-center space-x-2 px-4 py-2 from-blue-600 via-indigo-600 to-purple-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 rounded-lg">
                  <Eye className="w-4 h-4" />
                  <span>View Details</span>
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
        ))}
      </div>

      {/* Add Building Card */}
      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/5 transition-colors cursor-pointer">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
          <Plus className="w-8 h-8 from-blue-600 via-indigo-600 to-purple-600" />
        </div>
        <h3 className="text-lg font-semibold mb-2">Add New Building</h3>
        <p className="text-gray-600 dark:text-gray-400">Click here to register a new building to the system</p>
      </div>
    </div>
  );
}