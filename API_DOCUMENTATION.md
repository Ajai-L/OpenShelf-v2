# OpenShelf API Documentation

**Complete REST API Reference for OpenShelf**

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Authentication](#authentication)
3. [Endpoints](#endpoints)
4. [Error Handling](#error-handling)
5. [Examples](#examples)

---

## 📌 Overview

### Base URL
```
http://localhost:8080/api
```

### Content Type
All requests and responses use `application/json`

### Response Format
```json
{
  "status": "success|error",
  "data": {},
  "message": "Optional message"
}
```

---

## 🔐 Authentication

### JWT Token

Tokens are obtained via `/auth/login` or `/auth/register` and must be included in all protected endpoints:

```
Authorization: Bearer <JWT_TOKEN>
```

**Token Expiration**: 24 hours

### Example Header
```
GET /api/books/my-books HTTP/1.1
Host: localhost:8080
Authorization: Bearer eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJ0ZXN0dXNlciIsImlhdCI6MTcxMzM2MjQwMCwiZXhwIjoxNzEzNDQ4ODAwfQ.xxx
Content-Type: application/json
```

---

## 🔌 Endpoints

### Authentication

#### Register
```
POST /auth/register
Content-Type: application/json
```

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

**Validation Rules:**
- `username`: 3-50 characters, required
- `email`: Valid email format, required, unique
- `password`: Minimum 6 characters, required

**Response (201 Created):**
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "userId": "123e4567-e89b-12d3-a456-426614174000",
  "username": "john_doe",
  "email": "john@example.com",
  "role": "USER"
}
```

**Error (400 Bad Request):**
```json
{
  "message": "Username already exists"
}
```

---

#### Login
```
POST /auth/login
Content-Type: application/json
```

**Request Body:**
```json
{
  "username": "john_doe",
  "password": "SecurePassword123"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "userId": "123e4567-e89b-12d3-a456-426614174000",
  "username": "john_doe",
  "email": "john@example.com",
  "role": "USER"
}
```

**Error (401 Unauthorized):**
```json
{
  "message": "Invalid credentials"
}
```

---

### Books

#### List Books
```
GET /books?page=0&size=10&search=query
Authorization: (Optional)
```

**Query Parameters:**
- `page`: Page number (0-indexed), default: 0
- `size`: Results per page, default: 10
- `search`: Search term (title or author)

**Response (200 OK):**
```json
{
  "content": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Clean Code",
      "author": "Robert C. Martin",
      "description": "A Handbook of Agile Software Craftsmanship",
      "condition": "GOOD",
      "status": "AVAILABLE",
      "ownerId": "123e4567-e89b-12d3-a456-426614174000",
      "ownerUsername": "john_doe",
      "createdAt": "2026-04-17T10:00:00Z",
      "updatedAt": "2026-04-17T10:00:00Z"
    }
  ],
  "totalPages": 5,
  "totalElements": 42,
  "currentPage": 0
}
```

---

#### Get Book Details
```
GET /books/{id}
Authorization: (Optional)
```

**Path Parameters:**
- `id`: Book UUID

**Response (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "description": "A Handbook of Agile Software Craftsmanship",
  "condition": "GOOD",
  "status": "AVAILABLE",
  "ownerId": "123e4567-e89b-12d3-a456-426614174000",
  "ownerUsername": "john_doe",
  "createdAt": "2026-04-17T10:00:00Z",
  "updatedAt": "2026-04-17T10:00:00Z"
}
```

**Error (404 Not Found):**
```json
{
  "message": "Book not found"
}
```

---

#### Create Book
```
POST /books
Authorization: Bearer <TOKEN>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Design Patterns",
  "author": "Gang of Four",
  "description": "Elements of Reusable Object-Oriented Software",
  "condition": "NEW"
}
```

**Validation Rules:**
- `title`: Required, non-empty
- `author`: Required, non-empty
- `description`: Optional
- `condition`: One of NEW, GOOD, FAIR, POOR

**Response (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440001",
  "title": "Design Patterns",
  "author": "Gang of Four",
  "description": "Elements of Reusable Object-Oriented Software",
  "condition": "NEW",
  "status": "AVAILABLE",
  "ownerId": "123e4567-e89b-12d3-a456-426614174000",
  "ownerUsername": "john_doe",
  "createdAt": "2026-04-17T10:05:00Z",
  "updatedAt": "2026-04-17T10:05:00Z"
}
```

**Error (401 Unauthorized):**
```json
{
  "message": "Unauthorized"
}
```

---

#### Update Book
```
PUT /books/{id}
Authorization: Bearer <TOKEN>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Design Patterns (Revised)",
  "author": "Gang of Four",
  "description": "Updated description",
  "condition": "GOOD"
}
```

**Response (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Design Patterns (Revised)",
  "author": "Gang of Four",
  "description": "Updated description",
  "condition": "GOOD",
  "status": "AVAILABLE",
  "ownerId": "123e4567-e89b-12d3-a456-426614174000",
  "ownerUsername": "john_doe",
  "createdAt": "2026-04-17T10:00:00Z",
  "updatedAt": "2026-04-17T10:10:00Z"
}
```

