const express = require('express');
const router = express.Router();
const {
  createPaymentIntent,
  createBooking,
  getAllBookings,
  getMyBookings,
  getMyPropertyBookings,
  getBookingById,
  updateBookingStatus,
  cancelBooking,
  respondToBooking,
} = require('../controllers/bookingController');
const { authMiddleware, isAdmin, isHostOrAdmin } = require('../middleware/auth');

// Public routes
// None for bookings - all require authentication

// Protected routes (guest)
router.post('/payment-intent', authMiddleware, createPaymentIntent);
router.post('/create', authMiddleware, createBooking);
router.get('/my-bookings', authMiddleware, getMyBookings);
router.get('/:id', authMiddleware, getBookingById);
router.post('/:id/cancel', authMiddleware, cancelBooking);

// Protected routes (host)
router.get('/host/my-bookings', authMiddleware, isHostOrAdmin, getMyPropertyBookings);
router.put('/:id/status', authMiddleware, isHostOrAdmin, updateBookingStatus);
router.put('/:id/respond', authMiddleware, isHostOrAdmin, respondToBooking);

// Protected routes (admin)
router.get('/admin/all', authMiddleware, isAdmin, getAllBookings);

module.exports = router;
