import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import apiClient from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Book } from '../types';

export const BookDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [isExchangeModalOpen, setIsExchangeModalOpen] = useState(false);
  const [offeredBookId, setOfferedBookId] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { data: book, isLoading: bookLoading } = useQuery({
    queryKey: ['book', id],
    queryFn: async () => {
      if (!id) throw new Error('Book ID is required');
      const response = await apiClient.get<Book>(`/books/${id}`);
      return response.data;
    },
    enabled: !!id,
  });

  const { data: myBooks } = useQuery({
    queryKey: ['myBooks'],
    queryFn: async () => {
      const response = await apiClient.get<Book[]>('/books/my-books');
      return response.data || [];
    },
    enabled: isAuthenticated && isExchangeModalOpen,
  });

  const createExchangeMutation = useMutation({
    mutationFn: async () => {
      const payload: any = {
        requestedBookId: id,
      };
      if (offeredBookId) {
        payload.offeredBookId = offeredBookId;
      }
      return await apiClient.post('/exchanges', payload);
    },
    onSuccess: () => {
      setIsExchangeModalOpen(false);
      setOfferedBookId('');
      alert('Exchange request sent successfully!');
      navigate('/exchanges');
    },
    onError: (error: any) => {
      setErrors({
        general: error.response?.data?.message || 'Failed to create exchange request',
      });
    },
  });

  if (bookLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-slate-600">Loading book details...</p>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-slate-600 mb-4">Book not found</p>
          <Link to="/">
            <Button>Back to Books</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isOwnBook = book.ownerId === user?.id;
  const conditionColors = {
    NEW: 'bg-green-100 text-green-800',
    GOOD: 'bg-blue-100 text-blue-800',
    FAIR: 'bg-yellow-100 text-yellow-800',
    POOR: 'bg-red-100 text-red-800',
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link to="/" className="text-primary-600 hover:text-primary-700 font-medium mb-6 inline-block">
          ← Back to Books
        </Link>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
            {/* Left Column - Book Cover/Placeholder */}
            <div className="flex items-center justify-center">
              <div className="w-full aspect-square bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center shadow-lg">
                <div className="text-center text-white">
                  <p className="text-5xl mb-4">📖</p>
                  <p className="font-semibold">{book.title}</p>
                  <p className="text-sm opacity-90">{book.author}</p>
                </div>
              </div>
            </div>

            {/* Right Column - Book Details */}
            <div className="md:col-span-2">
              {/* Header */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${conditionColors[book.condition]}`}
                  >
                    {book.condition}
                  </span>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    book.status === 'AVAILABLE'
                      ? 'bg-green-100 text-green-800'
                      : book.status === 'PENDING'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                  }`}>
                    {book.status}
                  </span>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{book.title}</h1>
                <p className="text-lg text-slate-600 mb-4">by {book.author}</p>
              </div>

              {/* Owner Info */}
              <div className="bg-slate-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-slate-600 mb-1">Book Owner</p>
                <p className="font-semibold text-slate-900">{book.ownerUsername}</p>
              </div>

              {/* Description */}
              {book.description && (
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-slate-900 mb-3">Description</h2>
                  <p className="text-slate-700 leading-relaxed">{book.description}</p>
                </div>
              )}

              {/* Book Info */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="border border-slate-200 rounded-lg p-4">
                  <p className="text-sm text-slate-600 mb-1">Condition</p>
                  <p className="font-semibold text-slate-900">{book.condition}</p>
                </div>
                <div className="border border-slate-200 rounded-lg p-4">
                  <p className="text-sm text-slate-600 mb-1">Status</p>
                  <p className="font-semibold text-slate-900">{book.status}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                {isAuthenticated && !isOwnBook && book.status === 'AVAILABLE' && (
                  <Button onClick={() => setIsExchangeModalOpen(true)}>Request Exchange</Button>
                )}
                {isOwnBook && (
                  <Button variant="secondary" disabled>
                    Your Book
                  </Button>
                )}
                {!isAuthenticated && (
                  <Link to="/login">
                    <Button>Sign In to Exchange</Button>
                  </Link>
                )}
                {book.status !== 'AVAILABLE' && (
                  <Button variant="secondary" disabled>
                    Not Available
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exchange Modal */}
      <Modal
        isOpen={isExchangeModalOpen}
        onClose={() => {
          setIsExchangeModalOpen(false);
          setErrors({});
        }}
        title="Request Exchange"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            createExchangeMutation.mutate();
          }}
          className="space-y-4"
        >
          {errors.general && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {errors.general}
            </div>
          )}

          {/* Request Book Info */}
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-blue-700 font-semibold mb-2">📖 You want to get:</p>
            <p className="text-blue-900 font-semibold">{book.title}</p>
            <p className="text-sm text-blue-800">by {book.author}</p>
          </div>

          {/* Offered Book */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              📚 Book you can offer (optional)
            </label>
            <select
              value={offeredBookId}
              onChange={(e) => setOfferedBookId(e.target.value)}
              disabled={createExchangeMutation.isPending}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">None - Pure giveaway</option>
              {myBooks?.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title} by {b.author}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-slate-600">
              Select a book from your collection to offer in exchange, or leave empty to request a pure giveaway
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setIsExchangeModalOpen(false);
                setErrors({});
              }}
              disabled={createExchangeMutation.isPending}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              isLoading={createExchangeMutation.isPending}
              disabled={!myBooks || (myBooks.length === 0 && !offeredBookId)}
              className="flex-1"
            >
              Send Request
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
