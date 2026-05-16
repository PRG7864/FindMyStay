# Phase 2: Authentication & Middleware - Complete Explanation

## Overview
This phase implements JWT-based authentication with secure password hashing, role-based access control, and comprehensive error handling.

---

## Files Created

### 1. `middleware/auth.js` - JWT Authentication Middleware

**Purpose:** Verify JWT tokens on protected routes and extract user information.

**Key Functions:**

```javascript
authMiddleware(req, res, next)
- Extracts token from "Authorization: Bearer <token>" header
- Verifies token signature using JWT_SECRET
- Attaches decoded user data to req.user
- Returns 401 if token is missing, invalid, or expired
```

**How JWT Works:**
```
1. User logs in → Server creates JWT token signed with SECRET
2. Client stores token in localStorage/sessionStorage
3. Client sends token in every authenticated request
4. Server verifies token signature and extracts user data
5. If valid, request proceeds; if invalid, returns 401
```

**JWT Token Structure:**
```
Header.Payload.Signature

Header: { "alg": "HS256", "typ": "JWT" }
Payload: { "userId": "507f1f77bcf86cd799439011", "role": "guest", "iat": 1234567890, "exp": 1235567890 }
Signature: HMACSHA256(Header + "." + Payload, SECRET_KEY)
```

**Role-Based Access Control:**
- `isHostOrAdmin`: Only hosts and admins can access
- `isAdmin`: Only admins can access
- Can be chained with `authMiddleware`

---

### 2. `middleware/errorHandler.js` - Error Handling

**Purpose:** Catch all errors and format them consistently.

**Error Types Handled:**

| Error Type | Cause | Status |
|-----------|-------|--------|
| Validation Error | Invalid input | 400 |
| Duplicate Key | Email already exists | 400 |
| Cast Error | Invalid ObjectId format | 400 |
| JsonWebTokenError | Tampered token | 401 |
| TokenExpiredError | Token older than 7 days | 401 |
| Server Error | Unexpected error | 500 |

**AppError Class:**
```javascript
throw new AppError('User not found', 404);
// → { success: false, message: 'User not found' }
```

---

### 3. `utils/validators.js` - Input Validation

**Purpose:** Validate user inputs before processing.

**Validation Functions:**

```javascript
validateEmail(email)
- Regex pattern check
- Returns true/false

validatePassword(password)
- Minimum 6 characters
- Returns { valid, message }

validateRegisterInput(data)
- Validates name, email, password, confirmPassword
- Returns { valid, errors: {...} }

validateLoginInput(data)
- Validates email and password
- Returns { valid, errors: {...} }
```

**Security Benefits:**
- Prevents invalid data from reaching database
- Provides clear error messages to clients
- Reduces database queries

---

### 4. `controllers/authController.js` - Authentication Logic

**Purpose:** Handle all authentication business logic.

**Main Functions:**

#### **register()**
```javascript
POST /api/auth/register
- Validates input
- Checks if email already exists
- Creates new user with hashed password
- Returns JWT token valid for 7 days
- Auto-triggers password hashing via User.pre('save')
```

**Password Hashing Flow:**
```
1. User sends plain password
2. authController receives password
3. User.create() called with plain password
4. Pre-save hook triggers:
   - Generate salt (10 rounds)
   - Hash password with salt
   - Replace plain password with hash
5. Hash stored in database
```

#### **login()**
```javascript
POST /api/auth/login
- Validates input
- Finds user by email
- Compares entered password with stored hash using bcrypt
- If match → generates and returns JWT token
- If no match → returns 401 Unauthorized
```

**Password Comparison:**
```javascript
// Never: if (password === user.passwordHash) ❌
// Always: await bcrypt.compare(password, user.passwordHash) ✓
```

#### **getProfile()**
```javascript
GET /api/auth/profile (Protected)
- Uses req.user.userId from JWT
- Finds user and populates wishlist
- Returns complete user object
```

#### **updateProfile()**
```javascript
PUT /api/auth/profile (Protected)
- Updates only provided fields
- Runs validators (minlength, maxlength, etc.)
- Returns updated user
```

