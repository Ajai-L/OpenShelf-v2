# OpenShelf - Complete Build & Deployment Guide

## Overview

The OpenShelf project is now fully built with:
- **Backend**: Spring Boot 4.0.5 with REST APIs, JWT authentication, and PostgreSQL
- **Frontend**: React 18 + Vite + TypeScript with modern UI components

This guide covers setup, development, and deployment instructions.

---

## 📋 Prerequisites

### Required Software
- **Java Development Kit (JDK)**: Version 17 or higher
  - Download: https://www.oracle.com/java/technologies/downloads/#java17
  - Verify: `java -version`

- **Node.js**: Version 16+ with npm
  - Download: https://nodejs.org/
  - Verify: `node --version` && `npm --version`

- **PostgreSQL**: Version 12 or higher
  - Download: https://www.postgresql.org/download/
  - Verify: `psql --version`

- **Maven**: Version 3.8+
  - Download: https://maven.apache.org/download.cgi
  - Verify: `mvn -version`

---

## 🚀 Quick Start

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create PostgreSQL database
createdb -U postgres openshelf
# When prompted, enter your postgres password

# Build the project
mvn clean package

# Run the application
mvn spring-boot:run
```

Backend will be available at: **http://localhost:8080**

Check if it's running: Visit http://localhost:8080/api/books in your browser

### 2. Frontend Setup

```bash
# Navigate to frontend directory (in another terminal)
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be available at: **http://localhost:5173**

### 3. Test the Application

- Open http://localhost:5173 in your browser
- Register a new account
- Create books
- Browse available books
- Practice exchanging books

---

## 🔧 Detailed Backend Configuration

### Database Setup

1. **Create Database User**
   ```sql
   -- Connect as postgres user
   psql -U postgres

   -- Create user
   CREATE USER openshelf_user WITH PASSWORD 'openshelf_password';

   -- Grant privileges
   ALTER USER openshelf_user CREATEDB;
   GRANT ALL PRIVILEGES ON DATABASE openshelf TO openshelf_user;
   ```

2. **Update application.yml**
   ```yaml
   # backend/src/main/resources/application.yml
   spring:
     datasource:
       url: jdbc:postgresql://localhost:5432/openshelf
       username: openshelf_user
       password: openshelf_password
     jpa:
       hibernate:
         ddl-auto: update  # Creates tables automatically
   ```

3. **Verify Connection**
   ```bash
   psql -U openshelf_user -d openshelf
   ```

### Build & Run

```bash
cd backend

# Clean build
mvn clean verify

# Run with embedded server
mvn spring-boot:run

# Or build JAR and run
mvn clean package
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

### Available API Endpoints

**Health Check**
```bash
curl http://localhost:8080/api/books
```

**Authentication**
```bash
# Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'
```

---

## 🎨 Detailed Frontend Configuration

### Development Mode

```bash
cd frontend

# Install dependencies (one-time)
npm install

# Start dev server with hot reload
npm run dev

# Run linter
npm run lint
```

### Build for Production

```bash
cd frontend

# Build optimized distribution
npm run build

# Preview production build locally
npm run preview
```

### Environment Variables

Create `.env.local` file:
```env
VITE_API_URL=http://localhost:8080/api
```

### Project Structure

```
frontend/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── BookCard.tsx
│   │   ├── Navigation.tsx
│   │   └── ProtectedRoute.tsx
│   ├── pages/                # Full page components
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── ExchangesPage.tsx
│   │   ├── BookDetailsPage.tsx
│   │   └── AdminPage.tsx
│   ├── services/             # API communication
│   │   └── api.ts
│   ├── context/              # React Context
│   │   └── AuthContext.tsx
│   ├── types/                # TypeScript types
│   │   └── index.ts
│   ├── App.tsx               # Main app component
│   ├── main.tsx              # Entry point
│   └── index.css             # Global styles
├── index.html                # HTML template
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript config
├── tailwind.config.js        # Tailwind CSS config
└── package.json              # Dependencies
```

---

## 🔐 Security Considerations

### Backend Security
- ✅ JWT token-based authentication
- ✅ Password hashing with BCrypt
- ✅ Role-based access control (RBAC)
- ✅ Protected endpoints with Spring Security
- ✅ CORS configured for development

### Frontend Security
- ✅ Tokens stored in localStorage
- ✅ Automatic Bearer token injection
- ✅ Protected routes guard authentication
- ✅ 401 response handling (redirect to login)
- ✅ Form validation and sanitization

### Production Recommendations
- [ ] Enable HTTPS/TLS encryption
- [ ] Use environment-specific config files
- [ ] Implement rate limiting
- [ ] Add CSRF protection
- [ ] Implement CORS whitelisting
- [ ] Use secure session management
- [ ] Regular security audits
- [ ] Implement logging and monitoring

---

## 🧪 Testing

### Backend Testing
```bash
cd backend

