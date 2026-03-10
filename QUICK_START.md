# Quick Start Guide

## Prerequisites
- Node.js (v16+)
- MongoDB installed and running
- npm or yarn

## Step 1: Start MongoDB (macOS)
```bash
brew services start mongodb-community
# Or if using Docker:
docker run -d -p 27017:27017 --name mongo mongo:latest
```

## Step 2: Start Backend
```bash
cd backend
npm install  # Skip if already done
npm run dev
```
✅ Backend running on `http://localhost:3001`

## Step 3: Start Frontend (in new terminal)
```bash
cd frontend/restaurant-management
npm install  # Skip if already done
npm run dev
```
✅ Frontend running on `http://localhost:5173`

## Step 4: Access the Application
Open browser and go to: `http://localhost:5173/login`

## Demo Accounts to Create

### Create User Account
1. Click **"👤 User Login"** tab
2. Click **"Sign Up"**
3. Fill in:
   - Name: John Doe
   - Email: user@example.com
   - Password: Password123
   - Confirm: Password123
4. Click **"Create Account"**
5. ✅ You'll be redirected to `/menu`

### Create Admin Account
1. Click **"🔐 Admin Login"** tab
2. Click **"Sign Up"**
3. Fill in:
   - Name: Admin User
   - Email: admin@example.com
   - Password: AdminPass123
   - Confirm: AdminPass123
4. Click **"Create Account"**
5. ✅ You'll be redirected to `/admin`

## After Creating Accounts

### Login as User
1. Go to `/login`
2. Select **"👤 User Login"** tab
3. Enter: user@example.com / Password123
4. Click **"Sign In"**
5. ✅ Access menu and cart

### Login as Admin
1. Go to `/login`
2. Select **"🔐 Admin Login"** tab
3. Enter: admin@example.com / AdminPass123
4. Click **"Sign In"**
5. ✅ Access admin dashboard

## View Your Data in MongoDB

```bash
# Open MongoDB CLI
mongo

# Switch to database
use restaurant-management

# View all users
db.users.find()

# View specific user
db.users.findOne({ email: "user@example.com" })
```

## Troubleshooting

**"MongoDB connection failed"**
- Check if MongoDB is running: `brew services list`
- Start it: `brew services start mongodb-community`

**"CORS error"**
- Ensure backend is running on port 3001
- Clear browser cache

**"Invalid token"**
- Clear localStorage and login again
- DevTools → Application → Storage → Clear All

**"Password mismatch during login"**
- Ensure password is typed correctly
- No extra spaces
- Password must be at least 6 characters

## Features Implemented

✅ Separate admin and user login  
✅ User registration & authentication  
✅ JWT token-based authentication  
✅ Bcrypt password hashing  
✅ Protected routes (user vs admin)  
✅ Role-based access control  
✅ MongoDB persistent storage  
✅ Logout functionality  
✅ Token refresh on unauthorized access  
✅ Form validation & error messages  

## Next Steps

After testing:
1. Update your admin/user dashboards
2. Implement menu CRUD operations
3. Add order management
4. Setup email notifications
5. Deploy to production

---

**All done!** Your authentication system is ready to use. 🎉
