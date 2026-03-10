# System Architecture Diagram

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                          BROWSER                                │
│  http://localhost:5173                                          │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                ┌──────────┴──────────┐
                │                     │
        ┌───────▼────────┐    ┌──────▼──────┐
        │ Login Page     │    │ Menu/Cart   │
        │ (React)        │    │ (Protected) │
        └────────┬────────┘    └─────────────┘
                 │
         (axios HTTP)
                 │
                 ▼
    ┌────────────────────────────┐
    │  API Client (apiClient.js) │
    │  - Auto-inject JWT token   │
    │  - 401 error handling       │
    └────────────┬───────────────┘
                 │
                 │ HTTP
                 │
    ┌────────────▼───────────────────────────────────────┐
    │         BACKEND (Express.js)                       │
    │         http://localhost:3001                      │
    │                                                    │
    │  ┌────────────────────────────────────────────┐  │
    │  │  POST /api/auth/register                   │  │
    │  │  POST /api/auth/login                      │  │
    │  │  POST /api/auth/logout                     │  │
    │  │  (+ more endpoints)                        │  │
    │  └────────────────────────────────────────────┘  │
    │                                                    │
    │  ┌────────────────────────────────────────────┐  │
    │  │  AuthController                            │  │
    │  │  - Hash password (bcrypt)                  │  │
    │  │  - Generate JWT token                      │  │
    │  │  - Verify password                         │  │
    │  └────────────────────────────────────────────┘  │
    │                                                    │
    │  ┌────────────────────────────────────────────┐  │
    │  │  Auth Middleware                           │  │
    │  │  - Verify JWT token                        │  │
    │  │  - Check user role                         │  │
    │  └────────────────────────────────────────────┘  │
    │                                                    │
    └────────────┬────────────────────────────────────┘
                 │
                 │ Mongoose ODM
                 │
    ┌────────────▼───────────────────────────────────┐
    │  MongoDB (Local or Atlas)                      │
    │                                                │
    │  Database: restaurant-management              │
    │                                                │
    │  ┌──────────────────────────────────────────┐ │
    │  │  users Collection                        │ │
    │  │  {                                       │ │
    │  │    _id: ObjectId                         │ │
    │  │    name: String                          │ │
    │  │    email: String (unique)                │ │
    │  │    password: String (bcrypt hashed)      │ │
    │  │    role: "user" | "admin"                │ │
    │  │    createdAt: Date                       │ │
    │  │    updatedAt: Date                       │ │
    │  │  }                                       │ │
    │  └──────────────────────────────────────────┘ │
    │                                                │
    └────────────────────────────────────────────────┘
```

---

## Authentication Flow Diagram

### Registration Flow

```
┌─────────────┐
│   User      │
│  Fills Form │
└──────┬──────┘
       │
       │ 1. Submit with:
       │    - name
       │    - email
       │    - password
       │    - role
       ▼
┌────────────────────────┐
│ Frontend Validation    │
│ - Check email format   │
│ - Check password min 6 │
│ - Confirm password     │
└──────┬─────────────────┘
       │
       │ 2. POST /api/auth/register
       ▼
┌────────────────────────────┐
│ Backend Registration       │
│ - Validate input           │
│ - Check email exists?      │
│ - YES: Return 400 error    │
│ - NO: Continue             │
└──────┬─────────────────────┘
       │
       │ 3. Hash password
       ▼
┌────────────────────────┐
│ bcrypt.hash()          │
│ (10 salt rounds)       │
└──────┬─────────────────┘
       │
       │ 4. Create user record
       ▼
┌────────────────────────┐
│ db.users.insertOne({   │
│   name: "John",        │
│   email: "john@ex.com",│
│   password: "$2a$10...",│ <- hashed
│   role: "user",        │
│   createdAt: Date,     │
│   updatedAt: Date      │
│ })                     │
└──────┬─────────────────┘
       │
       │ 5. Generate JWT Token
       ▼
┌────────────────────────┐
│ jwt.sign({             │
│   id: user._id,        │
│   role: user.role      │
│ }, JWT_SECRET,         │
│ {expiresIn: '30d'})    │
└──────┬─────────────────┘
       │
       │ 6. Return 201 with:
       │    { token, user }
       ▼
