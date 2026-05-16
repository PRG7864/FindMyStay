# 🎯 Quick Guide - Sample Database Setup

## 3 Simple Steps to Get Sample Data

### Step 1: Stop Your Backend
If `npm run dev` is running in backend terminal, press **Ctrl+C** to stop it

### Step 2: Run Seed Script
```bash
cd backend
node seeds/seedData.js
```

### Step 3: Restart Backend
```bash
npm run dev
```

Done! ✅ Your database now has sample data.

---

## 📝 Test Accounts

Copy-paste these to login:

### **Host Account**
```
Email: john@example.com
Password: Test123!
```

### **Guest Account**
```
Email: jane@example.com
Password: Test123!
```

### **Admin Account**
```
Email: admin@example.com
Password: Test123!
```

---

## 🏠 What's in Sample Database

**5 Properties:**
- Malibu Beach Villa - $450/night
- Aspen Cabin - $320/night
- NYC Apartment - $280/night
- Miami Beach House - $350/night
- London Studio - $150/night

**2 Bookings:**
- Villa booking (confirmed)
- Cabin booking (pending)

**Reviews & Ratings:**
- Villa: 5 stars ⭐⭐⭐⭐⭐
- Cabin: 4 stars ⭐⭐⭐⭐

---

## 🧪 What to Test

**As Guest (jane@example.com):**
- [ ] Login
- [ ] View properties
- [ ] Search by city
- [ ] View property details
- [ ] View reviews and ratings

**As Host (john@example.com):**
- [ ] Login
- [ ] Go to Host Dashboard
- [ ] See my properties
- [ ] See my bookings
- [ ] View earnings

**As Admin (admin@example.com):**
- [ ] Login
- [ ] Go to Admin Dashboard
- [ ] See platform stats
- [ ] View verifications
- [ ] View flagged listings

---

## ⚠️ Important Notes

- **Passwords are hashed** - Automatically handled by your code
- **No real payments** - Use test card 4242 4242 4242 4242
- **Delete before launching** - Don't deploy with sample data
- **Can re-seed anytime** - Just run the script again

---

## 🔄 Reset Everything

Want fresh sample data? Just run:
```bash
node seeds/seedData.js
```

It will delete everything and create new sample data.

---

## 📍 Sample Property Locations

These are real cities - perfect for testing geospatial searches:

- **Malibu, CA** - Beach property
- **Aspen, CO** - Mountain property  
- **New York, NY** - City property
- **Miami, FL** - Beach city
- **London, UK** - International

---

## 🚀 Next Steps

1. Seed the database (follow 3 steps above)
2. Start backend & frontend
3. Open http://localhost:5173
4. Login with test account
5. Test all features
6. Make sure everything works

Then you're ready to deploy! 🎉

---

## ❓ If Something Goes Wrong

**Problem:** "Cannot find module"
**Fix:** Make sure you're in `backend` folder

**Problem:** "MongoDB connection failed"  
**Fix:** Check `.env` has correct `MONGODB_URI`

**Problem:** Script says "Already exists"
**Fix:** That's fine - it means seed already ran

Need more help? See `README_SEED.md` in backend folder.
