const Review = require('../models/Review');
const Booking = require('../models/Booking');
const Property = require('../models/Property');

// Create review (guest only - after completed booking)
exports.createReview = async (req, res, next) => {
  try {
    const {
      bookingId,
      propertyId,
      rating,
      title,
      comment,
      categories,
    } = req.body;

    // Validate required fields
    if (!bookingId || !propertyId || !rating || !title || !comment || !categories) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be provided',
      });
    }

    // Get booking
    const booking = await Booking.findById(bookingId);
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
        message: 'Only the guest can review this booking',
      });
    }

    // Check if booking is completed
    if (booking.status !== 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Only completed bookings can be reviewed',
      });
    }

    // Check if review already exists
    const existingReview = await Review.findOne({ bookingId });
    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this booking',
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

    // Create review
    const review = await Review.create({
      propertyId,
      guestId: req.user.userId,
      hostId: booking.hostId,
      bookingId,
      rating,
      title,
      comment,
      categories,
      isVerified: true,
    });

    // Update property rating
    const allReviews = await Review.find({ propertyId });
    const averageRating =
      allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

    await Property.findByIdAndUpdate(propertyId, {
      averageRating: Math.round(averageRating * 10) / 10,
      totalReviews: allReviews.length,
    });

    res.status(201).json({
      success: true,
      message: 'Review created successfully',
      review,
    });
  } catch (error) {
    next(error);
  }
};

// Get reviews for a property
exports.getPropertyReviews = async (req, res, next) => {
  try {
    const { propertyId } = req.params;
    const { page = 1, limit = 10, sort = '-createdAt' } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Review.countDocuments({ propertyId });

    const reviews = await Review.find({ propertyId })
      .populate('guestId', 'name profilePicture')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: reviews.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      reviews,
    });
  } catch (error) {
    next(error);
  }
};

// Get my reviews (guest)
exports.getMyReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ guestId: req.user.userId })
      .populate('propertyId', 'title images')
      .populate('hostId', 'name profilePicture')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    next(error);
  }
};

// Get reviews for my properties (host)
exports.getMyPropertyReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ hostId: req.user.userId })
      .populate('propertyId', 'title')
      .populate('guestId', 'name profilePicture')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    next(error);
  }
};

// Get single review
exports.getReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id)
      .populate('guestId', 'name profilePicture')
      .populate('hostId', 'name profilePicture')
      .populate('propertyId', 'title');

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found',
      });
    }

    res.status(200).json({
      success: true,
      review,
    });
  } catch (error) {
    next(error);
  }
};

// Update review
exports.updateReview = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rating, title, comment, categories } = req.body;

    const review = await Review.findById(id);
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found',
      });
    }

    // Check if user is the guest
    if (review.guestId.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Only the guest can update this review',
      });
    }

    // Update fields
    if (rating) review.rating = rating;
    if (title) review.title = title;
    if (comment) review.comment = comment;
    if (categories) review.categories = categories;

    await review.save();

    // Recalculate property rating
    const allReviews = await Review.find({ propertyId: review.propertyId });
    const averageRating =
      allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

    await Property.findByIdAndUpdate(review.propertyId, {
      averageRating: Math.round(averageRating * 10) / 10,
    });

    res.status(200).json({
      success: true,
      message: 'Review updated successfully',
      review,
    });
  } catch (error) {
    next(error);
  }
};

// Delete review
exports.deleteReview = async (req, res, next) => {
  try {
    const { id } = req.params;

    const review = await Review.findById(id);
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found',
      });
    }

    // Check if user is the guest or admin
    if (review.guestId.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only the guest or admin can delete this review',
      });
    }

    const propertyId = review.propertyId;
    await Review.findByIdAndDelete(id);

    // Recalculate property rating
    const allReviews = await Review.find({ propertyId });
    if (allReviews.length > 0) {
      const averageRating =
        allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
      await Property.findByIdAndUpdate(propertyId, {
        averageRating: Math.round(averageRating * 10) / 10,
        totalReviews: allReviews.length,
      });
    } else {
      await Property.findByIdAndUpdate(propertyId, {
        averageRating: 0,
        totalReviews: 0,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Mark review as helpful
exports.markHelpful = async (req, res, next) => {
  try {
    const { id } = req.params;

    const review = await Review.findByIdAndUpdate(
      id,
      { $inc: { helpful: 1 } },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Review marked as helpful',
      review,
    });
  } catch (error) {
    next(error);
  }
};

// Get average ratings by category
exports.getPropertyRatingStats = async (req, res, next) => {
  try {
    const { propertyId } = req.params;

    const reviews = await Review.find({ propertyId });

    if (reviews.length === 0) {
      return res.status(200).json({
        success: true,
        stats: {
          totalReviews: 0,
          averageRating: 0,
          categories: {},
        },
      });
    }

    const categories = {
      cleanliness: 0,
      communication: 0,
      checkIn: 0,
      accuracy: 0,
      location: 0,
      value: 0,
    };

    let totalRating = 0;

    reviews.forEach((review) => {
      totalRating += review.rating;
      Object.keys(categories).forEach((category) => {
        categories[category] += review.categories[category];
      });
    });

    // Calculate averages
    Object.keys(categories).forEach((category) => {
      categories[category] = Math.round((categories[category] / reviews.length) * 10) / 10;
    });

    res.status(200).json({
      success: true,
      stats: {
        totalReviews: reviews.length,
        averageRating: Math.round((totalRating / reviews.length) * 10) / 10,
        categories,
      },
    });
  } catch (error) {
    next(error);
  }
};