**Error (403 Forbidden):**
```json
{
  "message": "You can only update your own books"
}
```

---

#### Delete Book
```
DELETE /books/{id}
Authorization: Bearer <TOKEN>
```

**Response (204 No Content):** Empty response

**Error (403 Forbidden):**
```json
{
  "message": "You can only delete your own books"
}
```

---

#### Get My Books
```
GET /books/my-books
Authorization: Bearer <TOKEN>
```

**Response (200 OK):**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "description": "A Handbook of Agile Software Craftsmanship",
    "condition": "GOOD",
    "status": "AVAILABLE",
    "ownerId": "123e4567-e89b-12d3-a456-426614174000",
    "ownerUsername": "john_doe",
    "createdAt": "2026-04-17T10:00:00Z",
    "updatedAt": "2026-04-17T10:00:00Z"
  }
]
```

---

### Exchanges

#### Create Exchange Request
```
POST /exchanges
Authorization: Bearer <TOKEN>
Content-Type: application/json
```

**Request Body:**
```json
{
  "requestedBookId": "550e8400-e29b-41d4-a716-446655440000",
  "offeredBookId": "550e8400-e29b-41d4-a716-446655440001"
}
```

**Validation Rules:**
- `requestedBookId`: Required, must exist
- `offeredBookId`: Optional (null for pure giveaway)
- Cannot request your own book
- Offered book must be yours

**Response (200 OK):**
```json
{
  "id": "660f9500-f30c-52e5-b827-557766551111",
  "status": "PENDING",
  "requesterId": "234f5678-f90c-43e5-b827-557766551111",
  "requesterUsername": "alice_smith",
  "receiverId": "123e4567-e89b-12d3-a456-426614174000",
  "receiverUsername": "john_doe",
  "requestedBookId": "550e8400-e29b-41d4-a716-446655440000",
  "requestedBookTitle": "Clean Code",
  "offeredBookId": "550e8400-e29b-41d4-a716-446655440001",
  "offeredBookTitle": "Design Patterns",
  "createdAt": "2026-04-17T11:00:00Z",
  "updatedAt": "2026-04-17T11:00:00Z"
}
```

**Error (400 Bad Request):**
```json
{
  "message": "Book is not available for exchange"
}
```

---

#### Get My Exchanges
```
GET /exchanges/me
Authorization: Bearer <TOKEN>
```

**Response (200 OK):**
```json
[
  {
    "id": "660f9500-f30c-52e5-b827-557766551111",
    "status": "PENDING",
    "requesterId": "234f5678-f90c-43e5-b827-557766551111",
    "requesterUsername": "alice_smith",
    "receiverId": "123e4567-e89b-12d3-a456-426614174000",
    "receiverUsername": "john_doe",
    "requestedBookId": "550e8400-e29b-41d4-a716-446655440000",
    "requestedBookTitle": "Clean Code",
    "offeredBookId": "550e8400-e29b-41d4-a716-446655440001",
    "offeredBookTitle": "Design Patterns",
    "createdAt": "2026-04-17T11:00:00Z",
    "updatedAt": "2026-04-17T11:00:00Z"
  }
]
```

---

#### Update Exchange Status
```
PUT /exchanges/{id}/status
Authorization: Bearer <TOKEN>
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "ACCEPTED"
}
```

**Allowed Status Values:**
- `ACCEPTED`: Accept the exchange
- `REJECTED`: Reject the exchange
- `CANCELLED`: Cancel the exchange

**Response (200 OK):**
```json
{
  "id": "660f9500-f30c-52e5-b827-557766551111",
  "status": "ACCEPTED",
  "requesterId": "234f5678-f90c-43e5-b827-557766551111",
  "requesterUsername": "alice_smith",
  "receiverId": "123e4567-e89b-12d3-a456-426614174000",
  "receiverUsername": "john_doe",
  "requestedBookId": "550e8400-e29b-41d4-a716-446655440000",
  "requestedBookTitle": "Clean Code",
  "offeredBookId": "550e8400-e29b-41d4-a716-446655440001",
  "offeredBookTitle": "Design Patterns",
  "createdAt": "2026-04-17T11:00:00Z",
  "updatedAt": "2026-04-17T11:30:00Z"
}
```

**Error (403 Forbidden):**
```json
{
  "message": "Only the receiver can update the exchange status"
}
```

---

### Admin

#### Get Statistics
```
GET /admin/stats
Authorization: Bearer <ADMIN_TOKEN>
```

**Response (200 OK):**
```json
{
  "totalUsers": 42,
  "totalBooks": 156,
  "totalExchanges": 87
}
```

**Error (403 Forbidden):**
```json
{
  "message": "Access denied. Admin role required."
}
```

---

## ⚠️ Error Handling

### Common HTTP Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | Request successful |
| 201 | Created | Resource created |
| 204 | No Content | Successful deletion |
| 400 | Bad Request | Validation error |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | Permission denied |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Internal error |

### Error Response Format
```json
{
  "message": "Error description",
  "status": "error",
  "timestamp": "2026-04-17T10:00:00Z"
}
```

---

## 💡 Examples

### Complete Workflow Example

```bash
# 1. Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "alice",
    "email": "alice@example.com",
    "password": "password123"
  }'

