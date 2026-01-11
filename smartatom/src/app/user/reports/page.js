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
  MoreVertical,
  CheckCircle,
  Clock,
  DollarSign,
  Battery,
  Activity
} from 'lucide-react';

export default function ReportsPage() {
  const [reports, setReports] = useState([
    {
      id: 1,
      title: 'Monthly Energy Report - January 2024',
      type: 'energy',
      date: 'Jan 31, 2024',
      size: '2.4 MB',
      status: 'ready',
      building: 'All Buildings'
    },
    {
      id: 2,
      title: 'Weekly Usage Summary',
      type: 'usage',
      date: 'Jan 28, 2024',
      size: '1.8 MB',
      status: 'ready',
      building: 'Green Valley Apartment'
    },
    {
      id: 3,
      title: 'Building Performance Analysis',
      type: 'performance',
      date: 'Jan 25, 2024',
      size: '3.2 MB',
      status: 'ready',
      building: 'All Buildings'
    },
    {
      id: 4,
      title: 'Device Health Report',
      type: 'health',
      date: 'Jan 22, 2024',
      size: '1.5 MB',
      status: 'processing',
      building: 'Vacation Beach House'
    },
    {
      id: 5,
      title: 'Cost Savings Analysis',
      type: 'financial',
      date: 'Jan 20, 2024',
      size: '2.1 MB',
      status: 'ready',
      building: 'All Buildings'
    },
    {
      id: 6,
      title: 'Quarterly Summary - Q4 2023',
      type: 'quarterly',
      date: 'Dec 31, 2023',
      size: '4.5 MB',
      status: 'ready',
      building: 'All Buildings'
    }
  ]);

  const [selectedReportType, setSelectedReportType] = useState('all');

  const reportStats = {
    total: 42,
    thisMonth: 6,
    ready: 38,
    processing: 4
  };

  const reportTypes = [
    { id: 'all', label: 'All Reports', count: reportStats.total, icon: FileText, color: 'bg-emerald-500' },
    { id: 'energy', label: 'Energy', count: 15, icon: Zap, color: 'bg-amber-500' },
    { id: 'usage', label: 'Usage', count: 12, icon: Activity, color: 'bg-blue-500' },
    { id: 'financial', label: 'Financial', count: 8, icon: DollarSign, color: 'bg-green-500' },
    { id: 'performance', label: 'Performance', count: 5, icon: BarChart3, color: 'bg-purple-500' },
    { id: 'health', label: 'Health', count: 2, icon: Battery, color: 'bg-red-500' }
  ];

  const getReportIcon = (type) => {
    switch (type) {
      case 'energy': return Zap;
      case 'usage': return Activity;
      case 'financial': return DollarSign;
      case 'performance': return BarChart3;
      case 'health': return Battery;
      case 'quarterly': return TrendingUp;
      default: return FileText;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'ready': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'processing': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'failed': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredReports = selectedReportType === 'all'
    ? reports
    : reports.filter(report => report.type === selectedReportType);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Reports & Analytics</h1>
          <p className="text-gray-600 dark:text-gray-400">Access detailed reports and analytics</p>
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
              <p className="text-sm text-gray-600 dark:text-gray-400">Ready to View</p>
              <p className="text-2xl font-bold mt-1">{reportStats.ready}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Processing</p>
              <p className="text-2xl font-bold mt-1">{reportStats.processing}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Report Type Filter */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-6">Report Types</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {reportTypes.map((type) => {
            const Icon = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => setSelectedReportType(type.id)}
                className={`p-4 rounded-lg border transition-colors ${selectedReportType === type.id
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10'
                    : 'border-gray-200 dark:border-gray-700 hover:border-blue-500'
                  }`}
              >
                <div className={`w-12 h-12 ${type.color} rounded-lg flex items-center justify-center mx-auto mb-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-2xl font-bold">{type.count}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{type.label}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Reports */}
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
                <th className="text-left p-4 font-medium">Building</th>
                <th className="text-left p-4 font-medium">Date</th>
                <th className="text-left p-4 font-medium">Size</th>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-left p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredReports.map((report) => {
                const ReportIcon = getReportIcon(report.type);
                return (
                  <tr key={report.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="p-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mr-3">
                          <ReportIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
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
                      <div className="flex items-center">
                        <Building2 className="w-4 h-4 mr-2 text-gray-400" />
                        <span>{report.building}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-sm">{report.date}</span>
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
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Report Generation */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-6">Generate Quick Reports</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition text-center">
            <Zap className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
            <p className="font-medium">Daily Energy Report</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Today's consumption</p>
          </button>
          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition text-center">
            <Building2 className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
            <p className="font-medium">Building Comparison</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Compare all buildings</p>
          </button>
          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/10 transition text-center">
            <DollarSign className="w-8 h-8 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
            <p className="font-medium">Cost Analysis</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Monthly expenses</p>
          </button>
          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/10 transition text-center">
            <BarChart3 className="w-8 h-8 text-amber-600 dark:text-amber-400 mx-auto mb-2" />
            <p className="font-medium">Performance Report</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">System efficiency</p>
          </button>
        </div>
      </div>

      {/* Report Insights */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h2 className="text-xl font-bold mb-2">Report Insights</h2>
            <p className="text-blue-100">Based on your recent reports:</p>
            <ul className="mt-4 space-y-2">
              <li className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>Energy consumption reduced by 15% this month</span>
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>Saved $85.50 through smart scheduling</span>
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>Most efficient building: Green Valley Apartment</span>
              </li>
            </ul>
          </div>
          <div className="mt-6 md:mt-0">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">A+</div>
              <p className="text-blue-100">Energy Efficiency Score</p>
              <button className="mt-4 px-6 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition">
                View Detailed Analysis
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}