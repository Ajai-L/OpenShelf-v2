import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../services/api';
import { BookCard } from '../components/BookCard';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Book } from '../types';

interface BooksResponse {
  content: Book[];
  totalPages: number;
  totalElements: number;
  currentPage: number;
}

export const HomePage: React.FC = () => {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const pageSize = 12;

  const { data, isLoading, error } = useQuery({
    queryKey: ['books', page, search],
    queryFn: async () => {
      const response = await apiClient.get<BooksResponse>('/books', {
        params: {
          page,
          size: pageSize,
          ...(search && { search }),
        },
      });
      return response.data;
    },
  });

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(0); // Reset to first page on search
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Discover Books</h1>
          <p className="text-primary-100 text-lg">
            Browse our collection of books available for exchange. Find your next great read!
          </p>
        </div>
      </div>

      {/* Search Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Input
            placeholder="Search by title or author..."
            value={search}
            onChange={handleSearch}
            className="text-lg"
          />
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center py-12">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p className="mt-4 text-slate-600">Loading books...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-center">
            Failed to load books. Please try again later.
          </div>
        )}

        {/* Books Grid */}
        {data && (
          <>
            {data.content.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-slate-600">No books found</p>
                <p className="text-slate-500">Try adjusting your search terms</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                  {data.content.map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-600">
                    Showing {data.content.length} of {data.totalElements} books
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      onClick={() => setPage(Math.max(0, page - 1))}
                      disabled={page === 0}
                    >
                      Previous
                    </Button>
                    <span className="px-4 py-2 text-slate-600 font-medium">
                      Page {page + 1} of {data.totalPages}
                    </span>
                    <Button
                      variant="secondary"
                      onClick={() => setPage(Math.min(data.totalPages - 1, page + 1))}
                      disabled={page >= data.totalPages - 1}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};
