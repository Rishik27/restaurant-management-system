# Restaurant Management System - Authentication & Database Setup Guide

## Overview
This document explains the complete authentication and database setup for the restaurant management system with separate login flows for **Admin** and **User** roles.

---

## Architecture

### Database: MongoDB
- **Local Development**: MongoDB instance running on `localhost:27017`
- **Cloud Option**: MongoDB Atlas (recommended for production)

### Authentication
- **JWT (JSON Web Tokens)** for stateless authentication
- **Bcrypt** for secure password hashing
- **30-day token expiration** for security

### User Roles
1. **User**: Regular customers who can browse menu and manage cart
2. **Admin**: Restaurant administrators who can manage menu items and view analytics

---

## Backend Setup

### 1. Environment Configuration

Create a `.env` file in the `backend/` directory:

```env
MONGODB_URI=mongodb://localhost:27017/restaurant-management
JWT_SECRET=your_jwt_secret_key_change_this_in_production_@12345
PORT=3001
NODE_ENV=development
```

**For Production:**
- Use a strong, random JWT_SECRET
- Use MongoDB Atlas connection string
- Set NODE_ENV=production

### 2. Database Connection

The database connection is initialized in `backend/config/db.js` and called from `backend/server.js` on startup.

**To start MongoDB locally (macOS):**
```bash
# Using Homebrew
brew services start mongodb-community

# Or manually
mongod
```

### 3. MongoDB Setup (Local)

**Install MongoDB (if not already installed):**
```bash
# macOS with Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Verify MongoDB is running:**
```bash
mongo --version
# Or connect to it
mongo
```

---

## Frontend Setup

### 1. Environment
Frontend uses the unified API client at `src/services/apiClient.js` configured to communicate with the backend on `http://localhost:3001/api`.

### 2. Authentication Context
The `AuthContext` (in `src/context/AuthContext.jsx`) manages:
- User authentication state
- JWT token storage in localStorage
- Login/Register/Logout operations
- Protected routes based on user role

---

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed with bcrypt),
  role: String (enum: ['user', 'admin']),
  phone: String (optional),
  address: String (optional),
  createdAt: Date,
  updatedAt: Date
}
```

---

## API Endpoints

### Authentication Endpoints

**POST `/api/auth/register`**
- Register a new user or admin
- Request body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123",
  "role": "user" // or "admin"
}
```
- Response: `{ token, user }`

**POST `/api/auth/login`**
- Login with email, password, and role
- Request body:
```json
{
  "email": "john@example.com",
  "password": "securepassword123",
  "role": "user" // or "admin"
}
```
- Response: `{ token, user }`

**POST `/api/auth/logout`**
- Requires Authorization header: `Bearer <token>`
- Response: `{ message: "Logged out successfully" }`

---

## Running the Application

### Backend

```bash
cd backend
npm install
npm run dev  # Uses nodemon for auto-restart
```

Server will start on `http://localhost:3001`

### Frontend

```bash
cd frontend/restaurant-management
npm install
npm run dev
```

Frontend will start on `http://localhost:5173` (Vite default)

---

## Login & Registration Flow

### User Registration (First Time)
1. User visits `/login`
2. Selects **"👤 User Login"** tab
3. Clicks **"Sign Up"** to switch to registration
4. Enters: Full Name, Email, Password, Confirm Password
5. Clicks **"Create Account"**
6. Backend:
   - Validates input
   - Checks if email exists
   - Hashes password with bcrypt
   - Creates user record with role: "user"
   - Generates JWT token
7. Frontend:
   - Stores token and user data in localStorage
   - Redirects to `/menu` (user dashboard)

### User Login
1. User visits `/login`
2. Selects **"👤 User Login"** tab (default)
3. Enters: Email, Password
4. Clicks **"Sign In"**
5. Backend:
   - Finds user by email
   - Verifies password with bcrypt
   - Validates role matches "user"
   - Generates JWT token
6. Frontend:
   - Stores token and user data in localStorage
   - Redirects to `/menu`

### Admin Registration
1. Admin visits `/login`
2. Selects **"🔐 Admin Login"** tab
3. Clicks **"Sign Up"** to switch to registration
4. Enters: Full Name, Email, Password, Confirm Password
5. Clicks **"Create Account"**
6. Backend creates user with role: "admin"
7. Frontend redirects to `/admin` (admin dashboard)

