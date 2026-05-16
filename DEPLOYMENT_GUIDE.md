# FindMyStay - Deployment & Setup Guide

## Prerequisites
- Node.js v16+
- MongoDB Atlas account
- Stripe account
- Cloudinary account (for image storage)
- Git & GitHub account

## Step 1: Backend Environment Setup

### Create `.env` file in backend directory:

```bash
cd backend
touch .env
```

### Add these variables to `.env`:

```env
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/findmystay

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### To get these credentials:

**MongoDB Atlas:**
1. Go to mongodb.com/cloud/atlas
2. Create free cluster
3. Create database user
4. Get connection string
5. Replace username/password in MONGODB_URI

**Stripe:**
1. Go to dashboard.stripe.com
2. Get API keys from Developers > API Keys section

**Cloudinary:**
1. Sign up at cloudinary.com
2. Go to Dashboard
3. Copy Cloud Name, API Key, API Secret

## Step 2: Frontend Environment Setup

### Create `.env.local` in frontend directory:

```bash
cd frontend
cat > .env.local << 'EOF'
VITE_API_BASE_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key_here
EOF
```

## Step 3: Run Locally

### Start Backend:

```bash
cd backend
npm install
npm run dev
# Server runs on http://localhost:5000
```

### Start Frontend (in new terminal):

```bash
cd frontend
npm install
npm run dev
# Frontend runs on http://localhost:5173
```

## Step 4: Deploy Backend to Cloud

### Option A: Deploy to Render (Recommended for beginners)

1. Go to render.com
2. Create new Web Service
3. Connect your GitHub repo
4. Configure:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Add environment variables from your .env file
5. Deploy

Backend URL will be: `https://your-app-name.onrender.com`

### Option B: Deploy to Railway

1. Go to railway.app
2. Create new project
3. Connect GitHub
4. Add MongoDB plugin
5. Set environment variables
6. Deploy

### Option C: Deploy to Heroku

```bash
# Install Heroku CLI
brew tap heroku/brew && brew install heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Add environment variables
heroku config:set MONGODB_URI=your_uri
heroku config:set JWT_SECRET=your_secret
# ... add all other variables

# Deploy
git push heroku main
```

## Step 5: Deploy Frontend to Vercel

1. Go to vercel.com
2. Import your GitHub repo
3. Under "Environment Variables" add:
   ```
   VITE_API_BASE_URL=https://your-backend-url/api
   VITE_STRIPE_PUBLISHABLE_KEY=pk_test_xxxx
   ```
4. Deploy

Frontend URL will be: `https://your-project-name.vercel.app`

## Step 6: Update Frontend After Deployment

After deploying backend, update frontend `.env.local`:

```env
VITE_API_BASE_URL=https://your-backend-url.com/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
```

Then redeploy frontend on Vercel.

## Step 7: Configure CORS on Backend

Update `server.js` CORS settings for production:

```javascript
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  })
);
```

Make sure to set FRONTEND_URL environment variable on your backend hosting:

```env
FRONTEND_URL=https://your-frontend-url.vercel.app
```

## Step 8: Test Payments (Stripe Test Mode)

Use these test card numbers:

- Success: `4242 4242 4242 4242`
- Requires authentication: `4000 0027 6000 3184`
- Declined: `4000 0000 0000 0002`

All with:
- Expiry: Any future date (e.g., 12/25)
- CVC: Any 3 digits (e.g., 123)

## Step 9: Set Up Email Notifications (Optional)

### Using SendGrid:

1. Sign up at sendgrid.com
2. Get API key from Settings > API Keys
3. Add to backend .env:
   ```env
   SENDGRID_API_KEY=your_api_key
   SENDGRID_FROM_EMAIL=noreply@findmystay.com
   ```

4. Install in backend:
   ```bash
   npm install @sendgrid/mail
   ```

## Step 10: Set Up Real-time Notifications (Optional)

### Install Socket.io:

**Backend:**
```bash
npm install socket.io cors
```

**Frontend:**
```bash
npm install socket.io-client
```

### Backend setup (server.js):

```javascript
const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL,
    credentials: true
  }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

## Step 11: Monitor Your Applications

### Backend Logs (Render/Railway/Heroku):
- All services show logs in their dashboard
- Or use: `heroku logs --tail` for Heroku

### Frontend Deployment Status:
- Vercel shows deployment logs
- GitHub Actions shows build status

## Troubleshooting

### 502 Bad Gateway
- Check backend server is running
- Verify environment variables are set
- Check CORS configuration

### CORS Errors
- Update FRONTEND_URL on backend
- Verify credentials: true in CORS config
- Check request headers include Authorization token

### Stripe Errors
- Verify keys are correct (sk_test_ for secret, pk_test_ for public)
- Check payment intent status in Stripe dashboard
- Ensure webhook is configured (for production)

### Image Upload Issues
- Verify Cloudinary credentials
- Check file size is under 10MB
- Ensure multer middleware is configured

## Production Checklist

- [ ] Update all hardcoded localhost URLs
- [ ] Set NODE_ENV=production on backend
- [ ] Configure production Stripe keys
- [ ] Set up HTTPS/SSL certificates
- [ ] Configure database backups
- [ ] Set up error logging (Sentry recommended)
- [ ] Test payment flow end-to-end
- [ ] Verify email notifications work
- [ ] Set up monitoring & alerts
- [ ] Configure rate limiting
- [ ] Review security headers
- [ ] Test all user flows (register, book, review, etc.)

## Quick Start Commands

```bash
# Local development
npm run dev              # in both backend & frontend

# Deploy backend changes
git push heroku main     # if using Heroku
# or push to main branch if using Render/Railway

# Deploy frontend changes  
# Simply push to GitHub - Vercel auto-deploys

# Check logs
heroku logs --tail       # for Heroku
# Check dashboard for Render/Railway/Vercel
```

## Next Steps After Deployment

1. **Test everything** - Register users, list properties, make bookings
2. **Set up monitoring** - Use Sentry or LogRocket
3. **Enable analytics** - Add Google Analytics
4. **Configure emails** - Test booking confirmations
5. **Add SSL certificate** - Use Let's Encrypt for custom domains
6. **Set up CDN** - Use Cloudflare for faster delivery
7. **Performance optimization** - Monitor & optimize based on metrics
