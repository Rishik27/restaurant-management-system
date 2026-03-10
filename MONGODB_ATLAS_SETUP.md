# MongoDB Atlas Setup (Free Cloud Database)

## Why MongoDB Atlas?
- **Free tier**: 512MB of storage
- **Always accessible**: No local installation needed
- **Production-ready**: Same as production environment
- **Easy to test**: Accessible from anywhere

## Step-by-Step Setup

### 1. Create MongoDB Atlas Account
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click **"Try Free"** or **"Register"**
3. Create account with email/password or sign up with Google

### 2. Create a Cluster
1. After login, click **"Create Deployment"**
2. Choose **"Free"** tier (512MB storage is enough for testing)
3. Select your region (closest to you for better performance)
4. Click **"Create Deployment"**
5. Wait for cluster to deploy (usually 5-10 minutes)

### 3. Set Database User
1. In the cluster dashboard, go to **"Security" → "Database Access"**
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Set username: `admin`
5. Set password: `your_secure_password` (save this!)
6. Click **"Add User"**

### 4. Get Connection String
1. Click **"Databases"** tab
2. Find your cluster, click **"Connect"**
3. Choose **"Connect your application"**
4. Select **"Node.js"** and **"Version 4.0 or later"**
5. Copy the connection string
6. It should look like: `mongodb+srv://admin:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

### 5. Update `.env` File
Replace the MONGODB_URI in `backend/.env`:

```env
MONGODB_URI=mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/restaurant-management?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_change_this_in_production_@12345
PORT=3001
NODE_ENV=development
```

Replace:
- `YOUR_PASSWORD` with the password you set
- `cluster0.xxxxx` with your actual cluster info from the connection string

### 6. Allow Network Access
1. Go to **"Security" → "Network Access"**
2. Click **"Add IP Address"**
3. Choose **"Allow Access from Anywhere"** (for testing)
   - For production: Add specific IP addresses
4. Click **"Confirm"**

### 7. Test Connection
In backend directory, run:
```bash
npm run dev
```

You should see: `MongoDB Connected: cluster0.xxxxx.mongodb.net`

---

## Viewing Your Data

### Option 1: MongoDB Atlas UI
1. Go to MongoDB Atlas dashboard
2. Click "Databases"
3. Click "Collections"
4. View all collections and documents

### Option 2: MongoDB Express (Alternative)
Install and run locally:
```bash
# Install MongoDB CLI
brew install mongosh

# Connect to your cluster
mongosh "mongodb+srv://admin:password@cluster0.xxxxx.mongodb.net/restaurant-management"
```

Then run queries:
```
use restaurant-management
db.users.find()
db.users.findOne({email: "user@example.com"})
```

---

## Free Tier Limitations
- **512MB storage** (good for testing)
- **No backup** (but you can export data)
- **3 free shared clusters**
- **Shared resources** (good for testing)

## When to Upgrade
- **5GB storage**: Upgrade to $0.15/month shared tier
- **Dedicated resources**: $57/month (production)
- **Auto-scaling**: Available on paid tiers

---

## Troubleshooting

### Connection Timeout
- Check network access is allowed (Security → Network Access)
- Verify IP address whitelist includes your current IP
- Check password doesn't have special characters that need encoding

### Database Not Found
- Ensure database name is `restaurant-management` in connection string
- Verify database was created (should auto-create on first write)

### Authentication Failed
- Verify username and password in connection string
- Check if user exists in Database Access tab
- Recreate user if needed

---

## Backup Your Data

### Export Data from MongoDB Atlas
1. Go to your cluster
2. Click **"Command Line Tools"**
3. Follow instructions to install `mongodump`
4. Run export command to backup locally

### Import Data Back
```bash
mongorestore --uri "mongodb+srv://admin:password@cluster0.xxxxx.mongodb.net/restaurant-management" ./dump/restaurant-management
```

---

## Next Steps After Setup
1. ✅ MongoDB Atlas is ready
2. Run backend with `npm run dev`
3. Run frontend with `npm run dev`
4. Go to `http://localhost:5173/login`
5. Create test accounts
6. Verify data appears in MongoDB Atlas dashboard

**That's it! Your cloud database is ready!** 🚀
