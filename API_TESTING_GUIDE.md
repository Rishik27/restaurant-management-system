# API Testing Guide

## Quick Test with cURL

### 1. Register a User
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "user"
  }'
```

**Expected Response (201)**:
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

### 2. Register an Admin
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "adminpass123",
    "role": "admin"
  }'
```

---

### 3. Login as User
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123",
    "role": "user"
  }'
```

**Expected Response (200)**:
```json
{
  "success": true,
  "message": "Logged in successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

### 4. Login as Admin
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "adminpass123",
    "role": "admin"
  }'
```

---

### 5. Logout
```bash
curl -X POST http://localhost:3001/api/auth/logout \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

Replace `YOUR_TOKEN_HERE` with the token from login response.

**Expected Response (200)**:
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## Testing with Postman

### Setup Collection

1. **Create New Collection**: "Restaurant Auth"

2. **Create Environment Variables**:
   - Variable name: `BASE_URL` → Value: `http://localhost:3001`
   - Variable name: `TOKEN` → Value: (will be auto-filled)
   - Variable name: `USER_EMAIL` → Value: `user@test.com`
   - Variable name: `ADMIN_EMAIL` → Value: `admin@test.com`

3. **Create Requests** (add these to collection):

#### Request 1: Register User
- **Method**: POST
- **URL**: `{{BASE_URL}}/api/auth/register`
- **Body** (raw JSON):
```json
{
  "name": "Test User",
  "email": "{{USER_EMAIL}}",
  "password": "password123",
  "role": "user"
}
```
- **Tests** (auto-save token):
```javascript
if (pm.response.code === 201) {
  var jsonData = pm.response.json();
  pm.environment.set("TOKEN", jsonData.token);
}
```

#### Request 2: Register Admin
- **Method**: POST
- **URL**: `{{BASE_URL}}/api/auth/register`
- **Body** (raw JSON):
```json
{
  "name": "Test Admin",
  "email": "{{ADMIN_EMAIL}}",
  "password": "admin123",
  "role": "admin"
}
```

#### Request 3: Login User
- **Method**: POST
- **URL**: `{{BASE_URL}}/api/auth/login`
- **Body** (raw JSON):
```json
{
  "email": "{{USER_EMAIL}}",
  "password": "password123",
  "role": "user"
}
```
- **Tests** (auto-save token):
```javascript
if (pm.response.code === 200) {
  var jsonData = pm.response.json();
  pm.environment.set("TOKEN", jsonData.token);
}
```

#### Request 4: Login Admin
- **Method**: POST
- **URL**: `{{BASE_URL}}/api/auth/login`
- **Body** (raw JSON):
```json
{
  "email": "{{ADMIN_EMAIL}}",
  "password": "admin123",
  "role": "admin"
}
```

#### Request 5: Logout
- **Method**: POST
- **URL**: `{{BASE_URL}}/api/auth/logout`
- **Headers**:
  - Key: `Authorization`
  - Value: `Bearer {{TOKEN}}`

---

## Error Cases to Test

### Invalid Email
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John",
    "email": "invalid-email",
    "password": "password123",
    "role": "user"
  }'
```
**Expected (400)**: `"Please provide a valid email"`

---

### Password Too Short
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John",
    "email": "john@example.com",
    "password": "pass",
    "role": "user"
  }'
```
**Expected (400)**: `"Password must be at least 6 characters"`

---

### Duplicate Email
```bash
# Register first time
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John",
    "email": "john@example.com",
    "password": "password123",
    "role": "user"
  }'

# Try to register again with same email
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane",
    "email": "john@example.com",
    "password": "password456",
    "role": "user"
  }'
```
**Expected (400)**: `"Email already registered"`

---

### Wrong Role During Login
```bash
# Register as user
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John",
    "email": "john@example.com",
    "password": "password123",
    "role": "user"
  }'

# Try to login as admin
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123",
    "role": "admin"
  }'
```
**Expected (401)**: `"User is not registered as admin"`

---

### Missing Required Fields
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com"
  }'
