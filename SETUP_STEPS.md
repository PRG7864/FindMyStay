# What You Need to Do - Step by Step

## What I've Already Built ✅

**Backend (Node.js + Express + MongoDB):**
- ✅ 32+ API endpoints for properties, bookings, reviews, auth
- ✅ JWT authentication with role-based access
- ✅ Stripe payment integration (backend logic ready)
- ✅ Database models with validation
- ✅ Error handling middleware
- ✅ CORS configuration

**Frontend (React + Tailwind + Vite):**
- ✅ Complete responsive UI
- ✅ Property search & listing
- ✅ Booking management
- ✅ User authentication
- ✅ Host dashboard
- ✅ Admin dashboard
- ✅ Reviews system
- ✅ Profile management
- ✅ Property listing form
- ✅ All components connected to backend APIs

## What You Need to Do - Step by Step

### Phase 1: Local Testing (Do This First!)

**Step 1a: Start Backend**
```bash
cd backend
npm install  # Run this only once
npm run dev
```
Check if you see: "🚀 Server is running on port 5000"

**Step 1b: Start Frontend (new terminal)**
```bash
cd frontend
npm install  # Run this only once  
npm run dev
```
Check if you see: "Local: http://localhost:5173"

**Step 1c: Test Locally**
- Open http://localhost:5173 in browser
- Try to register a new account
- Try to login
- Browse properties
- If backend not connected, you'll see error messages

### Phase 2: Get API Keys (Takes 10 minutes each)

**Step 2a: Get MongoDB Atlas Connection String**

1. Go to mongodb.com/cloud/atlas
2. Sign up (free) → Create Organization → Create Project
3. Create Free Cluster
4. Click "Connect" → "Drivers"
5. Copy connection string
6. Replace `<username>` and `<password>` with new database user credentials
7. Replace `<path>` with `/findmystay`

Result: `mongodb+srv://user:password@cluster.mongodb.net/findmystay`

**Step 2b: Get Stripe API Keys**

1. Go to dashboard.stripe.com
2. Sign up (free test account)
3. Go to Developers → API Keys
4. You'll see two keys:
   - `pk_test_xxx...` (Public Key - for frontend)
   - `sk_test_xxx...` (Secret Key - for backend)
5. Copy both

**Step 2c: Get Cloudinary (for image uploads)**

1. Go to cloudinary.com
2. Sign up (free 25 credits)
3. Go to Dashboard
4. Copy:
   - Cloud Name
   - API Key
   - API Secret (click on "Show" next to eye icon)

### Phase 3: Update Backend Configuration

**Step 3a: Create .env file in backend folder**

```bash
cd backend
touch .env
```

**Step 3b: Open backend/.env and add:**

```
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster.mongodb.net/findmystay
JWT_SECRET=ThisIsARandomSecretKeyChangeInProduction12345
STRIPE_SECRET_KEY=sk_test_xxx_paste_your_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_xxx_paste_your_key_here
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Phase 4: Update Frontend Configuration

**Step 4a: Update frontend/.env.local**

```bash
cd frontend
```

**Step 4b: Open frontend/.env.local and update:**

```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_xxx_paste_your_key_here
```

### Phase 5: Test Everything Works

**Step 5a: Restart both services**

Backend: Press Ctrl+C, then run `npm run dev`
Frontend: Press Ctrl+C, then run `npm run dev`

**Step 5b: Test registration**

- Open http://localhost:5173
- Click "Sign Up"
- Fill form and register
- Check MongoDB - you should see user in database

**Step 5c: Test property listing (Host Feature)**

1. Login as the user you just created
2. Go to profile and select "Host Account" (if option exists, or manually change role in MongoDB)
3. Go to Host Dashboard
4. Click "List New Property"
5. Fill form and submit
6. Check MongoDB - property should appear

**Step 5d: Test property search**

1. Go to "Explore" / Properties page
2. Search should show your new property
3. Click on it to view details

### Phase 6: Deploy Backend (Choose 1 Option)

**Option A: Deploy to Render (Recommended - Free Tier)**

1. Go to render.com
2. Click "New Web Service"
3. Connect GitHub (fork/push your repo first)
4. Select repository
5. Fill form:
   - Name: findmystay-backend
   - Build Command: `npm install`
   - Start Command: `npm start`
6. Under "Environment" add all variables from your .env
7. Click Deploy
8. Wait 5-10 minutes for deployment
9. You'll get URL like: `https://findmystay-backend.onrender.com`

