const Booking = require('../models/Booking');
const Property = require('../models/Property');
const User = require('../models/User');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// Create payment intent (Stripe)
exports.createPaymentIntent = async (req, res, next) => {
  try {
    const {
      propertyId,
      checkInDate,
      checkOutDate,
      numberOfGuests,
    } = req.body;

    // Validate required fields
    if (!propertyId || !checkInDate || !checkOutDate || !numberOfGuests) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be provided',
      });
    }

    // Get property
    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    // Validate dates
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);

    if (checkIn >= checkOut) {
      return res.status(400).json({
        success: false,
        message: 'Check-out date must be after check-in date',
      });
    }

    if (checkIn < new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Check-in date cannot be in the past',
      });
    }

    // Validate guest count
    if (numberOfGuests > property.maxGuests) {
      return res.status(400).json({
        success: false,
        message: `Maximum guests allowed: ${property.maxGuests}`,
      });
    }

    // Check for booking conflicts
    const existingBooking = await Booking.findOne({
      propertyId,
      status: { $in: ['confirmed', 'pending'] },
      $or: [
        { checkInDate: { $lt: checkOut, $gte: checkIn } },
        { checkOutDate: { $gt: checkIn, $lte: checkOut } },
        { checkInDate: { $lte: checkIn }, checkOutDate: { $gte: checkOut } },
      ],
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: 'Property is not available for selected dates',
      });
    }

    // Calculate pricing
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    const subTotal = property.pricePerNight * nights;
    const serviceFee = subTotal * 0.1; // 10% service fee
    const taxAmount = (subTotal + serviceFee) * 0.08; // 8% tax
    const totalPrice = Math.round((subTotal + serviceFee + taxAmount) * 100); // In cents

    // Create Stripe payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: totalPrice,
      currency: 'usd',
      payment_method_types: ['card'],
      metadata: {
        propertyId: propertyId.toString(),
        guestId: req.user.userId,
        hostId: property.hostId.toString(),
        checkInDate: checkInDate,
        checkOutDate: checkOutDate,
        nights,
      },
    });

    res.status(200).json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
      pricing: {
        pricePerNight: property.pricePerNight,
        nights,
        subTotal,
        serviceFee,
        taxAmount,
        totalPrice: totalPrice / 100,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Create booking after payment
exports.createBooking = async (req, res, next) => {
  try {
    const {
      propertyId,
      checkInDate,
      checkOutDate,
      numberOfGuests,
      paymentIntentId,
      specialRequests,
      guestMessage,
    } = req.body;

    // Validate required fields
    if (!propertyId || !checkInDate || !checkOutDate || !numberOfGuests || !paymentIntentId) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be provided',
      });
    }

    // Verify payment intent with Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status !== 'succeeded') {
      return res.status(400).json({
        success: false,
        message: 'Payment was not successful',
      });
    }

    // Get property
    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    // Check for booking conflicts again
    const existingBooking = await Booking.findOne({
      propertyId,
      status: { $in: ['confirmed', 'pending'] },
      $or: [
        { checkInDate: { $lt: new Date(checkOutDate), $gte: new Date(checkInDate) } },
        { checkOutDate: { $gt: new Date(checkInDate), $lte: new Date(checkOutDate) } },
      ],
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: 'Property is not available for selected dates',
      });
    }

    // Calculate pricing
    const nights = Math.ceil(
      (new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24)
    );
    const subTotal = property.pricePerNight * nights;
    const serviceFee = subTotal * 0.1;
    const taxAmount = (subTotal + serviceFee) * 0.08;
    const totalPrice = subTotal + serviceFee + taxAmount;

    // Create booking
    const booking = await Booking.create({
      propertyId,
      guestId: req.user.userId,
      hostId: property.hostId,
      checkInDate,
      checkOutDate,
      numberOfGuests,
      numberOfNights: nights,
      pricePerNight: property.pricePerNight,
      subTotal,
      serviceFee,
      taxAmount,
      totalPrice: Math.round(totalPrice * 100) / 100,
      paymentIntentId,
      transactionId: paymentIntent.charges.data[0]?.id || null,
      status: 'pending',
      specialRequests: specialRequests || null,
      guestMessage: guestMessage || null,
    });

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking,
    });
  } catch (error) {
    next(error);
  }
};

// Get all bookings (admin only)
exports.getAllBookings = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    let filter = {};
    if (status) {
      filter.status = status;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Booking.countDocuments(filter);

    const bookings = await Booking.find(filter)
      .populate('propertyId', 'title pricePerNight')
      .populate('guestId', 'name email')
      .populate('hostId', 'name email')
      .sort('-createdAt')
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: bookings.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      bookings,
    });
  } catch (error) {
    next(error);
  }
};

// Get my bookings (guest)
exports.getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ guestId: req.user.userId })
      .populate('propertyId', 'title images location')
      .populate('hostId', 'name profilePicture')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    next(error);
  }
};

// Get bookings for my properties (host)
exports.getMyPropertyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ hostId: req.user.userId })
      .populate('propertyId', 'title pricePerNight')
      .populate('guestId', 'name email profilePicture')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    next(error);
  }
};

// Get booking by ID
exports.getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('propertyId')
      .populate('guestId', 'name email profilePicture phoneNumber')
      .populate('hostId', 'name email profilePicture');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    // Check if user is guest, host, or admin
    if (
      booking.guestId._id.toString() !== req.user.userId &&
      booking.hostId._id.toString() !== req.user.userId &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'You do not have access to this booking',
      });
    }

    res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    next(error);
  }
};

// Update booking status
exports.updateBookingStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['confirmed', 'cancelled', 'completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status',
      });
    }

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    // Check authorization
    if (booking.hostId.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only the host can update booking status',
      });
    }

    booking.status = status;
    if (status === 'completed') {
      booking.completedAt = new Date();
    }
    if (status === 'cancelled') {
      booking.cancelledBy = 'host';
      booking.cancelledAt = new Date();
    }

    await booking.save();

    res.status(200).json({
      success: true,
      message: `Booking status updated to ${status}`,
      booking,
    });
  } catch (error) {
    next(error);
  }
};

// Cancel booking (guest)
exports.cancelBooking = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    // Check if user is the guest
    if (booking.guestId.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Only the guest can cancel this booking',
      });
    }

    // Check if booking can be cancelled
    if (!['pending', 'confirmed'].includes(booking.status)) {
      return res.status(400).json({
        success: false,
        message: 'This booking cannot be cancelled',
      });
    }

    booking.status = 'cancelled';
    booking.cancelledBy = 'guest';
    booking.cancelledAt = new Date();
    booking.cancellationReason = reason || null;

    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully',
      booking,
    });
  } catch (error) {
    next(error);
  }
};

// Host respond to booking
exports.respondToBooking = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, hostResponse } = req.body;

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    // Check if user is the host
    if (booking.hostId.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Only the host can respond to this booking',
      });
    }

    if (status) {
      booking.status = status;
    }
    if (hostResponse) {
      booking.hostResponse = hostResponse;
    }

    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Booking updated successfully',
      booking,
    });
  } catch (error) {
    next(error);
  }
};
