const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');
require('dotenv').config();
const User = require('../models/User');
const Property = require('../models/Property');
const Booking = require('../models/Booking');
const Review = require('../models/Review');

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await User.deleteMany({});
    await Property.deleteMany({});
    await Booking.deleteMany({});
    await Review.deleteMany({});
    console.log('🗑️  Cleared existing data');

    const hashedPassword = await bcryptjs.hash('Test123!', 10);

    const users = await User.insertMany([
      {
        name: 'John Host',
        email: 'john@example.com',
        passwordHash: hashedPassword,
        role: 'host',
        phoneNumber: '+1-555-0100',
        bio: 'Professional host with 5+ years experience',
        address: '123 Main St',
        city: 'Los Angeles',
        country: 'United States',
      },
      {
        name: 'Jane Guest',
        email: 'jane@example.com',
        passwordHash: hashedPassword,
        role: 'guest',
        phoneNumber: '+1-555-0101',
        address: '456 Oak Ave',
        city: 'New York',
        country: 'United States',
      },
      {
        name: 'Admin User',
        email: 'admin@example.com',
        passwordHash: hashedPassword,
        role: 'admin',
        phoneNumber: '+1-555-0102',
        address: '789 Admin Way',
        city: 'San Francisco',
        country: 'United States',
      },
      {
        name: 'Sarah Builder',
        email: 'sarah@example.com',
        passwordHash: hashedPassword,
        role: 'host',
        phoneNumber: '+1-555-0103',
        bio: 'Luxury property specialist',
        address: '321 Beach Rd',
        city: 'Miami',
        country: 'United States',
      },
    ]);
    console.log(`👥 Created ${users.length} users`);

    const properties = await Property.insertMany([
      {
        title: 'Luxury Beachfront Villa',
        description: 'Beautiful oceanview villa with 4 bedrooms, private pool, and direct beach access. Perfect for family vacations.',
        location: { type: 'Point', coordinates: [-118.4912, 34.0195] },
        city: 'Malibu',
        country: 'United States',
        address: '123 Beach Boulevard',
        propertyType: 'Villa',
        bedrooms: 4,
        bathrooms: 3,
        maxGuests: 8,
        pricePerNight: 450,
        amenities: ['WiFi', 'Kitchen', 'Pool', 'Hot Tub', 'Parking'],
        cancellationPolicy: 'Moderate',
        hostId: users[0]._id,
      },
      {
        title: 'Cozy Mountain Cabin',
        description: 'Rustic cabin nestled in the mountains. Great for nature lovers and families. Has fireplace and hot tub.',
        location: { type: 'Point', coordinates: [-106.8175, 39.1911] },
        city: 'Aspen',
        country: 'United States',
        address: '456 Mountain View Road',
        propertyType: 'Cottage',
        bedrooms: 3,
        bathrooms: 2,
        maxGuests: 6,
        pricePerNight: 320,
        amenities: ['WiFi', 'Kitchen', 'Fireplace', 'Hot Tub', 'Heating'],
        cancellationPolicy: 'Flexible',
        hostId: users[0]._id,
      },
      {
        title: 'Modern NYC Apartment',
        description: 'Stylish 2-bedroom apartment in Manhattan. Perfect location near Central Park. Fully equipped.',
        location: { type: 'Point', coordinates: [-73.9857, 40.7484] },
        city: 'New York',
        country: 'United States',
        address: '789 Broadway',
        propertyType: 'Apartment',
        bedrooms: 2,
        bathrooms: 1.5,
        maxGuests: 4,
        pricePerNight: 280,
        amenities: ['WiFi', 'Kitchen', 'TV', 'Gym', 'Washer'],
        cancellationPolicy: 'Strict',
        hostId: users[3]._id,
      },
      {
        title: 'Sunny Miami Beach House',
        description: 'Spacious 3-bedroom beach house with ocean views. Private beach access. Great for groups.',
        location: { type: 'Point', coordinates: [-80.1918, 25.7617] },
        city: 'Miami',
        country: 'United States',
        address: '321 Ocean Drive',
        propertyType: 'House',
        bedrooms: 3,
        bathrooms: 2,
        maxGuests: 6,
        pricePerNight: 350,
        amenities: ['WiFi', 'Kitchen', 'Pool', 'Parking', 'Air Conditioning'],
        cancellationPolicy: 'Moderate',
        hostId: users[3]._id,
      },
      {
        title: 'Charming London Studio',
        description: 'Cozy studio apartment in central London. Perfect for couples or solo travelers.',
        location: { type: 'Point', coordinates: [-0.1278, 51.5074] },
        city: 'London',
        country: 'United Kingdom',
        address: '123 Oxford Street',
        propertyType: 'Studio',
        bedrooms: 0,
        bathrooms: 1,
        maxGuests: 2,
        pricePerNight: 150,
        amenities: ['WiFi', 'Kitchen', 'TV'],
        cancellationPolicy: 'Flexible',
        hostId: users[0]._id,
      },
    ]);
    console.log(`🏠 Created ${properties.length} properties`);

    const today = new Date();
    const checkIn = new Date(today);
    checkIn.setDate(checkIn.getDate() + 10);
    const checkOut = new Date(checkIn);
    checkOut.setDate(checkOut.getDate() + 5);

    const bookings = await Booking.insertMany([
      {
        propertyId: properties[0]._id,
        guestId: users[1]._id,
        hostId: users[0]._id,
        checkInDate: checkIn,
        checkOutDate: checkOut,
        numberOfGuests: 4,
        numberOfNights: 5,
        pricePerNight: 450,
        subTotal: 2250,
        serviceFee: 225,
        taxAmount: 198,
        totalPrice: 2673,
        paymentMethod: 'Stripe',
        status: 'confirmed',
      },
      {
        propertyId: properties[1]._id,
        guestId: users[1]._id,
        hostId: users[0]._id,
        checkInDate: new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000),
        checkOutDate: new Date(today.getTime() + 35 * 24 * 60 * 60 * 1000),
        numberOfGuests: 2,
        numberOfNights: 5,
        pricePerNight: 320,
        subTotal: 1600,
        serviceFee: 160,
        taxAmount: 140,
        totalPrice: 1900,
        paymentMethod: 'Stripe',
        status: 'pending',
      },
    ]);
    console.log(`📅 Created ${bookings.length} bookings`);

    const reviews = await Review.insertMany([
      {
        propertyId: properties[0]._id,
        guestId: users[1]._id,
        hostId: users[0]._id,
        bookingId: bookings[0]._id,
        rating: 5,
        title: 'Absolutely Amazing!',
        comment: 'This villa exceeded all our expectations. The location, the amenities, the service - everything was perfect!',
        categories: { cleanliness: 5, communication: 5, checkIn: 5, accuracy: 5, location: 5, value: 4 },
        isVerified: true,
        helpful: 12,
      },
      {
        propertyId: properties[1]._id,
        guestId: users[1]._id,
        hostId: users[0]._id,
        bookingId: bookings[1]._id,
        rating: 4,
        title: 'Great Cabin, Beautiful Nature',
        comment: 'Wonderful mountain cabin with great views. Very cozy and well-maintained.',
        categories: { cleanliness: 5, communication: 4, checkIn: 4, accuracy: 4, location: 5, value: 5 },
        isVerified: true,
        helpful: 8,
      },
    ]);
    console.log(`⭐ Created ${reviews.length} reviews`);

    await Property.findByIdAndUpdate(properties[0]._id, { allReviews: [reviews[0]._id], averageRating: 5 });
    await Property.findByIdAndUpdate(properties[1]._id, { allReviews: [reviews[1]._id], averageRating: 4 });

    console.log('\n✅ Database seeded successfully!\n');
    console.log('📝 Test Credentials:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n🏠 Host: john@example.com / Test123!');
    console.log('👤 Guest: jane@example.com / Test123!');
    console.log('👨‍💼 Admin: admin@example.com / Test123!');
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
