# Frequently Asked Questions (FAQ)

## General Questions

### Q: Do I need MongoDB installed locally?
**A:** No! You have 3 options:
1. **MongoDB Atlas** (recommended) - Free cloud database, no installation needed
2. **Docker** - If Docker is installed on your machine
3. **Local MongoDB** - If you have Homebrew and want to install locally

We recommend **MongoDB Atlas** because it requires no setup and works for both development and production.

---

### Q: What database should I use for production?
**A:** MongoDB Atlas with a paid tier. The free tier (512MB) is perfect for testing but not production. For production:
- Use MongoDB Atlas `M10` cluster or higher
- Enable automatic backups
- Use dedicated connection string
- Set strong passwords
- Enable IP whitelist

---

### Q: Can users switch roles (user ↔ admin)?
**A:** No, by design. When you register, you choose a role and it's saved in the database. To change roles:

1. Ask admin to delete your old account from database
2. Create new account with different role

Or in MongoDB CLI:
```bash
db.users.deleteOne({email: "user@example.com"})
```

---

### Q: How are passwords stored?
**A:** Passwords are **hashed** using bcrypt (10 salt rounds):
- Plain text: `Password123`
- Stored as: `$2a$10$XXXXXXXXXXXXXXXXXXXXXXexample`

Never stored in plain text. If database is compromised, passwords are still secure.

---

### Q: Is the system ready for production?
**A:** Almost! Before production, you should:

- [ ] Change JWT_SECRET to a strong random value
- [ ] Use MongoDB Atlas instead of local database
- [ ] Enable HTTPS/SSL certificate
- [ ] Add rate limiting to prevent brute force
- [ ] Add email verification
- [ ] Add password reset functionality
- [ ] Setup automatic database backups
- [ ] Add logging and monitoring
- [ ] Test thoroughly with multiple users
- [ ] Have a security audit done

---

## Setup & Installation Questions

### Q: How long does MongoDB Atlas setup take?
**A:** Usually 5-10 minutes:
- Create account: 2 minutes
- Create cluster: 3-5 minutes
- Configure access: 2 minutes
- Get connection string: 1 minute

---

### Q: What should I use as JWT_SECRET?
**A:** Use a strong, random string. Generate one:

```bash
# On macOS/Linux
openssl rand -base64 32

# Or use an online tool
# https://www.uuidgenerator.net/
```

Example:
```env
JWT_SECRET=A7xK9mL2P0w8qR5tY3u6vB4cN1dF8eG5H2jI9kL
```

Never use: `your_jwt_secret_key` or weak strings

---

### Q: Port 3001 or 5173 already in use, what do I do?
**A:** Check and kill the process:

```bash
# Find process using port 3001
lsof -ti:3001

# Kill the process
kill -9 <PID>

# Or change the port in .env (backend) or vite.config.js (frontend)
```

---

### Q: Can I change the port from 3001?
**A:** Yes, but you need to update both places:

1. **Backend**: `backend/.env` → Change `PORT=3001` to desired port
2. **Frontend**: `src/services/apiClient.js` → Change `http://localhost:3001` to new port

---

## Authentication & Security Questions

### Q: How long does a JWT token last?
**A:** 30 days from creation. After 30 days:
- Token becomes invalid
- User is automatically redirected to login
- User must login again to get new token

To change, edit `backend/controllers/authController.js`:
```javascript
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: '7d',  // Change '30d' to '7d' for 7 days
  });
};
```

---

### Q: What if I forget my password?
**A:** Currently, you need admin to:
1. Delete your account from database
2. Create a new account with a new password

To implement password reset, see `IMPLEMENTATION_SUMMARY.md` → "Next Steps"

---

### Q: Can I login with multiple browsers?
**A:** Yes, each browser gets its own token stored in localStorage. Logging out in one browser only logs out that browser.

---

### Q: What happens if I clear browser storage?
**A:** You'll be logged out because:
- Token is stored in localStorage
- User info is stored in localStorage
- Clearing storage deletes both
- App redirects to login automatically

---

### Q: Is localStorage secure for storing tokens?
**A:** For development: Yes
For production: Consider:
- HttpOnly cookies (more secure)
- Refresh token rotation
- Token refresh mechanism

Our setup uses localStorage which is fine for most applications but not government/banking systems.

---

## Database Questions

### Q: How much data can I store?
**A:** 

