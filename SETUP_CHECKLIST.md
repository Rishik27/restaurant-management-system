# Setup Checklist

## Pre-Deployment Checklist ✅

### Step 1: Database Setup
- [ ] **Create MongoDB Instance**
  - [ ] Option A: Use MongoDB Atlas (recommended)
    - [ ] Create account at mongodb.com/cloud/atlas
    - [ ] Create free cluster
    - [ ] Create database user (admin/password)
    - [ ] Get connection string
    - [ ] Add IP whitelist (or allow anywhere for testing)
  - [ ] Option B: Use Docker (if Docker installed)
    - [ ] Run: `docker-compose up -d`
    - [ ] Verify MongoDB is running: `docker ps`
  - [ ] Option C: Install MongoDB locally (macOS)
    - [ ] Install: `brew install mongodb-community`
    - [ ] Start: `brew services start mongodb-community`
    - [ ] Verify: `mongosh` connects

- [ ] **Update Environment**
  - [ ] Edit `backend/.env`
  - [ ] Set `MONGODB_URI` with your connection string
  - [ ] Verify `JWT_SECRET` is set
  - [ ] Check `PORT=3001` is set

### Step 2: Backend Setup
- [ ] **Install Dependencies**
  - [ ] Navigate to `backend/` directory
  - [ ] Run: `npm install`
  - [ ] Verify installation (no errors)
  - [ ] Check `node_modules` folder exists

- [ ] **Verify Configuration**
  - [ ] `.env` file exists in `backend/`
  - [ ] All required environment variables are set
  - [ ] `MONGODB_URI` is correct for your setup
  - [ ] `JWT_SECRET` is a strong string

- [ ] **Start Backend**
  - [ ] Open terminal in `backend/` directory
  - [ ] Run: `npm run dev`
  - [ ] Wait for message: `"Server running on port 3001"`
  - [ ] Wait for message: `"MongoDB Connected: ..."`
  - [ ] Leave terminal running

### Step 3: Frontend Setup
- [ ] **Install Dependencies**
  - [ ] Navigate to `frontend/restaurant-management/` directory
  - [ ] Run: `npm install`
  - [ ] Verify axios is installed: `npm list axios`
  - [ ] Check no critical dependency errors

- [ ] **Verify Configuration**
  - [ ] `src/services/apiClient.js` exists
  - [ ] API base URL is `http://localhost:3001/api`
  - [ ] AuthContext is in `src/context/AuthContext.jsx`
  - [ ] Auth provider is used in `main.jsx`

- [ ] **Start Frontend**
  - [ ] Open new terminal in `frontend/restaurant-management/`
  - [ ] Run: `npm run dev`
  - [ ] Wait for message: `"http://localhost:5173"`
  - [ ] Leave terminal running

### Step 4: Test the System
- [ ] **Create User Account**
  - [ ] Open browser: `http://localhost:5173/login`
  - [ ] Select **"👤 User Login"** tab
  - [ ] Click **"Sign Up"**
  - [ ] Fill: Name, Email, Password, Confirm Password
  - [ ] Click **"Create Account"**
  - [ ] ✓ Redirected to `/menu` automatically
  - [ ] ✓ Navbar shows your name and "user" role
  - [ ] ✓ Logout button appears

- [ ] **Create Admin Account**
  - [ ] Go back to `/login`
  - [ ] Select **"🔐 Admin Login"** tab
  - [ ] Click **"Sign Up"**
  - [ ] Fill account details
  - [ ] Click **"Create Account"**
  - [ ] ✓ Redirected to `/admin` automatically
  - [ ] ✓ Navbar shows your name and "admin" role

- [ ] **Test Login/Logout**
  - [ ] Logout (click Logout in navbar)
  - [ ] ✓ Redirected to `/login`
  - [ ] Login with user account
  - [ ] ✓ Able to access `/menu` and `/cart`
  - [ ] Try accessing `/admin` (should redirect to /menu)
  - [ ] Logout and login as admin
  - [ ] ✓ Able to access `/admin`
  - [ ] Try accessing `/menu` as admin (allowed)

- [ ] **Test Form Validation**
  - [ ] Try registering with invalid email
  - [ ] ✓ Error message appears
  - [ ] Try registering with password < 6 chars
  - [ ] ✓ Error message appears
  - [ ] Try registering with existing email
  - [ ] ✓ Error message: "Email already registered"
  - [ ] Try login with wrong password
  - [ ] ✓ Error message appears

### Step 5: Verify Database
- [ ] **Check MongoDB Data**
  - [ ] Open MongoDB (Atlas dashboard or CLI)
  - [ ] Navigate to `restaurant-management` database
  - [ ] Click `users` collection
  - [ ] ✓ See your created accounts
  - [ ] ✓ Password fields start with `$2a$` (bcrypt hash)
  - [ ] ✓ Role field shows "user" or "admin"
  - [ ] ✓ Email addresses are correct

- [ ] **Run Database Queries**
  - [ ] If using MongoDB CLI:
    ```bash
    mongosh
    use restaurant-management
    db.users.find()
    ```
  - [ ] ✓ See all users
  - [ ] Count users:
    ```bash
    db.users.countDocuments()
    ```
  - [ ] ✓ Count matches created accounts

### Step 6: Test API Endpoints
- [ ] **Using curl (if familiar)**
  - [ ] Test register endpoint
  - [ ] Test login endpoint
  - [ ] Test logout endpoint
  - [ ] ✓ All return expected responses

