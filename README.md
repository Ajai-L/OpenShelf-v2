# OpenShelf - Peer-to-Peer Book Exchange Platform

A modern, full-stack book exchange platform built with Spring Boot and React.

## Project Structure

```
OpenShelf-v1/
├── backend/                 # Spring Boot backend
│   ├── src/main/
│   │   ├── java/com/openshelf/backend/
│   │   │   ├── domain/         # JPA Entities
│   │   │   ├── dto/            # Data Transfer Objects
│   │   │   ├── repository/     # Spring Data Repositories
│   │   │   ├── service/        # Business Logic
│   │   │   ├── controller/     # REST Controllers
│   │   │   └── config/         # Configuration (Security, JWT, etc.)
│   │   └── resources/
│   │       └── application.yml # Database & JWT config
│   └── pom.xml             # Maven configuration
│
└── frontend/               # React + Vite frontend
    ├── src/
    │   ├── components/     # Reusable UI components
    │   ├── pages/          # Page components
    │   ├── services/       # API client (Axios)
    │   ├── hooks/          # Custom React hooks
    │   ├── context/        # React Context (Auth)
    │   ├── types/          # TypeScript interfaces
    │   ├── App.tsx         # Main App component
    │   ├── main.tsx        # Entry point
    │   └── index.css       # Global styles with Tailwind
    ├── index.html          # HTML entry point
    ├── package.json        # npm dependencies
    ├── vite.config.ts      # Vite configuration
    ├── tsconfig.json       # TypeScript configuration
    ├── tailwind.config.js  # Tailwind CSS configuration
    └── postcss.config.js   # PostCSS configuration
```

## Tech Stack

### Backend
- **Framework**: Spring Boot 4.0.5
- **Language**: Java 17
- **Database**: PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: Spring Security with BCrypt
- **Build**: Maven

### Frontend
- **Framework**: React 18+
- **Language**: TypeScript (Strict Mode)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: React Context + TanStack Query
- **HTTP Client**: Axios

## Getting Started

### Prerequisites
- Java 17+
- Node.js 16+
- PostgreSQL 12+
- Maven
- npm or yarn

### Backend Setup

1. **Configure Database**
   ```bash
   # Create PostgreSQL database
   createdb openshelf
   ```

2. **Configure application.yml**
   Edit `backend/src/main/resources/application.yml`:
   ```yaml
   spring:
     datasource:
       url: jdbc:postgresql://localhost:5432/openshelf
       username: your_db_user
       password: your_db_password
     jpa:
       hibernate:
         ddl-auto: update
   ```

3. **Build and Run**
   ```bash
   cd backend
   mvn clean install
   mvn spring-boot:run
   ```
   Backend will start at `http://localhost:8080`

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env.local
   # Edit .env.local if backend is not at http://localhost:8080
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   Frontend will start at `http://localhost:5173`

4. **Build for Production**
   ```bash
   npm run build
   npm run preview
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive JWT token

### Books
- `GET /api/books` - List all available books (paginated, searchable)
- `GET /api/books/{id}` - Get book details
- `POST /api/books` - Create a new book (authenticated)
- `PUT /api/books/{id}` - Update a book (owner/admin)
- `DELETE /api/books/{id}` - Delete a book (owner/admin)
- `GET /api/books/my-books` - Get current user's books

### Exchanges
- `POST /api/exchanges` - Propose a book exchange
- `GET /api/exchanges/me` - Get all exchanges for current user
- `PUT /api/exchanges/{id}/status` - Accept/reject an exchange request

### Admin
- `GET /api/admin/stats` - Get platform statistics (admin only)

## Authentication Flow

1. User registers or logs in via the frontend
2. Backend validates credentials and returns JWT token
3. Frontend stores token in localStorage
4. Axios interceptor automatically adds `Authorization: Bearer <token>` header to all requests
5. On token expiration (401 response), user is redirected to login

## Features Implemented

✅ **Backend**
- JPA entities with UUID primary keys
- JWT-based stateless authentication
- Role-based authorization (USER, ADMIN)
- Book management (CRUD, search, pagination)
- Exchange request system with status tracking
- Book status transitions (AVAILABLE → PENDING → EXCHANGED)
- Admin statistics dashboard

✅ **Frontend**
- Responsive UI with Tailwind CSS
- React Router navigation
- Protected routes for authenticated users
- Admin-only routes
- Book browsing with search and pagination
- Authentication pages (Login/Register)
- Reusable UI components (Button, Input, Modal, BookCard)

## Next Steps

The following features are ready to be implemented:

1. **Dashboard/My Books** - User's book collection management
2. **My Exchanges** - View incoming/outgoing exchange requests
3. **Book Details Page** - Individual book view with exchange request form
4. **Admin Dashboard** - User management and platform statistics
5. **Notifications** - Real-time notifications for exchange requests
6. **User Profiles** - View other users' profiles and book collections

## Development

### Code Style
- Frontend: TypeScript strict mode, ESLint
- Backend: Maven standard conventions

### Adding a New API Feature

1. Create entity in `backend/src/main/java/com/openshelf/backend/domain/`
2. Create repository in `repository/`
3. Create DTOs in `dto/`
4. Create service in `service/`
5. Create controller in `controller/`
6. Create TypeScript types in `frontend/src/types/`
7. Create frontend services/hooks in `frontend/src/services/` and `frontend/src/hooks/`
8. Build UI components in `frontend/src/pages/` or `frontend/src/components/`

## Troubleshooting

### Backend won't start
- Ensure PostgreSQL is running: `psql -U postgres`
- Check database connection in application.yml
- Run `mvn clean install` to rebuild

### Frontend build fails
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Check Node.js version with `node --version`

### CORS issues
- Ensure Vite proxy is configured in `vite.config.ts`
- Check Spring Security CORS configuration in backend

## License

MIT

## Contributing

Contributions are welcome! Please follow the existing code style and submit pull requests to the main branch.
