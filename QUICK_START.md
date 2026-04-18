# OpenShelf - Quick Start Guide

**Get OpenShelf running in 5 minutes!**

---

## ⚡ Prerequisites Check

```bash
# Check Java
java -version        # Should be 17+

# Check Node.js
node --version       # Should be 16+
npm --version

# Check PostgreSQL
psql --version       # Should be 12+

# Check Maven
mvn -version         # Should be 3.8+
```

---

## 🚀 Start Backend (5 minutes)

### 1. Setup Database
```bash
# Create database
createdb openshelf

# Verify
psql -U postgres -d openshelf
\dt
exit
```

### 2. Run Backend
```bash
cd backend
mvn spring-boot:run
```

✅ **Backend is running at http://localhost:8080**

**Verify:**
```bash
curl http://localhost:8080/api/books
# Should return empty array: []
```

---

## 🎨 Start Frontend (2 minutes)

### In a new terminal:
```bash
cd frontend
npm install          # One-time setup
npm run dev
```

✅ **Frontend is running at http://localhost:5173**

---

## 🧪 Test the Application

Open http://localhost:5173 in your browser:

1. **Register** (top right)
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `password123`

2. **Browse Books** (Home page)
   - Should be empty (no books yet)

3. **Add Books** (Dashboard)
   - Click "Dashboard" → "Add New Book"
   - Fill form and submit

4. **Exchange Books** (After adding 2+ books)
   - Click book details
   - Click "Request Exchange"

---

## 📝 Common Commands

### Backend
```bash
cd backend

# Clean build
mvn clean verify

# Run tests
mvn test

# Rebuild and run
mvn clean spring-boot:run

# Build JAR
mvn clean package
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

### Frontend
```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🔍 Useful URLs

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8080/api
- **Books**: http://localhost:8080/api/books
- **Admin Stats**: http://localhost:8080/api/admin/stats (after login)

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Port already in use?
lsof -i :8080
kill -9 <PID>

# Database connection failed?
psql -U postgres -d openshelf -c "SELECT 1"

# Check logs for errors
tail -f /tmp/spring.log
```

### Frontend won't start
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install

# Try different port
npm run dev -- --port 3000
```

### Can't connect to backend from frontend
```bash
# Ensure backend is running
curl http://localhost:8080/api/books

# Check CORS in browser console
# Check Vite proxy in vite.config.ts
```

---

## 📊 Database

### Connect to PostgreSQL
```bash
psql -U postgres -d openshelf

# View tables
\dt

# View users
SELECT id, username, email, role FROM users;

# View books
SELECT id, title, author, status FROM books;

# View exchanges
SELECT id, status, created_at FROM exchange_requests;

# Exit
\q
```

---

## 🔐 Authentication

### Demo Account
```
Username: testuser
Email: test@example.com
Password: password123
```

### JWT Token
- Generated on login/register
- Stored in browser localStorage
- Valid for 24 hours
- Sent in Authorization header: `Bearer <token>`

---

## 📚 What's Included

✅ **Backend** (Spring Boot)
- 4 Controllers (Auth, Books, Exchanges, Admin)
- 4 Services (Business logic)
- 3 Repositories (Data access)
- 7 Entities (Models)
- JWT Authentication
- Role-based authorization

✅ **Frontend** (React)
- 7 Pages (Home, Login, Register, Dashboard, Exchanges, BookDetails, Admin)
- 6 Components (Button, Input, Modal, BookCard, Navigation, ProtectedRoute)
- AuthContext (State management)
- Axios client (API communication)
- TanStack Query (Data fetching)
- Tailwind CSS (Styling)

---

## 📖 Documentation

- **PROJECT_SUMMARY.md** - Complete architecture & features
- **DEPLOYMENT_GUIDE.md** - Setup & deployment instructions
- **README.md** - Project overview

---

## 💡 Tips

### Development
- Backend auto-restarts on code changes (Spring Boot DevTools)
- Frontend hot-reloads on file changes
- Use browser DevTools to inspect network requests
- Check browser console for frontend errors
- Check terminal logs for backend errors

### Debugging
- Add `console.log()` in frontend code
- Add `System.out.println()` in backend code
- Use browser Debugger/DevTools
- Check Network tab for API requests

### Performance
- Frontend builds optimized dist/ folder
- Backend uses lazy loading for performance
- Use pagination for large datasets
- Implement caching for frequently accessed data

---

## 🎓 Learning Next

After getting the app running:

1. **Modify Frontend**
   - Change button colors in tailwind.config.js
   - Add new component in src/components/
   - Create new page in src/pages/

2. **Modify Backend**
   - Add new endpoint in controller
   - Add service logic
   - Create repository method

3. **Explore Database**
   - Add new field to entity
   - Run migrations (Hibernate auto-creates tables)

---

## ✨ What to Try

1. Register multiple accounts
2. Create books in each account
3. Search for books by title
4. Request book exchanges
5. Accept/reject exchanges
6. View your book collection
7. Check exchange history
8. Login as admin (role: ADMIN in DB)
9. View admin statistics

---

## 🎯 Success Checklist

- [ ] Backend running on http://localhost:8080
- [ ] Frontend running on http://localhost:5173
- [ ] Can register new account
- [ ] Can login with account
- [ ] Can create books
- [ ] Can browse books
- [ ] Can request exchange
- [ ] Can accept/reject exchanges
- [ ] Tailwind CSS styling works
- [ ] Navigation bar shows correct links

---

## 📞 Help

**If something doesn't work:**

1. Check terminal for error messages
2. Verify all prerequisites are installed
3. Check ports aren't already in use
4. Check database connection
5. Review DEPLOYMENT_GUIDE.md troubleshooting section

---

**You're all set! Start building! 🚀**