# Response: Get TOKEN from response
TOKEN="eyJhbGciOiJIUzUxMiJ9..."

# 2. Create a book
curl -X POST http://localhost:8080/api/books \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Pragmatic Programmer",
    "author": "Hunt & Thomas",
    "condition": "GOOD"
  }'

# Response: Get BOOK_ID from response
BOOK_ID="550e8400-e29b-41d4-a716-446655440000"

# 3. Browse books
curl http://localhost:8080/api/books

# 4. Get book details
curl http://localhost:8080/api/books/$BOOK_ID

# 5. Get my books
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:8080/api/books/my-books

# 6. Get admin stats (if admin)
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:8080/api/admin/stats
```

---

## 🔄 Data Types

### Enums

**Role:**
```
USER
ADMIN
```

**BookCondition:**
```
NEW
GOOD
FAIR
POOR
```

**BookStatus:**
```
AVAILABLE
PENDING
EXCHANGED
```

**ExchangeStatus:**
```
PENDING
ACCEPTED
REJECTED
CANCELLED
```

---

## 📊 Rate Limiting

Currently not implemented. May be added in future versions.

---

## 🔗 Related Documentation

- [Quick Start Guide](QUICK_START.md)
- [Deployment Guide](DEPLOYMENT_GUIDE.md)
- [Project Summary](PROJECT_SUMMARY.md)

---

**Last Updated**: April 17, 2026  
**Version**: 1.0.0