# Run all tests
mvn test

# Run specific test class
mvn test -Dtest=BackendApplicationTests
```

### Frontend Testing (Manual)
```bash
# Test authentication flow
1. Register new account
2. Login with credentials
3. Verify token in localStorage
4. Check authorization headers

# Test book management
1. Add new book from dashboard
2. Search books on homepage
3. View book details
4. Request exchange

# Test exchange flow
1. Request book exchange
2. Accept/reject incoming requests
3. View exchange history
```

---

## 📊 Architecture & Database

### Entity Relationships
```
User (1) ─── (Many) Book
User (1) ─── (Many) ExchangeRequest (as requester)
User (1) ─── (Many) ExchangeRequest (as receiver)
Book (1) ─── (Many) ExchangeRequest (as requested)
Book (1) ─── (Many) ExchangeRequest (as offered)
```

### Database Schema
- **users**: User accounts with roles
- **books**: Book listings with owner reference
- **exchange_requests**: Exchange proposals with status tracking

---

## 🚨 Troubleshooting

### Backend Issues

**Port 8080 Already in Use**
```bash
# Find process on port 8080
lsof -i :8080

# Kill process
kill -9 <PID>
```

**Database Connection Error**
```bash
# Verify PostgreSQL is running
psql -U postgres -c "SELECT version();"

# Check connection string in application.yml
```

**Build Fails**
```bash
# Clean and rebuild
mvn clean verify -U

# Check Java version
java -version
```

### Frontend Issues

**Port 5173 Already in Use**
```bash
# Vite will automatically try next port (5174, 5175, etc.)
# Or specify port: npm run dev -- --port 3000
```

**Dependencies Not Installing**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Proxy Not Working**
```bash
# Check vite.config.ts has correct backend URL
# Ensure backend is running on http://localhost:8080
```

---

## 📦 Production Deployment

### Backend Deployment

1. **Build JAR**
   ```bash
   cd backend
   mvn clean package -DskipTests
   ```

2. **Deploy to Server**
   ```bash
   # Copy JAR to server
   scp target/backend-0.0.1-SNAPSHOT.jar user@server:/app/

   # Run on server
   java -jar backend-0.0.1-SNAPSHOT.jar
   ```

### Frontend Deployment

1. **Build for Production**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy Static Files**
   ```bash
   # Upload dist/ to web server (Nginx, Apache, etc.)
   scp -r dist/* user@server:/var/www/openshelf/
   ```

3. **Configure Web Server**
   ```nginx
   # Example Nginx config
   server {
     listen 80;
     server_name openshelf.com;

     root /var/www/openshelf;
     index index.html;

     location / {
       try_files $uri /index.html;
     }

     location /api {
       proxy_pass http://backend:8080;
     }
   }
   ```

---

## 📝 Environment Variables

### Backend (application.yml)
```yaml
spring:
  datasource:
    url: ${DB_URL:jdbc:postgresql://localhost:5432/openshelf}
    username: ${DB_USER:openshelf_user}
    password: ${DB_PASSWORD:openshelf_password}
  jpa:
    hibernate:
      ddl-auto: ${JPA_HIBERNATE_DDL:update}

jwt:
  secret: ${JWT_SECRET:mySecretKeyForJWTTokenGenerationAndValidation12345678901234567890}
  expiration: ${JWT_EXPIRATION:86400000}
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8080/api
```

---

## 🤝 Contributing

### Code Style
- Backend: Java conventions, camelCase, 100-char line limit
- Frontend: TypeScript strict mode, ESLint rules

### Adding Features
1. Create feature branch
2. Make changes following code style
3. Test thoroughly
4. Commit with meaningful messages
5. Submit pull request

---

## 📞 Support & Issues

For issues or questions:
1. Check existing documentation
2. Review error logs
3. Verify all prerequisites are installed
4. Check backend is running: http://localhost:8080
5. Check frontend can reach backend in browser console

---

## 📄 License

MIT License - See LICENSE file for details

---

## 🎯 Next Steps

### Immediate Improvements
- [ ] Add notification system
- [ ] Implement user profiles
- [ ] Add image upload for books
- [ ] Implement messaging system
- [ ] Add review/rating system

### Scaling & Performance
- [ ] Implement caching (Redis)
- [ ] Add database indexing
- [ ] Optimize queries
- [ ] Implement pagination everywhere
- [ ] Add request throttling

### DevOps & Deployment
- [ ] Setup Docker containers
- [ ] Create CI/CD pipeline (GitHub Actions)
- [ ] Setup automated testing
- [ ] Monitor application logs
- [ ] Setup auto-scaling

---

**Happy Coding! 🚀**
