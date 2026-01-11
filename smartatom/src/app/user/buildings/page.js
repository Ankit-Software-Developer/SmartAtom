'use client';

import { useState } from 'react';
import {
  Building2,
  Plus,
  MapPin,
  Users,
  Zap,
  Power,
  Edit,
  Trash2,
  Eye,
  MoreVertical,
  Search,
  Filter,
  ChevronDown,
  CheckCircle,
  AlertCircle,
  Calendar,
  Home,
  Building,
  Warehouse,
  Briefcase, // Use Briefcase for office icon
  Building as BuildingIcon, // Already imported
} from 'lucide-react';

export default function MyBuildingsPage() {
  const [buildings, setBuildings] = useState([
    {
      id: 1,
      name: 'Green Valley Apartment',
      address: '123 Main St, San Francisco, CA 94105',
      type: 'apartment',
      units: 1,
      residents: 4,
      devices: 12,
      energy: 42.5,
      status: 'active',
      lastActive: '2 min ago',
      rooms: ['Living Room', 'Bedroom', 'Kitchen', 'Bathroom']
    },
    {
      id: 2,
      name: 'Vacation Beach House',
      address: '456 Ocean View Rd, Malibu, CA 90265',
      type: 'house',
      units: 1,
      residents: 2,
      devices: 8,
      energy: 18.2,
      status: 'active',
      lastActive: '1 day ago',
      rooms: ['Living Area', 'Master Suite', 'Kitchen', 'Patio']
    },
    {
      id: 3,
      name: 'Downtown Office',
      address: '789 Business Blvd, San Francisco, CA 94102',
      type: 'office',
      units: 3,
      residents: 15,
      devices: 25,
      energy: 85.6,
      status: 'active',
      lastActive: '30 min ago',
      rooms: ['Reception', 'Conference Room', 'Workspace A', 'Workspace B']
    },
    {
      id: 4,
      name: 'Rental Property',
      address: '321 Maple Ave, Oakland, CA 94601',
      type: 'apartment',
      units: 2,
      residents: 6,
      devices: 16,
      energy: 34.8,
      status: 'inactive',
      lastActive: '1 week ago',
      rooms: ['Unit A', 'Unit B', 'Common Areas']
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newBuilding, setNewBuilding] = useState({
    name: '',
    type: 'apartment',
    address: '',
    units: 1,
    description: ''
  });

  const getBuildingIcon = (type) => {
    switch (type) {
      case 'house': return Home;
      case 'apartment': return Building;
      case 'office': return Briefcase; // Use Briefcase for office
      case 'warehouse': return Warehouse;
      default: return Building2;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'inactive': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'house': return 'bg-blue-500';
      case 'apartment': return 'bg-emerald-500';
      case 'office': return 'bg-purple-500';
      case 'warehouse': return 'bg-amber-500';
      default: return 'bg-gray-500';
    }
  };

  const handleAddBuilding = (e) => {
    e.preventDefault();
    const newBuildingObj = {
      id: buildings.length + 1,
      ...newBuilding,
      residents: newBuilding.units * 2,
      devices: 0,
      energy: 0,
      status: 'active',
      lastActive: 'Just now',
      rooms: ['Living Room', 'Kitchen']
    };

    setBuildings([...buildings, newBuildingObj]);
    setShowAddModal(false);
    setNewBuilding({ name: '', type: 'apartment', address: '', units: 1, description: '' });
  };

  const totalStats = {
    buildings: buildings.length,
    active: buildings.filter(b => b.status === 'active').length,
    devices: buildings.reduce((sum, b) => sum + b.devices, 0),
    energy: buildings.reduce((sum, b) => sum + b.energy, 0)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Buildings</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your properties and apartments</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition"
        >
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
              <p className="text-2xl font-bold mt-1">{totalStats.buildings}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active</p>
              <p className="text-2xl font-bold mt-1">{totalStats.active}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Devices</p>
              <p className="text-2xl font-bold mt-1">{totalStats.devices}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Power className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Energy Today</p>
              <p className="text-2xl font-bold mt-1">{totalStats.energy.toFixed(1)} kWh</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <Zap className="w-6 h-6 text-amber-600 dark:text-amber-400" />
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
                placeholder="Search buildings by name or address..."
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
            <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              All
            </button>
            <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              Active
            </button>
            <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              By Type
            </button>
          </div>
        </div>
      </div>

      {/* Buildings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {buildings.map((building) => {
          const BuildingIcon = getBuildingIcon(building.type);
          return (
            <div key={building.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
              {/* Building Header */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`w-12 h-12 rounded-xl ${getTypeColor(building.type)} flex items-center justify-center`}>
                      <BuildingIcon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">{building.name}</h3>
                      <div className="flex items-center mt-2 text-sm text-gray-600 dark:text-gray-400">
                        <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span className="truncate">{building.address}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(building.status)}`}>
                      {building.status === 'active' && <CheckCircle className="w-3 h-3 mr-1" />}
                      {building.status === 'inactive' && <AlertCircle className="w-3 h-3 mr-1" />}
                      {building.status.charAt(0).toUpperCase() + building.status.slice(1)}
                    </span>
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Building Stats */}
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="text-2xl font-bold">{building.devices}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Devices</div>
                  </div>
                  <div className="text-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="text-2xl font-bold">{building.energy}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">kWh Today</div>
                  </div>
                  <div className="text-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="text-2xl font-bold">{building.residents}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Residents</div>
                  </div>
                  <div className="text-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="text-2xl font-bold">{building.units}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Units</div>
                  </div>
                </div>

                {/* Rooms */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium mb-2">Rooms</h4>
                  <div className="flex flex-wrap gap-2">
                    {building.rooms.map((room, index) => (
                      <span key={index} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm">
                        {room}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Last Activity */}
                <div className="flex items-center justify-between text-sm mb-6">
                  <span className="text-gray-600 dark:text-gray-400">Last Active</span>
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    {building.lastActive}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
                  <button className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:underline">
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
          );
        })}

        {/* Add Building Card */}
        <button
          onClick={() => setShowAddModal(true)}
          className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-emerald-900/5 transition-colors"
        >
          <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Add New Building</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Register your property to start monitoring</p>
        </button>
      </div>

      {/* Add Building Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Add New Building</h3>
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

            <form onSubmit={handleAddBuilding} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Building Name</label>
                  <input
                    type="text"
                    value={newBuilding.name}
                    onChange={(e) => setNewBuilding({ ...newBuilding, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
                    placeholder="e.g., My Home, Office Building"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Building Type</label>
                  <select
                    value={newBuilding.type}
                    onChange={(e) => setNewBuilding({ ...newBuilding, type: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
                  >
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="office">Office</option>
                    <option value="warehouse">Warehouse</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Address</label>
                  <textarea
                    value={newBuilding.address}
                    onChange={(e) => setNewBuilding({ ...newBuilding, address: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
                    rows="2"
                    placeholder="Full address including city and zip code"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Number of Units</label>
                    <input
                      type="number"
                      value={newBuilding.units}
                      onChange={(e) => setNewBuilding({ ...newBuilding, units: parseInt(e.target.value) || 1 })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
                      min="1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Estimated Residents</label>
                    <input
                      type="number"
                      value={newBuilding.units * 2}
                      readOnly
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Description (Optional)</label>
                  <textarea
                    value={newBuilding.description}
                    onChange={(e) => setNewBuilding({ ...newBuilding, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent"
                    rows="2"
                    placeholder="Any additional details about the building..."
                  />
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