```
**Expected (400)**: `"Please provide email, password, and role"`

---

### Invalid Token
```bash
curl -X POST http://localhost:3001/api/auth/logout \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer invalid-token-123"
```
**Expected (401)**: `"Invalid token"`

---

### No Token Provided
```bash
curl -X POST http://localhost:3001/api/auth/logout \
  -H "Content-Type: application/json"
```
**Expected (401)**: `"No token provided"`

---

## JavaScript Testing (Node.js)

### Setup
```bash
npm install axios
```

### Test File (`test-auth.js`)
```javascript
const axios = require('axios');

const BASE_URL = 'http://localhost:3001/api';

async function testAuth() {
  try {
    // 1. Register User
    console.log('1. Registering user...');
    const registerRes = await axios.post(`${BASE_URL}/auth/register`, {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
      role: 'user'
    });
    console.log('✓ User registered:', registerRes.data.user.email);
    const token = registerRes.data.token;

    // 2. Login
    console.log('\n2. Logging in...');
    const loginRes = await axios.post(`${BASE_URL}/auth/login`, {
      email: 'test@example.com',
      password: 'password123',
      role: 'user'
    });
    console.log('✓ Login successful:', loginRes.data.user.name);

    // 3. Logout
    console.log('\n3. Logging out...');
    const logoutRes = await axios.post(
      `${BASE_URL}/auth/logout`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log('✓ Logout successful');

    // 4. Try to use expired token (should fail)
    console.log('\n4. Testing expired token (should fail)...');
    try {
      await axios.post(
        `${BASE_URL}/auth/logout`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (err) {
      console.log('✓ Token validation works:', err.response.data.message);
    }

  } catch (error) {
    console.error('✗ Error:', error.response?.data || error.message);
  }
}

testAuth();
```

**Run it**:
```bash
node test-auth.js
```

---

## Database Verification

### Using MongoDB CLI (Local)
```bash
mongosh
use restaurant-management

# View all users
db.users.find()

# View specific user
db.users.findOne({ email: "user@example.com" })

# Check password is hashed (not plain text)
db.users.findOne({ email: "user@example.com" }).password
# Should start with: $2a$ (bcrypt prefix)

# Count users
db.users.countDocuments()
```

### Using MongoDB Atlas
1. Go to MongoDB Atlas dashboard
2. Click "Databases" → "Collections"
3. Select "restaurant-management" database
4. View "users" collection

---

## Common Response Codes

| Code | Meaning | Example |
|------|---------|---------|
| 201 | Created | Registration successful |
| 200 | OK | Login/Logout successful |
| 400 | Bad Request | Missing fields, invalid email |
| 401 | Unauthorized | Invalid token, wrong role |
| 403 | Forbidden | Admin-only access |
| 500 | Server Error | Database connection failed |

---

## Performance Testing

### Load Test (Register 100 users)
```javascript
const axios = require('axios');

async function loadTest() {
  const baseURL = 'http://localhost:3001/api/auth/register';
  
  for (let i = 0; i < 100; i++) {
    const data = {
      name: `User ${i}`,
      email: `user${i}@test.com`,
      password: `password${i}`,
      role: 'user'
    };
    
    axios.post(baseURL, data)
      .then(() => console.log(`✓ User ${i} registered`))
      .catch(err => console.log(`✗ User ${i} failed`));
  }
}

loadTest();
```

This will help test database performance and connection pooling.

---

## Debugging Tips

### Check Backend Logs
Watch for error messages when:
- User registers
- User logs in
- Password doesn't match
- Email already exists

### Check Network in Browser
DevTools → Network tab:
- Watch requests to `http://localhost:3001/api/auth/*`
- Check response status
- Verify token is returned

### Check localStorage
DevTools → Application → Storage → LocalStorage:
- Token should be stored as `token`
- User data should be stored as `user`

### Check JWT Token
Decode token at [jwt.io](https://jwt.io):
- Paste token in "Encoded" section
- View decoded data
- Check `exp` (expiration) claim

---

**Happy Testing!** 🚀
