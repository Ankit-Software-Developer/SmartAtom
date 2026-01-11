'use client';

import { useState } from 'react';
import { 
  FileText, 
  Download, 
  Calendar, 
  Filter,
  BarChart3,
  PieChart,
  TrendingUp,
  Building2,
  Users,
  Zap,
  Printer,
  Share2,
  Eye,
  MoreVertical
} from 'lucide-react';

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState(null);

  const reports = [
    { id: 1, title: 'Monthly Energy Report', type: 'energy', frequency: 'Monthly', lastGenerated: '2024-01-25', size: '2.4 MB', status: 'ready' },
    { id: 2, title: 'User Activity Summary', type: 'users', frequency: 'Weekly', lastGenerated: '2024-01-24', size: '1.8 MB', status: 'ready' },
    { id: 3, title: 'Building Performance', type: 'buildings', frequency: 'Monthly', lastGenerated: '2024-01-20', size: '3.2 MB', status: 'processing' },
    { id: 4, title: 'Device Health Report', type: 'devices', frequency: 'Daily', lastGenerated: '2024-01-25', size: '1.2 MB', status: 'ready' },
    { id: 5, title: 'Security Audit', type: 'security', frequency: 'Monthly', lastGenerated: '2024-01-15', size: '4.1 MB', status: 'ready' },
    { id: 6, title: 'Cost Analysis Q4 2023', type: 'financial', frequency: 'Quarterly', lastGenerated: '2023-12-31', size: '5.6 MB', status: 'ready' },
    { id: 7, title: 'Energy Savings Report', type: 'energy', frequency: 'Monthly', lastGenerated: '2024-01-22', size: '2.8 MB', status: 'ready' },
    { id: 8, title: 'System Performance', type: 'system', frequency: 'Weekly', lastGenerated: '2024-01-23', size: '2.1 MB', status: 'ready' },
  ];

  const reportStats = {
    total: 156,
    thisMonth: 8,
    automated: 142,
    manual: 14
  };

  const getReportIcon = (type) => {
    switch(type) {
      case 'energy': return <Zap className="w-5 h-5" />;
      case 'users': return <Users className="w-5 h-5" />;
      case 'buildings': return <Building2 className="w-5 h-5" />;
      case 'devices': return <BarChart3 className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'ready': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'processing': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'failed': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Reports & Analytics</h1>
          <p className="text-gray-600 dark:text-gray-400">Generate and manage system reports</p>
        </div>
        <button className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:opacity-90">
          <FileText className="w-4 h-4" />
          <span>Generate New Report</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Reports</p>
              <p className="text-2xl font-bold mt-1">{reportStats.total}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <FileText className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">This Month</p>
              <p className="text-2xl font-bold mt-1">{reportStats.thisMonth}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Automated</p>
              <p className="text-2xl font-bold mt-1">{reportStats.automated}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Manual</p>
              <p className="text-2xl font-bold mt-1">{reportStats.manual}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Report Types */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-4">Report Types</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { type: 'energy', label: 'Energy Reports', count: 42, icon: Zap },
            { type: 'users', label: 'User Reports', count: 28, icon: Users },
            { type: 'buildings', label: 'Building Reports', count: 35, icon: Building2 },
            { type: 'financial', label: 'Financial Reports', count: 16, icon: TrendingUp },
          ].map((reportType, index) => {
            const Icon = reportType.icon;
            return (
              <div key={index} className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-emerald-500 transition-colors cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <p className="font-medium">{reportType.label}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{reportType.count} reports</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent Reports</h2>
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Calendar className="w-4 h-4" />
                <span>Date Range</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </button>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="text-left p-4 font-medium">Report</th>
                <th className="text-left p-4 font-medium">Type</th>
                <th className="text-left p-4 font-medium">Frequency</th>
                <th className="text-left p-4 font-medium">Last Generated</th>
                <th className="text-left p-4 font-medium">Size</th>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-left p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="p-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mr-3">
                        {getReportIcon(report.type)}
                      </div>
                      <div>
                        <p className="font-medium">{report.title}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">{report.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="capitalize">{report.type}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm">{report.frequency}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm">{report.lastGenerated}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm">{report.size}</span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                      {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg" title="View">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg" title="Download">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg" title="Print">
                        <Printer className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg" title="Share">
                        <Share2 className="w-4 h-4" />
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
            Showing 1 to {reports.length} of {reportStats.total} reports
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

      {/* Quick Report Generation */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-4">Quick Report Generation</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition text-center">
            <Zap className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
            <p className="font-medium">Daily Energy</p>
          </button>
          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition text-center">
            <Users className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
            <p className="font-medium">User Activity</p>
          </button>
          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/10 transition text-center">
            <Building2 className="w-8 h-8 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
            <p className="font-medium">Building Summary</p>
          </button>
          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/10 transition text-center">
            <BarChart3 className="w-8 h-8 text-amber-600 dark:text-amber-400 mx-auto mb-2" />
            <p className="font-medium">System Health</p>
          </button>
        </div>
      </div>
    </div>
  );
}