┌────────────────────────┐
│ Frontend:              │
│ - Save token to local  │
│ - Save user to local   │
│ - Redirect to /menu    │
└────────────────────────┘
```

### Login Flow

```
┌─────────────┐
│   User      │
│  Fills Form │
└──────┬──────┘
       │
       │ 1. Submit with:
       │    - email
       │    - password
       │    - role
       ▼
┌────────────────────────┐
│ Frontend Validation    │
│ - Check required       │
│ - Check email format   │
└──────┬─────────────────┘
       │
       │ 2. POST /api/auth/login
       ▼
┌────────────────────────────┐
│ Backend Login              │
│ - Find user by email       │
│ - NOT FOUND: 401 error     │
│ - FOUND: Continue          │
└──────┬─────────────────────┘
       │
       │ 3. Compare passwords
       ▼
┌────────────────────────┐
│ bcrypt.compare()       │
│ (stored hash vs input) │
│ - NO MATCH: 401 error  │
│ - MATCH: Continue      │
└──────┬─────────────────┘
       │
       │ 4. Check role matches
       ▼
┌────────────────────────────┐
│ if (user.role !== role) {  │
│   return 401 error         │
│ }                          │
└──────┬─────────────────────┘
       │
       │ 5. Generate JWT Token
       ▼
┌────────────────────────┐
│ jwt.sign({...})        │
│ (same as registration) │
└──────┬─────────────────┘
       │
       │ 6. Return 200 with:
       │    { token, user }
       ▼
┌────────────────────────┐
│ Frontend:              │
│ - Save token          │
│ - Save user           │
│ - Redirect based on   │
│   role:               │
│   - admin → /admin    │
│   - user → /menu      │
└────────────────────────┘
```

### API Request with Token

```
┌────────────────────────┐
│ Frontend makes request │
│ GET /api/menu          │
└──────┬─────────────────┘
       │
       │ Axios Interceptor:
       │ 1. Read token from localStorage
       │ 2. Add to headers
       ▼
┌──────────────────────────────────────┐
│ Authorization: Bearer <token>        │
│ Content-Type: application/json       │
└──────┬───────────────────────────────┘
       │
       │ HTTP Request to Backend
       ▼
┌──────────────────────────────────────┐
│ Auth Middleware (verifyToken)        │
│ 1. Extract token from header         │
│ 2. jwt.verify(token, secret)         │
│ 3. NO TOKEN: 401 error               │
│ 4. INVALID: 401 error                │
│ 5. VALID: Continue                   │
│ 6. Set req.user = decoded data       │
└──────┬───────────────────────────────┘
       │
       │ Route Handler
       ▼
┌──────────────────────────────────────┐
│ API Endpoint Executes                │
│ (has access to req.user)             │
│ Returns response                     │
└──────┬───────────────────────────────┘
       │
       │ Return to Frontend
       ▼
┌──────────────────────────────────────┐
│ If Status 401:                       │
│ Axios Interceptor:                   │
│ - Clear token                        │
│ - Clear user                         │
│ - Redirect to /login                 │
│                                      │
│ If Status 200:                       │
│ - Process response                   │
│ - Update UI                          │
└──────────────────────────────────────┘
```

---

## File Organization

```
Restaurant Management System/
│
├── Backend/
│   ├── config/
│   │   └── db.js ──────────────────> MongoDB Connection
│   │
│   ├── models/
│   │   └── User.js ────────────────> User Schema + Bcrypt
│   │
│   ├── controllers/
│   │   └── authController.js ──────> Auth Logic
│   │
│   ├── middleware/
│   │   └── auth.js ────────────────> JWT Verification
│   │
│   ├── routes/
│   │   └── authRoutes.js ─────────> API Endpoints
│   │
│   ├── server.js ──────────────────> Express Setup
│   ├── .env ────────────────────────> Config
│   └── package.json ───────────────> Dependencies
│
├── Frontend/
│   └── src/
│       ├── context/
│       │   └── AuthContext.jsx ────> State Management
│       │
│       ├── services/
│       │   └── apiClient.js ───────> HTTP Client + Interceptors
│       │
│       ├── pages/
│       │   └── login.jsx ─────────> Dual Login UI
│       │
│       ├── components/
│       │   └── Navbar.jsx ────────> Navigation
│       │
│       ├── styles/
│       │   ├── login.css ────────> Login Form Styles
│       │   └── navbar.css ──────> Navbar Styles
│       │
│       ├── App.jsx ────────────────> Protected Routes
│       └── main.jsx ────────────────> App Entry Point
│
├── MongoDB ──────────────────────> Database
│   └── restaurant-management
│       └── users collection
│
└── Documentation/
    ├── AUTHENTICATION_SETUP.md ──> Full Setup Guide
    ├── QUICK_START.md ──────────> Get Started in 5 mins
    ├── MONGODB_ATLAS_SETUP.md ──> Cloud DB Setup
    ├── API_TESTING_GUIDE.md ────> Testing Examples
    └── IMPLEMENTATION_SUMMARY.md -> What Was Built
