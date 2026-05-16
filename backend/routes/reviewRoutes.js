const express = require('express');
const router = express.Router();
const {
  createReview,
  getPropertyReviews,
  getMyReviews,
  getMyPropertyReviews,
  getReview,
  updateReview,
  deleteReview,
  markHelpful,
  getPropertyRatingStats,
} = require('../controllers/reviewController');
const { authMiddleware } = require('../middleware/auth');

// Public routes
router.get('/property/:propertyId', getPropertyReviews);
router.get('/stats/:propertyId', getPropertyRatingStats);
router.get('/:id', getReview);

// Protected routes (guest)
router.post('/create', authMiddleware, createReview);
router.get('/user/my-reviews', authMiddleware, getMyReviews);
router.put('/:id', authMiddleware, updateReview);
router.delete('/:id', authMiddleware, deleteReview);
router.post('/:id/helpful', authMiddleware, markHelpful);

// Protected routes (host)
router.get('/host/property-reviews', authMiddleware, getMyPropertyReviews);

module.exports = router;
