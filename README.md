# FindMyStay - Airbnb Clone

A full-stack property booking application built with MERN (MongoDB, Express, React, Node.js).

## ✨ Features

### 🏠 For Guests
- Browse and search properties with filters
- View property details and reviews
- Make bookings with date selection
- Pay with Stripe
- Write and read reviews
- Add properties to wishlist
- Track bookings and history

### 🏡 For Hosts
- List new properties with details and photos
- Manage property listings
- View bookings and guest information
- Respond to booking requests
- Track earnings and statistics
- View average ratings

### 👨‍💼 For Admins
- View platform analytics
- Verify host accounts
- Flag and remove suspicious listings
- Monitor platform activity
- Manage verifications

## 🛠️ Tech Stack

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Stripe Payments
- Cloudinary (Image storage)

**Frontend:**
- React 19
- Vite (Build tool)
- Tailwind CSS (Styling)
- React Router (Navigation)
- Framer Motion (Animations)
- Axios (HTTP client)

## 📊 Database Models

- **User** - Authentication, profiles, wishlist
- **Property** - Listings, details, amenities, ratings
- **Booking** - Reservations, payments, dates
- **Review** - Ratings, comments, verification

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MongoDB Atlas account
- Stripe account
- Cloudinary account

### Local Development

```bash
# Backend setup
cd backend
npm install
echo "Add .env file with credentials"
npm run dev

# Frontend setup (new terminal)
cd frontend
npm install
npm run dev

# Visit http://localhost:5173
```

### Environment Variables

**backend/.env:**
```
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_secret
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
PORT=5000
FRONTEND_URL=http://localhost:5173
```

**frontend/.env.local:**
```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

## 📁 Project Structure

```
backend/
├── models/          (Mongoose schemas)
├── routes/          (API endpoints)
├── controllers/     (Business logic)
├── middleware/      (Auth, validation, error handling)
├── config/          (Database connection)
└── server.js        (Express app)

frontend/
├── src/
│   ├── pages/       (Page components)
│   ├── components/  (Reusable components)
│   ├── services/    (API calls)
│   ├── context/     (Auth context)
│   ├── routes/      (React Router)
│   └── utils/       (Helper functions)
├── public/
└── package.json
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Properties
- `GET /api/properties/all` - Search properties
- `GET /api/properties/:id` - Get property details
- `POST /api/properties/create` - Create property (host)
- `PUT /api/properties/:id` - Update property (host)
- `DELETE /api/properties/:id` - Delete property (host)

### Bookings
- `POST /api/bookings/payment-intent` - Create payment
- `POST /api/bookings/create` - Create booking
- `GET /api/bookings/my-bookings` - Get my bookings

### Reviews
- `POST /api/reviews/create` - Create review
- `GET /api/reviews/property/:id` - Get reviews
- `GET /api/reviews/stats/:id` - Get statistics

## 🚢 Deployment

See **DEPLOYMENT_GUIDE.md** for detailed instructions.

**Quick deployment:**
1. Deploy backend to Render/Railway/Heroku
2. Deploy frontend to Vercel
3. Update environment variables
4. Test production app

## 🧪 Testing

### Test Card (Stripe)
```
Card: 4242 4242 4242 4242
Exp: 12/25
CVC: 123
```

### Test Data
- Email: test@example.com
- Password: Test123!

## 📚 Documentation

- `SETUP_STEPS.md` - Step-by-step setup guide
- `DEPLOYMENT_GUIDE.md` - Deployment instructions
- `QUICK_REFERENCE.md` - Quick reference guide

## 🤝 Contributing

Feel free to fork and submit pull requests.

## 📄 License

MIT License

## 👨‍💻 Author

Built as a learning project to demonstrate full-stack development with MERN stack.

## ⭐ Features Implemented

- ✅ User authentication with JWT
- ✅ Property search and filtering
- ✅ Booking system with Stripe payments
- ✅ Review system with ratings
- ✅ Host dashboard with analytics
- ✅ Admin dashboard with moderation
- ✅ Responsive design (mobile-first)
- ✅ Real-time data updates
- ✅ Image uploads with Cloudinary
- ✅ Error handling and validation

## 🔄 What's Next

- [ ] Real-time notifications with Socket.io
- [ ] Email notifications
- [ ] Advanced payment options (PayPal, etc.)
- [ ] Messaging system
- [ ] More admin features
- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] Recommendation engine

## 📊 Statistics

- **2,000+** lines of backend code
- **2,000+** lines of frontend code
- **32+** API endpoints
- **10+** page components
- **15+** reusable components
- **3** role types (Guest, Host, Admin)
- **6** category reviews
- **100% responsive** design

## 🎓 Learning Goals

This project demonstrates:
- Full-stack MERN development
- JWT authentication
- Stripe payment integration
- Database design and optimization
- React hooks and context API
- Responsive design with Tailwind
- Error handling and validation
- Role-based access control
- API design best practices
- Component composition

## 💡 Key Concepts

1. **Authentication** - JWT tokens, password hashing, role-based access
2. **Payments** - Stripe integration with payment intents
3. **Database** - MongoDB with complex queries and indexing
4. **API Design** - RESTful endpoints with proper error handling
5. **Frontend** - React components with state management
6. **Styling** - Utility-first CSS with Tailwind
7. **DevOps** - Deployment to cloud platforms
8. **Security** - CORS, input validation, rate limiting

## 🎯 Success Criteria

Your app is ready when:
- ✅ Can register and login
- ✅ Can list properties
- ✅ Can search properties
- ✅ Can make bookings
- ✅ Can view bookings
- ✅ Can write reviews
- ✅ Host dashboard works
- ✅ Admin dashboard works
- ✅ Payments processed (test mode)
- ✅ Data persists in database

## 📞 Support

Refer to guides in order:
1. SETUP_STEPS.md (Step-by-step)
2. DEPLOYMENT_GUIDE.md (Detailed guide)
3. QUICK_REFERENCE.md (Quick lookup)

---

**Ready to build? Start with SETUP_STEPS.md!**