```

---

## Component Hierarchy

```
<App>
  <BrowserRouter>
    <Navbar /> ────────────────── Uses useAuth()
    <Routes>
      <Route path="/login">
        <Login /> ─────────────── Uses useAuth(), manages form state
      </Route>
      
      <Route path="/menu">
        <ProtectedRoute /> ────── Checks auth, then renders
          <Menu />
        </ProtectedRoute>
      </Route>
      
      <Route path="/admin">
        <ProtectedRoute requireRole="admin" />
          <AdminDashboard />
        </ProtectedRoute>
      </Route>
    </Routes>
  </BrowserRouter>
</App>

Wrapped by:
<AuthProvider>
  └─ <App />
```

---

## Data Flow

### Storing Data
```
User Input
    │
    ▼
Frontend Validation
    │
    ▼ (if valid)
API Client (apiClient.js)
    │
    ▼ (HTTP POST)
Backend Route Handler
    │
    ▼
Controller Logic
    │
    ├─ Hash password (bcrypt)
    ├─ Generate JWT token
    │
    ▼
Database
    │
    ▼ (save user record)
MongoDB
    │
    ▼ (return response)
Frontend (update UI)
```

### Retrieving Data
```
Protected Route
    │
    ▼
Check localStorage for token
    │
    ├─ No token → Redirect to /login
    │
    └─ Has token → Allow access
        │
        ▼
    API Request with Bearer token
        │
        ▼
    Backend Auth Middleware
        │
        ├─ Verify JWT signature
        ├─ Check expiration
        │
        ▼
    Route Handler
        │
        ▼
    Database Query
        │
        ▼
    Return Data
        │
        ▼
    Frontend (display data)
```

---

## Security Layers

```
┌─────────────────────────────────────────────────────┐
│ Application Security Layers                         │
├─────────────────────────────────────────────────────┤
│                                                     │
│ Layer 1: Input Validation (Frontend)               │
│ ├─ Email format check                              │
│ ├─ Password length check                           │
│ └─ Required field check                            │
│                                                     │
│ Layer 2: HTTPS/CORS (Network)                      │
│ ├─ CORS configured for frontend origin             │
│ └─ JSON content-type enforcement                   │
│                                                     │
│ Layer 3: Input Validation (Backend)                │
│ ├─ Schema validation with Mongoose                 │
│ ├─ Email uniqueness check                          │
│ └─ Password length verification                    │
│                                                     │
│ Layer 4: Password Hashing (Cryptography)           │
│ ├─ Bcrypt with 10 salt rounds                      │
│ └─ Never store plain text passwords                │
│                                                     │
│ Layer 5: Authentication (JWT)                      │
│ ├─ Token signature verification                    │
│ ├─ Token expiration check                          │
│ └─ Role-based access control                       │
│                                                     │
│ Layer 6: Authorization (Backend)                   │
│ ├─ Protected routes with middleware                │
│ ├─ Role verification                               │
│ └─ User-specific data access                       │
│                                                     │
│ Layer 7: Session Management (Frontend)             │
│ ├─ localStorage token storage                      │
│ ├─ Auto logout on 401                              │
│ └─ Token refresh handling                          │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

**This architecture ensures secure, scalable, and maintainable authentication for both users and admins!** 🔐