- [ ] **Using Postman**
  - [ ] [ ] Import collection from `API_TESTING_GUIDE.md`
  - [ ] [ ] Test all endpoints
  - [ ] [ ] Verify token handling
  - [ ] [ ] Test error cases

### Step 7: Documentation Review
- [ ] **Read Setup Guides**
  - [ ] `QUICK_START.md` - Get started reference
  - [ ] `AUTHENTICATION_SETUP.md` - Detailed setup guide
  - [ ] `IMPLEMENTATION_SUMMARY.md` - What was implemented
  - [ ] `ARCHITECTURE.md` - System architecture overview
  - [ ] `API_TESTING_GUIDE.md` - How to test APIs

- [ ] **Understand File Structure**
  - [ ] Know where auth routes are
  - [ ] Know where auth controller is
  - [ ] Know where User model is
  - [ ] Know where API client is
  - [ ] Know where auth context is

### Step 8: Troubleshooting (if needed)
- [ ] **If Backend Won't Start**
  - [ ] Check MongoDB is running
  - [ ] Check `.env` file exists
  - [ ] Check port 3001 is not in use
  - [ ] Check all dependencies installed
  - [ ] Run: `npm install` again

- [ ] **If Frontend Won't Start**
  - [ ] Check port 5173 is not in use
  - [ ] Clear `node_modules` and reinstall
  - [ ] Check Node.js version (should be 16+)
  - [ ] Clear npm cache: `npm cache clean --force`

- [ ] **If MongoDB Connection Fails**
  - [ ] For Atlas: Check network access whitelist
  - [ ] For Atlas: Verify connection string
  - [ ] For local: Verify MongoDB is running
  - [ ] For Docker: Check container is running

- [ ] **If Login Doesn't Work**
  - [ ] Check backend console for errors
  - [ ] Check browser DevTools Network tab
  - [ ] Check browser console for JavaScript errors
  - [ ] Clear localStorage and try again
  - [ ] Check MongoDB has user records

### Step 9: Security Review
- [ ] **Verify Security Features**
  - [ ] Passwords are hashed (check in database)
  - [ ] JWT tokens are generated on login
  - [ ] Protected routes require authentication
  - [ ] Admin routes require admin role
  - [ ] Tokens expire after 30 days

- [ ] **Pre-Production Checks**
  - [ ] Change `JWT_SECRET` to strong random value
  - [ ] Change MongoDB password if using default
  - [ ] Enable HTTPS (in production)
  - [ ] Use environment-specific `.env` files
  - [ ] Remove debug console.logs

---

## Next Steps (After Basic Setup Works)

### Short Term (This Week)
- [ ] Implement menu CRUD operations (admin only)
- [ ] Build menu display for users
- [ ] Implement cart functionality
- [ ] Add order placement system

### Medium Term (This Month)
- [ ] Email verification on signup
- [ ] Password reset functionality
- [ ] User profile management
- [ ] Order history tracking
- [ ] Admin analytics dashboard

### Long Term (Future)
- [ ] Two-factor authentication
- [ ] Payment integration
- [ ] Push notifications
- [ ] Mobile app
- [ ] API documentation (Swagger/OpenAPI)
- [ ] Rate limiting & API security
- [ ] Database backups & monitoring

---

## Useful Commands

### Backend
```bash
# Start development server
npm run dev

# Start production server
npm start

# Install dependencies
npm install
```

### Frontend
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Install dependencies
npm install
```

### MongoDB (Local)
```bash
# Start MongoDB service (macOS)
brew services start mongodb-community

# Stop MongoDB service
brew services stop mongodb-community

# Open MongoDB shell
mongosh

# Check if running
brew services list
```

### MongoDB (Atlas via CLI)
```bash
# Connect to Atlas cluster
mongosh "mongodb+srv://user:password@cluster.mongodb.net/database"

# View all databases
show dbs

# Use a database
use restaurant-management

# View collections
show collections

# View all documents
db.users.find()

# View specific document
db.users.findOne({email: "user@example.com"})

# Count documents
db.users.countDocuments()

# Delete all documents (careful!)
db.users.deleteMany({})
```

---

## Quick Reference URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173/login |
| Backend | http://localhost:3001/api |
| MongoDB Compass (local) | mongodb://localhost:27017 |
| MongoDB Atlas | https://cloud.mongodb.com |
| MongoDB Express (if using Docker) | http://localhost:8081 |

---

## Support Resources

- **Backend Error Logs**: Check terminal running `npm run dev`
- **Frontend Error Logs**: Browser DevTools → Console
- **API Debugging**: Browser DevTools → Network tab
- **Database Debugging**: MongoDB CLI or Atlas dashboard
- **Documentation**: Read AUTHENTICATION_SETUP.md for detailed info

---

## Success Criteria ✨

You'll know everything is working when:

✅ Backend starts without errors
✅ Frontend starts without errors
✅ Can register new user account
✅ Can login with created account
✅ Can register admin account
✅ Can login as admin
✅ Data appears in MongoDB
✅ Navbar shows logged-in user name
✅ Logout functionality works
✅ Protected routes redirect to login when not authenticated
✅ Wrong role gets redirected (user can't access /admin)
✅ All form validation works
✅ Error messages display correctly

**When all above are ✅, your authentication system is complete!** 🎉

---

**Last Updated**: March 9, 2026
**Status**: ✅ Complete & Ready to Test