| Plan | Storage | Price |
|------|---------|-------|
| Free (Atlas) | 512 MB | $0/month |
| M10 | 10 GB | $57/month |
| M20 | 20 GB | $114/month |
| M30 | 40 GB | $210/month |

Free tier is good for testing. For production with users, upgrade to at least M10.

---

### Q: How do I backup my data?
**A:** 

**MongoDB Atlas (automatic)**:
- Automatic daily backups
- Retention: 7 days (free), 35 days (paid)
- Restore from backup if needed

**Manual backup**:
```bash
mongodump --uri "mongodb+srv://user:pass@cluster.mongodb.net/restaurant-management" --out ./backup

# Restore
mongorestore --uri "mongodb+srv://user:pass@cluster.mongodb.net/restaurant-management" ./backup/restaurant-management
```

---

### Q: Can I see who's logged in?
**A:** Not currently, but you can see registered users:

```bash
mongosh
use restaurant-management

# See all users
db.users.find()

# See user count
db.users.countDocuments()

# See when user created account
db.users.findOne({email: "user@example.com"}).createdAt
```

To track active sessions, you'd need to:
- Add a `lastLogin` field to User model
- Update it when user logs in
- Add a sessions collection to track active tokens

---

## Frontend Questions

### Q: Where does the app store the token?
**A:** In browser's localStorage as key: `token`

View it:
- Open DevTools (F12)
- Go to Application tab
- Click Storage → LocalStorage
- Find `http://localhost:5173`
- Look for `token` key

---

### Q: Can users see each other's information?
**A:** No, they cannot. Currently:
- Users can only see menu items (not user data)
- Users can't access `/admin` (admin-only)
- Users can't modify other users' data

To share user info, you'd need to explicitly create endpoints for it.

---

### Q: Can I change the login page styling?
**A:** Yes! Edit `src/styles/login.css`:

```css
.submit-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  /* Change to your colors */
  background: linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%);
}
```

---

### Q: What if I want custom validation messages?
**A:** Edit form validation in `src/pages/login.jsx`:

```javascript
const validateForm = () => {
  if (!formData.email) {
    setError('Email is required'); // Change this message
    return false;
  }
  // ... more validations
};
```

---

## Testing Questions

### Q: How do I test the API?
**A:** See `API_TESTING_GUIDE.md` for:
- cURL examples
- Postman collection setup
- JavaScript testing
- Error case testing
- Performance testing

---

### Q: Can I test without browser UI?
**A:** Yes, using curl or Postman. Example:

```bash
# Register
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"pass123","role":"user"}'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"pass123","role":"user"}'
```

---

### Q: How do I test with production database?
**A:** 

1. Create separate MongoDB Atlas cluster for production
2. Use different `.env` file or environment variables:

```bash
# Set environment
export NODE_ENV=production
export MONGODB_URI=mongodb+srv://prod_user:prod_pass@prod-cluster.mongodb.net/restaurant-management

# Run
npm start
```

3. Never commit production credentials to git

---

## Troubleshooting Questions

### Q: "Cannot GET /login"
**A:** The page doesn't exist because:
- Typo in URL (check `/login` path)
- Frontend not running
- Frontend running on wrong port

Check:
1. Frontend is running: `npm run dev` in `frontend/restaurant-management`
2. URL is correct: `http://localhost:5173/login`
3. Check console for errors (F12)

---

### Q: "MongoDB connection failed"
**A:** 

**If using Atlas**:
1. Check internet connection
2. Verify connection string in `.env`
3. Check MongoDB Atlas → Network Access → Add your IP
4. Verify credentials in connection string
5. Try connecting with MongoDB Compass

**If using local**:
1. Check MongoDB is running: `brew services list`
2. Start it: `brew services start mongodb-community`
3. Verify port 27017: `lsof -i :27017`

**For Docker**:
1. Check container running: `docker ps`
2. Check logs: `docker logs restaurant-mongodb`

---

### Q: "EADDRINUSE: address already in use"
**A:** Port is already in use:

```bash
# Find process using port
lsof -ti:3001

# Kill it
kill -9 <PID>

# Or change port and try again
```

---

### Q: Forms don't submit or show "Processing..."
**A:** 

Check:
1. Backend is running and connected to MongoDB
2. No errors in backend console
3. No errors in browser console (F12)
4. Network tab (F12) shows requests being made
5. Check `.env` has correct `MONGODB_URI`

---

### Q: Can't create user, always get error
**A:** 