### Admin Login
1. Admin visits `/login`
2. Selects **"🔐 Admin Login"** tab
3. Enters: Email, Password
4. Clicks **"Sign In"**
5. Backend validates role matches "admin"
6. Frontend redirects to `/admin`

---

## Protected Routes

### For Users
- `/menu` - View menu items
- `/cart` - Manage shopping cart

### For Admins
- `/admin` - Admin dashboard (manage menu items, analytics, etc.)

**Protected Route Implementation:**
- Uses `ProtectedRoute` component in `App.jsx`
- Checks localStorage for token and user role
- Redirects to `/login` if not authenticated or wrong role

---

## Security Features

1. **Password Hashing**: bcrypt with 10 salt rounds
2. **JWT Tokens**: Signed with secret key, 30-day expiration
3. **CORS**: Configured to allow frontend requests
4. **Email Validation**: Regex pattern validation for email format
5. **Password Requirements**: Minimum 6 characters
6. **Token Expiration**: Automatic token refresh on 401 errors (redirects to login)

---

## Testing the System

### Test User Account
```
Email: user@test.com
Password: password123
Role: user
```

### Test Admin Account
```
Email: admin@test.com
Password: password123
Role: admin
```

**To create these accounts:**
1. Go to login page
2. Register with the above credentials
3. Or use MongoDB CLI:

```bash
mongo
use restaurant-management
db.users.insertOne({
  name: "Test User",
  email: "user@test.com",
  password: "$2a$10$...", // bcrypt hashed password
  role: "user",
  createdAt: new Date()
})
```

---

## Troubleshooting

### MongoDB Connection Failed
- Ensure MongoDB is running: `brew services list`
- Check connection string in `.env`
- Verify port 27017 is accessible

### Token Expired
- Token expires after 30 days
- User is automatically redirected to login
- Clear browser cache and localStorage if needed

### CORS Errors
- Ensure backend is running on port 3001
- Frontend should be on `http://localhost:5173`
- Check CORS configuration in `backend/server.js`

### Password Not Matching During Login
- Ensure password is at least 6 characters
- Check for extra spaces in password
- Verify bcrypt hashing is working correctly

---

## Database Backup & Management

### Backup Data (Local MongoDB)
```bash
mongodump --uri "mongodb://localhost:27017/restaurant-management" --out ./backup
```

### Restore Data
```bash
mongorestore --uri "mongodb://localhost:27017/restaurant-management" ./backup/restaurant-management
```

### View Data in MongoDB CLI
```bash
mongo
use restaurant-management
db.users.find()
db.menuitems.find()
```

---

## Next Steps

1. **Email Verification**: Add email verification during registration
2. **Password Reset**: Implement forgot password functionality
3. **Two-Factor Authentication**: Add 2FA for admin accounts
4. **Analytics**: Track user orders and admin activities
5. **Role-Based Menu Operations**: Implement menu CRUD operations with admin-only access
6. **Rate Limiting**: Add rate limiting to prevent brute-force attacks

---

## File Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   └── authController.js     # Auth logic (register, login, logout)
├── middleware/
│   └── auth.js               # JWT verification & role checking
├── models/
│   └── User.js               # User schema with bcrypt
├── routes/
│   └── authRoutes.js         # Auth endpoints
├── server.js                 # Express app setup
├── .env                      # Environment variables
└── package.json

frontend/restaurant-management/src/
├── context/
│   └── AuthContext.jsx       # Auth state management
├── services/
│   └── apiClient.js          # Unified API client with interceptors
├── pages/
│   └── login.jsx             # Dual login UI (user & admin)
├── components/
│   └── Navbar.jsx            # Navigation with logout
├── styles/
│   ├── login.css             # Login form styling
│   └── navbar.css            # Navbar styling
├── App.jsx                   # Protected routes setup
└── main.jsx                  # AuthProvider wrapper
```

---

## Support
For issues or questions, check the error messages in:
- Backend console logs
- Browser DevTools (Network & Console tabs)
- MongoDB CLI for data verification
