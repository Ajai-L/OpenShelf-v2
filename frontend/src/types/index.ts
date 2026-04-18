export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export enum BookCondition {
  NEW = 'NEW',
  GOOD = 'GOOD',
  FAIR = 'FAIR',
  POOR = 'POOR',
}

export enum BookStatus {
  AVAILABLE = 'AVAILABLE',
  PENDING = 'PENDING',
  EXCHANGED = 'EXCHANGED',
}

export enum ExchangeStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: Role;
  createdAt?: string;
  updatedAt?: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description?: string;
  condition: BookCondition;
  status: BookStatus;
  ownerId: string;
  ownerUsername: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ExchangeRequest {
  id: string;
  status: ExchangeStatus;
  requesterId: string;
  requesterUsername: string;
  receiverId: string;
  receiverUsername: string;
  requestedBookId: string;
  requestedBookTitle: string;
  offeredBookId?: string;
  offeredBookTitle?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  token: string;
  userId: string;
  username: string;
  email: string;
  role: Role;
}
