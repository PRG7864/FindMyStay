# FindMyStay - Quick Reference Guide

## 🚀 Quick Start (Local)

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev

# Visit http://localhost:5173
```

## 📋 Essential Credentials You Need

| Service | What You Need | Where to Get | Free Tier |
|---------|--------------|--------------|-----------|
| MongoDB | Connection String | mongodb.com/cloud/atlas | Yes, 512MB |
| Stripe | API Keys (2 keys) | dashboard.stripe.com | Yes, test mode |
| Cloudinary | API Keys (3 items) | cloudinary.com | Yes, 25 credits |

## 📁 Project Structure

```
FindMyStay/
├── backend/           # Node.js/Express API
│   ├── models/        # Database models
│   ├── routes/        # API endpoints
│   ├── controllers/   # Business logic
│   ├── middleware/    # Auth, errors
│   ├── config/        # Database config
│   ├── .env           # Environment variables
│   └── server.js      # Main file
│
├── frontend/          # React/Vite app
│   ├── src/
│   │   ├── pages/     # All page components
│   │   ├── components/# Reusable components
│   │   ├── services/  # API calls
│   │   ├── context/   # Auth context
│   │   ├── routes/    # React Router
│   │   └── App.jsx    # Main app
│   ├── .env.local     # Environment variables
│   └── package.json
│
├── DEPLOYMENT_GUIDE.md    # Detailed deployment
├── SETUP_STEPS.md         # Step-by-step guide
└── README.md              # Project info
```

## 🔑 API Endpoints Summary

### Auth Routes
```
POST   /api/auth/register         - Create account
POST   /api/auth/login            - Login
GET    /api/auth/profile          - Get user profile
PUT    /api/auth/profile          - Update profile
POST   /api/auth/logout           - Logout
```

### Property Routes
```
GET    /api/properties/all        - Search all properties
GET    /api/properties/:id        - Get property details
POST   /api/properties/create     - List new property (host only)
PUT    /api/properties/:id        - Update property (host only)
DELETE /api/properties/:id        - Delete property (host only)
GET    /api/properties/host/my-properties - My properties (host)
POST   /api/properties/wishlist/:id       - Add to wishlist
DELETE /api/properties/wishlist/:id       - Remove from wishlist
```

### Booking Routes
```
POST   /api/bookings/payment-intent - Create payment intent
POST   /api/bookings/create        - Create booking
GET    /api/bookings/my-bookings   - My bookings (guest)
GET    /api/bookings/host/my-bookings - Host's bookings
PUT    /api/bookings/:id/status    - Update status (host)
POST   /api/bookings/:id/cancel    - Cancel booking (guest)
```

### Review Routes
```
POST   /api/reviews/create        - Create review
GET    /api/reviews/property/:id  - Get property reviews
GET    /api/reviews/stats/:id     - Get review statistics
```

## 🧪 Test Data

### Register a Test Account
```
Email: test@example.com
Password: Test123!
Name: Test User
```

### Test Stripe Card (Payments)
```
Card Number: 4242 4242 4242 4242
Expiry: Any future date (12/25)
CVC: Any 3 digits (123)
```

## 📊 Database Collections

MongoDB will create these collections automatically:

```
users              - User accounts, profiles
properties         - Property listings
bookings           - Reservations
reviews            - Property reviews
```

## 🌐 Deployment Checklist

- [ ] Create .env file in backend with all credentials
- [ ] Create .env.local in frontend
- [ ] Test locally (register, list property, search)
- [ ] Deploy backend to Render/Railway/Heroku
- [ ] Get backend URL
- [ ] Update frontend .env.local with backend URL
- [ ] Deploy frontend to Vercel
- [ ] Test production app
- [ ] Set up email notifications (optional)
- [ ] Monitor logs and performance

## 🔧 Troubleshooting

| Error | Cause | Fix |
|-------|-------|-----|
| "Cannot GET /api/..." | Backend not running | `npm run dev` in backend folder |
| "Connect ECONNREFUSED" | DB connection failed | Check MONGODB_URI in .env |
| CORS error | Frontend URL not whitelisted | Update FRONTEND_URL in backend .env |
| "Unauthorized" on API call | No token or expired token | Login first, check token in localStorage |
| Images not uploading | Cloudinary not configured | Check CLOUDINARY_* variables in backend .env |

## 📱 Role-Based Features

### Guest Account
- ✅ Browse properties
- ✅ Make bookings
- ✅ Write reviews
- ✅ Add to wishlist

### Host Account  
- ✅ All guest features
- ✅ List properties
- ✅ View bookings on properties
- ✅ Respond to bookings
- ✅ View host dashboard

### Admin Account
- ✅ All host features
- ✅ View admin dashboard
- ✅ Approve host verifications
- ✅ Flag/remove listings
- ✅ Platform analytics

## 💰 Cost Estimate (Monthly)

| Service | Free Tier | Paid Tier | Why |
|---------|-----------|-----------|-----|
| MongoDB | 512 MB storage | $25/month | 512 MB fills quickly with images |
| Render | $7.50 | $7.50+ | Free tier sleeps after 15 min |
| Vercel | Free | Free | Always free tier available |
| Stripe | Free | 2.9% + $0.30 per transaction | Only pay on sales |
| Cloudinary | 25 credits | $99+/month | 25 credits = ~250 uploads |
| **Total** | ~$8/month | ~$130+/month | Based on usage |

## 🎯 What Each Part Does

**Backend (server.js, controllers, models)**
- Receives requests from frontend
- Talks to database
- Processes payments with Stripe
- Validates data
- Returns responses to frontend

**Frontend (React components)**
- Shows pages to users
- Collects user input
- Sends data to backend
- Displays results
- Handles user interactions

**Database (MongoDB)**
- Stores all user data
- Stores all property data
- Stores all bookings
- Stores all reviews
- Data persists forever

**Payment (Stripe)**
- Collects credit card info securely
- Processes payments
- Stores transaction history
- Handles refunds

## 📞 Support

If stuck, check in order:
1. Error message in browser console (F12)
2. Error message in terminal
3. SETUP_STEPS.md file
4. DEPLOYMENT_GUIDE.md file
5. Check MongoDB/Stripe/Cloudinary dashboards

## 🎓 Learning Resources

- React: react.dev
- Tailwind CSS: tailwindcss.com/docs
- MongoDB: mongodb.com/docs
- Stripe: stripe.com/docs
- Express: expressjs.com

## 🚀 Next Steps After Launch

1. ✅ Get app working locally
2. ✅ Deploy to production
3. Add SSL certificate
4. Set up email notifications
5. Add real-time chat with Socket.io
6. Implement admin fraud detection
7. Add payment refund system
8. Set up analytics/monitoring
