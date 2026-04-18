import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import apiClient from '../services/api';
import { Button } from '../components/Button';
import { ExchangeRequest, ExchangeStatus } from '../types';
import { useAuth } from '../context/AuthContext';

export const ExchangesPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'incoming' | 'outgoing'>('incoming');

  const { data: exchanges, isLoading, refetch } = useQuery({
    queryKey: ['myExchanges'],
    queryFn: async () => {
      const response = await apiClient.get<ExchangeRequest[]>('/exchanges/me');
      return response.data || [];
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ exchangeId, status }: { exchangeId: string; status: ExchangeStatus }) => {
      const response = await apiClient.put(`/exchanges/${exchangeId}/status`, { status });
      return response.data;
    },
    onSuccess: () => {
      refetch();
    },
  });

  const incomingExchanges =
    exchanges?.filter((ex) => ex.receiverId === user?.id && ex.status === 'PENDING') || [];
  const outgoingExchanges = exchanges?.filter((ex) => ex.requesterId === user?.id) || [];

  const getStatusColor = (status: ExchangeStatus) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      ACCEPTED: 'bg-green-100 text-green-800',
      REJECTED: 'bg-red-100 text-red-800',
      CANCELLED: 'bg-gray-100 text-gray-800',
    };
    return colors[status];
  };

  const activeExchanges = activeTab === 'incoming' ? incomingExchanges : outgoingExchanges;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-slate-900">My Exchanges</h1>
          <p className="text-slate-600 mt-1">Manage your book exchange requests</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-8">
          <button
            onClick={() => setActiveTab('incoming')}
            className={`py-4 px-2 border-b-2 font-medium transition-colors ${
              activeTab === 'incoming'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Incoming Requests ({incomingExchanges.length})
          </button>
          <button
            onClick={() => setActiveTab('outgoing')}
            className={`py-4 px-2 border-b-2 font-medium transition-colors ${
              activeTab === 'outgoing'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Outgoing Requests ({outgoingExchanges.length})
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p className="mt-4 text-slate-600">Loading exchanges...</p>
            </div>
          </div>
        ) : activeExchanges.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600">
              {activeTab === 'incoming'
                ? 'No incoming exchange requests'
                : 'No outgoing exchange requests'}
            </p>
            <p className="text-slate-500 mt-2">
              {activeTab === 'incoming'
                ? 'When someone requests your books, they will appear here'
                : 'Your exchange requests will appear here'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {activeExchanges.map((exchange) => (
              <div
                key={exchange.id}
                className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    {/* Status and Participants */}
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(exchange.status)}`}>
                        {exchange.status}
                      </span>
                      <span className="text-sm text-slate-600">
                        {activeTab === 'incoming'
                          ? `Requested by ${exchange.requesterUsername}`
                          : `To ${exchange.receiverUsername}`}
                      </span>
                      <span className="text-sm text-slate-500">
                        {new Date(exchange.createdAt || '').toLocaleDateString()}
                      </span>
                    </div>

                    {/* Books Exchange Info */}
                    <div className="space-y-2">
                      <div className="bg-slate-50 rounded-lg p-4">
                        <p className="text-sm text-slate-600 mb-1">📖 Requested Book</p>
                        <p className="font-semibold text-slate-900">{exchange.requestedBookTitle}</p>
                      </div>

                      {exchange.offeredBookTitle && (
                        <div className="bg-slate-50 rounded-lg p-4">
                          <p className="text-sm text-slate-600 mb-1">📚 Offered Book</p>
                          <p className="font-semibold text-slate-900">{exchange.offeredBookTitle}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {activeTab === 'incoming' && exchange.status === 'PENDING' && (
                    <div className="flex gap-2 flex-shrink-0">
                      <Button
                        onClick={() =>
                          updateStatusMutation.mutate({
                            exchangeId: exchange.id,
                            status: ExchangeStatus.ACCEPTED,
                          })
                        }
                        size="sm"
                        isLoading={updateStatusMutation.isPending}
                      >
                        Accept
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() =>
                          updateStatusMutation.mutate({
                            exchangeId: exchange.id,
                            status: ExchangeStatus.REJECTED,
                          })
                        }
                        size="sm"
                        isLoading={updateStatusMutation.isPending}
                      >
                        Reject
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