**Option B: Deploy to Railway (Free $5 credit)**

1. Go to railway.app
2. Click "Create New Project"
3. Select "Deploy from GitHub"
4. Connect & authorize
5. Select your repo
6. Railway auto-detects Node.js
7. Add variables from your .env
8. Deploy automatically
9. Get URL from project dashboard

**Option C: Deploy to Heroku (Paid, but simple)**

```bash
npm install -g heroku
heroku login
cd backend
heroku create your-app-name
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret
# Add all other variables
git push heroku main
```

### Phase 7: Update Frontend & Deploy

**Step 7a: Update frontend .env.local**

After backend is deployed, update:

```
VITE_API_BASE_URL=https://your-backend-url.com/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
```

**Step 7b: Deploy to Vercel**

1. Go to vercel.com
2. Click "New Project"
3. Import GitHub repository
4. Under "Environment Variables" add:
   ```
   VITE_API_BASE_URL=https://your-backend-url/api
   VITE_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
   ```
5. Click Deploy
6. Wait 2-3 minutes
7. Get URL like: `https://findmystay.vercel.app`

### Phase 8: Test Production Deployment

1. Open your Vercel URL
2. Try to register → should work
3. Try to list property → should work
4. Check backend logs to see API calls

## Common Issues & Fixes

**Problem: "Cannot connect to backend"**
- Solution: Check VITE_API_BASE_URL in .env.local is correct
- Or: Check backend is running (npm run dev in backend folder)

**Problem: "Registration fails"**
- Solution: Check MongoDB connection string in backend .env
- Or: Check MongoDB is running and credentials are correct

**Problem: "Images don't upload"**
- Solution: Check Cloudinary keys in backend .env
- Or: Check file size < 10MB

**Problem: "Payment doesn't work"**
- Solution: Check Stripe keys are correct (use test keys!)
- Or: Use test card number: 4242 4242 4242 4242

**Problem: "Database shows no data"**
- Solution: Create new database user in MongoDB Atlas
- Or: Check connection string includes correct database name

## What Happens After You Deploy

1. **Your app is LIVE** on the internet
2. Anyone can visit your URL and use it
3. Data is stored permanently in MongoDB
4. Stripe processes real transactions (in test mode)
5. You can track everything in service dashboards

## Optional: Add More Features

Once basic deployment works, you can add:

1. **Email notifications** (SendGrid - $0.50/1000 emails)
2. **Real-time chat** (Socket.io already in backend)
3. **Advanced payments** (Support PayPal)
4. **More admin features** (Manual verification, reporting)
5. **Mobile app** (React Native)

## Need Help?

If you get stuck:

1. Check DEPLOYMENT_GUIDE.md (detailed instructions)
2. Check error messages in terminal/browser console
3. Verify all credentials are correct and copied exactly
4. Make sure ports 5000 (backend) and 5173 (frontend) are not in use
5. Clear browser cache and try again

## Success Checklist

- [ ] Backend running locally on port 5000
- [ ] Frontend running locally on port 5173
- [ ] Can register and login
- [ ] Can list properties
- [ ] Can search properties
- [ ] Can view bookings
- [ ] Backend deployed to Render/Railway/Heroku
- [ ] Frontend deployed to Vercel
- [ ] Production URLs updated in environment variables
- [ ] Can access deployed app online
- [ ] All features work on production

Once all boxes are checked ✅, your app is ready to use!
