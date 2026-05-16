# Database Seeding Guide

This document explains how to populate your database with sample data for testing.

## What Gets Seeded?

✅ **3 Test Users:**
- John Host (Host role)
- Jane Guest (Guest role)  
- Admin User (Admin role)
- Sarah Builder (Host role)

✅ **5 Properties:**
- Luxury Beachfront Villa (Malibu)
- Cozy Mountain Cabin (Aspen)
- Modern NYC Apartment (New York)
- Sunny Miami Beach House (Miami)
- Charming London Studio (London)

✅ **2 Bookings:**
- Villa booking (confirmed)
- Cabin booking (pending)

✅ **2 Reviews:**
- Review for Villa (5 stars)
- Review for Cabin (4 stars)

## How to Seed

### Step 1: Ensure Backend is Not Running
Stop your `npm run dev` if it's running

### Step 2: Ensure MongoDB is Connected
Make sure your `.env` file has correct `MONGODB_URI`

### Step 3: Run Seed Script
```bash
cd backend
node seeds/seedData.js
```

### Step 4: Expected Output
```
✅ Connected to MongoDB
🗑️  Cleared existing data
👥 Created 4 users
🏠 Created 5 properties
📅 Created 2 bookings
⭐ Created 2 reviews

✅ Database seeded successfully!
```

## Test Credentials After Seeding

### Host Account
```
Email: john@example.com
Password: Test123!
Role: Host
```

### Guest Account
```
Email: jane@example.com
Password: Test123!
Role: Guest
```

### Admin Account
```
Email: admin@example.com
Password: Test123!
Role: Admin
```

### Other Host
```
Email: sarah@example.com
Password: Test123!
Role: Host
```

## Testing the Seeded Data

### 1. Test Login
- Start backend: `npm run dev`
- Start frontend: `npm run dev`
- Go to http://localhost:5173
- Click Login
- Use credentials above

### 2. Test Property Search
- Go to Explore/Properties page
- You should see all 5 properties
- Try searching by city

### 3. Test Property Details
- Click on any property
- You should see details, reviews, ratings

### 4. Test Host Dashboard
- Login as john@example.com
- Go to Host Dashboard
- You should see properties and bookings

### 5. Test Admin Dashboard
- Login as admin@example.com
- Go to Admin Dashboard
- View verifications and flagged listings

## Resetting Database

To clear everything and start fresh:

```bash
node seeds/seedData.js
```

This will:
1. Delete all existing data
2. Create fresh sample data
3. Reset everything

## Adding More Sample Data

Edit `backend/seeds/seedData.js` to:
- Add more properties
- Add more bookings
- Add more reviews
- Customize property details
- Change amenities, prices, etc.

Then run seed again.

## Troubleshooting

### Error: "Cannot find module 'User'"
- Make sure you're in the `backend` directory
- Check paths in seedData.js match your project structure

### Error: "ECONNREFUSED MongoDB"
- Check MONGODB_URI in .env is correct
- Verify MongoDB Atlas cluster is running
- Check internet connection

### Error: "Clearfix failed"
- Database might be locked
- Try waiting 30 seconds and try again

## What Each User Can Do

### John Host
- Create/list properties
- View bookings on properties
- Respond to guests

### Jane Guest
- Browse properties
- Make bookings
- Write reviews

### Admin User
- View all users
- View all bookings
- Moderate content

## Notes

- All seeded passwords are "Test123!" (hashed automatically)
- Passwords need to be set through registration in real app
- This seed data is for testing only
- Delete before production deployment
