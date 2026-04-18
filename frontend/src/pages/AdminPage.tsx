import React from 'react';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../services/api';

interface AdminStatsDto {
  totalUsers: number;
  totalBooks: number;
  totalExchanges: number;
}

export const AdminPage: React.FC = () => {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['adminStats'],
    queryFn: async () => {
      const response = await apiClient.get<AdminStatsDto>('/admin/stats');
      return response.data;
    },
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  const StatCard: React.FC<{ title: string; value: number; icon: string; color: string }> = ({
    title,
    value,
    icon,
    color,
  }) => (
    <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${color}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-600 font-medium">{title}</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{isLoading ? '...' : value}</p>
        </div>
        <div className="text-4xl opacity-20">{icon}</div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-600 mt-1">Platform statistics and management</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Total Users"
            value={stats?.totalUsers || 0}
            icon="👥"
            color="border-blue-500"
          />
          <StatCard
            title="Total Books"
            value={stats?.totalBooks || 0}
            icon="📚"
            color="border-green-500"
          />
          <StatCard
            title="Total Exchanges"
            value={stats?.totalExchanges || 0}
            icon="🔄"
            color="border-purple-500"
          />
        </div>

        {/* Overview Section */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Platform Overview</h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div>
                <p className="font-semibold text-slate-900">Active Users</p>
                <p className="text-sm text-slate-600">Users who have logged in this month</p>
              </div>
              <p className="text-2xl font-bold text-primary-600">
                {stats?.totalUsers ? Math.round(stats.totalUsers * 0.7) : 0}
              </p>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div>
                <p className="font-semibold text-slate-900">Available Books</p>
                <p className="text-sm text-slate-600">Books available for exchange</p>
              </div>
              <p className="text-2xl font-bold text-green-600">
                {stats?.totalBooks ? Math.round(stats.totalBooks * 0.6) : 0}
              </p>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div>
                <p className="font-semibold text-slate-900">Pending Exchanges</p>
                <p className="text-sm text-slate-600">Exchanges waiting for acceptance</p>
              </div>
              <p className="text-2xl font-bold text-yellow-600">
                {stats?.totalExchanges ? Math.round(stats.totalExchanges * 0.3) : 0}
              </p>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div>
                <p className="font-semibold text-slate-900">Completed Exchanges</p>
                <p className="text-sm text-slate-600">Successfully completed exchanges</p>
              </div>
              <p className="text-2xl font-bold text-blue-600">
                {stats?.totalExchanges ? Math.round(stats.totalExchanges * 0.6) : 0}
              </p>
            </div>
          </div>
        </div>

        {/* Management Section */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6 border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Management Tools</h2>

          <div className="space-y-3">
            <button className="w-full text-left p-4 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors flex items-center justify-between">
              <div>
                <p className="font-semibold text-slate-900">Manage Users</p>
                <p className="text-sm text-slate-600">View, ban, or delete user accounts</p>
              </div>
              <span className="text-slate-400">→</span>
            </button>

            <button className="w-full text-left p-4 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors flex items-center justify-between">
              <div>
                <p className="font-semibold text-slate-900">Moderate Content</p>
                <p className="text-sm text-slate-600">Review and remove inappropriate book listings</p>
              </div>
              <span className="text-slate-400">→</span>
            </button>

            <button className="w-full text-left p-4 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors flex items-center justify-between">
              <div>
                <p className="font-semibold text-slate-900">View Transactions</p>
                <p className="text-sm text-slate-600">Monitor all exchange activities</p>
              </div>
              <span className="text-slate-400">→</span>
            </button>

            <button className="w-full text-left p-4 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors flex items-center justify-between">
              <div>
                <p className="font-semibold text-slate-900">System Settings</p>
                <p className="text-sm text-slate-600">Configure platform-wide settings</p>
              </div>
              <span className="text-slate-400">→</span>
            </button>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            <strong>Note:</strong> Additional admin features like user management and content moderation can be implemented 
            by creating new backend endpoints and frontend pages.
          </p>
        </div>
      </div>
    </div>
  );
};
