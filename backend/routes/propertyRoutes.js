const express = require('express');
const router = express.Router();
const {
  createProperty,
  getAllProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
  getHostProperties,
  addToWishlist,
  removeFromWishlist,
  getWishlist,
  searchNearby,
} = require('../controllers/propertyController');
const { authMiddleware, isHostOrAdmin } = require('../middleware/auth');

// Public routes
router.get('/all', getAllProperties);
router.get('/nearby', searchNearby);
router.get('/:id', getPropertyById);

// Protected routes (guest)
router.post('/wishlist/:propertyId', authMiddleware, addToWishlist);
router.delete('/wishlist/:propertyId', authMiddleware, removeFromWishlist);
router.get('/user/wishlist', authMiddleware, getWishlist);

// Protected routes (host)
router.post('/create', authMiddleware, isHostOrAdmin, createProperty);
router.get('/host/my-properties', authMiddleware, isHostOrAdmin, getHostProperties);
router.put('/:id', authMiddleware, isHostOrAdmin, updateProperty);
router.delete('/:id', authMiddleware, isHostOrAdmin, deleteProperty);

module.exports = router;
