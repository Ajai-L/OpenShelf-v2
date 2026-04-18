import React from 'react';
import { Link } from 'react-router-dom';
import { Book } from '../types';

interface BookCardProps {
  book: Book;
  onAction?: () => void;
}

export const BookCard: React.FC<BookCardProps> = ({ book, onAction }) => {
  const conditionColors = {
    NEW: 'bg-green-100 text-green-800',
    GOOD: 'bg-blue-100 text-blue-800',
    FAIR: 'bg-yellow-100 text-yellow-800',
    POOR: 'bg-red-100 text-red-800',
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 h-40 flex items-center justify-center">
        <div className="text-center text-white px-4">
          <p className="font-semibold text-sm">{book.title}</p>
          <p className="text-xs opacity-90">{book.author}</p>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg text-slate-900 truncate">{book.title}</h3>
        <p className="text-sm text-slate-600 mb-3">{book.author}</p>

        {book.description && (
          <p className="text-sm text-slate-500 mb-3 line-clamp-2">{book.description}</p>
        )}

        <div className="flex items-center justify-between mb-4">
          <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${conditionColors[book.condition]}`}>
            {book.condition}
          </span>
          <span className="text-xs text-slate-500">by {book.ownerUsername}</span>
        </div>

        <div className="flex gap-2">
          <Link
            to={`/books/${book.id}`}
            className="flex-1 text-center px-3 py-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors text-sm font-medium"
          >
            View Details
          </Link>
          {onAction && (
            <button
              onClick={onAction}
              className="flex-1 px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
            >
              Request
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