#### **changePassword()**
```javascript
POST /api/auth/change-password (Protected)
- Verifies current password
- Validates new password requirements
- Updates passwordHash (triggers hashing again)
```

#### **generateToken()**
```javascript
Helper function
jwt.sign(
  { userId, role },           // Payload
  process.env.JWT_SECRET,     // Secret
  { expiresIn: '7d' }         // Options
)
// Returns: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

### 5. `routes/authRoutes.js` - Endpoint Definitions

**Route Structure:**

```javascript
POST /api/auth/register           → register (public)
POST /api/auth/login              → login (public)
GET  /api/auth/profile            → getProfile (protected)
PUT  /api/auth/profile            → updateProfile (protected)
POST /api/auth/change-password    → changePassword (protected)
POST /api/auth/logout             → logout (protected)
```

**Middleware Application:**
```javascript
// Public routes - no middleware
router.post('/register', register);

// Protected routes - requires authMiddleware
router.get('/profile', authMiddleware, getProfile);
//                     ↑ checks JWT token
```

---

### 6. `server.js` - Updated with Auth

**Changes Made:**

```javascript
// Import auth routes and error handler
const authRoutes = require('./routes/authRoutes');
const { errorHandler } = require('./middleware/errorHandler');

// Register auth routes
app.use('/api/auth', authRoutes);

// Error handler MUST be last
app.use(errorHandler);
```

**Request Flow:**
```
Client Request
    ↓
Express Middleware (json, cors, etc.)
    ↓
Route Handler (/api/auth/...)
    ↓
Auth Middleware (if protected) - verifies token
    ↓
Controller Function (register, login, etc.)
    ↓
    ├→ Success: Send response
    └→ Error: Caught and passed to next(error)
    ↓
Error Handler Middleware (catches all errors)
    ↓
Formatted Error Response to Client
```

---

## Security Features Implemented

### 1. **Password Security**
- ✅ Hashed with bcryptjs (10 salt rounds)
- ✅ Never stored or logged in plain text
- ✅ Compared securely using bcrypt.compare()
- ✅ Excluded from queries by default (select: false)

### 2. **Token Security**
- ✅ Signed with environment variable JWT_SECRET
- ✅ Expires after 7 days
- ✅ Verified on every protected request
- ✅ Invalid/tampered tokens rejected

### 3. **Input Validation**
- ✅ Email format validated
- ✅ Password minimum length enforced
- ✅ Required fields checked
- ✅ Special characters allowed

### 4. **Database Security**
- ✅ Unique email constraint prevents duplicates
- ✅ Passwords selected: false hides from response
- ✅ Proper error messages (don't expose details)

### 5. **Role-Based Access**
- ✅ Three roles: guest, host, admin
- ✅ Middleware enforces role restrictions
- ✅ User role stored in JWT token

---

## Example Usage Flow

### Register & Login Scenario

**1. User Registers:**
```
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123",
  "role": "guest"
}
```

**Server Processing:**
```
1. Validate inputs (name, email, password, match)
2. Check if john@example.com already exists
3. Create User document
   - name: "John Doe"
   - email: "john@example.com"
   - passwordHash: (hashed)
   - role: "guest"
4. Generate JWT token
5. Return token + user info
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { "id": "...", "name": "John Doe", "role": "guest" }
}
```

**2. User Stores Token:**
```javascript
// Client-side (React)
localStorage.setItem('token', response.token);
```

**3. User Makes Protected Request:**
```javascript
// Client sends token
fetch('/api/auth/profile', {
  headers: {
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
  }
})
```

**4. Server Verifies:**
```
1. Extract token from header: "Bearer TOKEN"
2. Verify signature using JWT_SECRET
3. Extract userId and role from token
4. Attach to req.user
5. Execute controller
```

---

## Testing with curl

### Test Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123",
    "role": "guest"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Test Protected Route
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer <YOUR_TOKEN_HERE>"
```

---

## What's Next (Phase 3)

- Property CRUD operations
- Geospatial search for properties
- Booking creation and payment processing
- Review system with aggregation