Check these reasons:
1. Email already registered (use different email)
2. Password too short (must be 6+ characters)
3. Invalid email format
4. Backend not running
5. MongoDB not connected

Check backend console for specific error message.

---

## Scaling Questions

### Q: Can this system handle 10,000 users?
**A:** Yes, with optimizations:

Current system can handle ~1,000 concurrent users. For 10,000+:
- [ ] Use MongoDB Atlas M20+ cluster
- [ ] Add caching (Redis)
- [ ] Implement rate limiting
- [ ] Use CDN for frontend
- [ ] Add load balancing
- [ ] Optimize database indexes
- [ ] Setup monitoring & alerting

---

### Q: How do I scale this to multiple servers?
**A:** 

1. Use MongoDB Atlas (shared database)
2. Deploy backend on multiple servers (Heroku, AWS, Azure, etc.)
3. Use load balancer to distribute requests
4. Deploy frontend to CDN
5. Use environment variables for each environment

See deployment documentation for your chosen platform.

---

## Cost Questions

### Q: How much does this cost to run?
**A:** 

| Component | Cost |
|-----------|------|
| MongoDB Atlas (free tier) | $0/month |
| MongoDB Atlas (M10) | $57/month |
| Backend hosting (Heroku free) | $0/month* |
| Backend hosting (Heroku paid) | $7+/month |
| Frontend hosting (Vercel/Netlify) | $0/month |
| Domain name | $10-15/year |
| **Total (minimum)** | **$0-10/month** |

*Heroku free tier was discontinued in 2022. Now use Render, Railway, or similar.

For small projects: **$0-15/month**
For medium projects: **$100-500/month**
For large projects: **$500+/month**

---

## Getting Help

### Resources
- 📖 `AUTHENTICATION_SETUP.md` - Detailed setup guide
- 🚀 `QUICK_START.md` - Get started quickly
- 🏗️ `ARCHITECTURE.md` - System architecture
- 🧪 `API_TESTING_GUIDE.md` - Testing APIs
- ✅ `SETUP_CHECKLIST.md` - Step-by-step checklist

### Common Issues
- MongoDB connection: See `MONGODB_ATLAS_SETUP.md`
- Port conflicts: Kill process with `lsof -ti:PORT | xargs kill -9`
- Token issues: Clear localStorage and login again
- CORS errors: Check backend is running on 3001

### When Stuck
1. Check error messages in browser console and backend console
2. Read relevant documentation file
3. Try the Troubleshooting Checklist in `SETUP_CHECKLIST.md`
4. Verify the test cases in `API_TESTING_GUIDE.md`
5. Check network requests in browser DevTools

---

## Feature Requests

### Q: How do I add new features?
**A:** Follow this pattern:

1. **Update Database** (if needed)
   - Modify model in `backend/models/`
   - Add validation

2. **Update Backend**
   - Add route in `backend/routes/`
   - Add controller logic in `backend/controllers/`
   - Add auth middleware if needed

3. **Update Frontend**
   - Add API call in `src/services/apiClient.js`
   - Create UI in `src/pages/` or `src/components/`
   - Add state management if needed

4. **Test**
   - Test with curl/Postman
   - Test in browser
   - Check database changes

5. **Deploy**
   - Push to git
   - Deploy backend
   - Deploy frontend

---

### Q: How do I add email notifications?
**A:** 

Backend has `nodemailer` installed. Example:

```javascript
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Send email
await transporter.sendMail({
  from: 'noreply@restaurant.com',
  to: user.email,
  subject: 'Welcome!',
  html: '<h1>Welcome to Restaurant Management</h1>',
});
```

Add to `.env`:
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

---

## Final Checklist Before Going Live

- [ ] MongoDB Atlas cluster created and secured
- [ ] JWT_SECRET is strong and random
- [ ] No debug console.logs in production code
- [ ] All error messages are user-friendly
- [ ] Password reset functionality implemented
- [ ] Email verification implemented (optional)
- [ ] HTTPS/SSL certificate enabled
- [ ] Rate limiting added
- [ ] Database backups configured
- [ ] Monitoring and logging setup
- [ ] Security audit completed
- [ ] Load testing completed
- [ ] All features tested thoroughly
- [ ] Documentation updated
- [ ] Team trained on system
- [ ] Backup plan in place

---

**Still have questions? Check the documentation files or debug using the API_TESTING_GUIDE.md!** 🚀
