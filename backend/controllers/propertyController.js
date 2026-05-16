const Property = require('../models/Property');
const User = require('../models/User');
const { AppError } = require('../middleware/errorHandler');

// Create property (host only)
exports.createProperty = async (req, res, next) => {
  try {
    const {
      title,
      description,
      address,
      city,
      country,
      location,
      pricePerNight,
      propertyType,
      bedrooms,
      bathrooms,
      maxGuests,
      amenities,
      instantBooking,
      cancellationPolicy,
    } = req.body;

    // Validate required fields
    if (
      !title ||
      !description ||
      !address ||
      !city ||
      !country ||
      !location ||
      !pricePerNight ||
      !propertyType ||
      bedrooms === undefined ||
      bathrooms === undefined ||
      !maxGuests
    ) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be provided',
      });
    }

    // Validate location coordinates
    if (
      !location.coordinates ||
      location.coordinates.length !== 2 ||
      location.coordinates[0] < -180 ||
      location.coordinates[0] > 180 ||
      location.coordinates[1] < -90 ||
      location.coordinates[1] > 90
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid coordinates [longitude, latitude]',
      });
    }

    // Create property
    const property = await Property.create({
      hostId: req.user.userId,
      title,
      description,
      address,
      city,
      country,
      location,
      pricePerNight,
      propertyType,
      bedrooms,
      bathrooms,
      maxGuests,
      amenities: amenities || [],
      instantBooking: instantBooking || false,
      cancellationPolicy: cancellationPolicy || 'Moderate',
    });

    res.status(201).json({
      success: true,
      message: 'Property created successfully',
      property,
    });
  } catch (error) {
    next(error);
  }
};

// Get all properties with filtering, sorting, and geospatial search
exports.getAllProperties = async (req, res, next) => {
  try {
    const {
      city,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
      maxGuests,
      amenities,
      sort = '-createdAt',
      page = 1,
      limit = 10,
      longitude,
      latitude,
      radius,
    } = req.query;

    let filter = { isAvailable: true };

    // City filter
    if (city) {
      filter.city = { $regex: city, $options: 'i' };
    }

    // Price range filter
    if (minPrice || maxPrice) {
      filter.pricePerNight = {};
      if (minPrice) filter.pricePerNight.$gte = parseFloat(minPrice);
      if (maxPrice) filter.pricePerNight.$lte = parseFloat(maxPrice);
    }

    // Bedrooms filter
    if (bedrooms) {
      filter.bedrooms = parseInt(bedrooms);
    }

    // Bathrooms filter
    if (bathrooms) {
      filter.bathrooms = parseInt(bathrooms);
    }

    // Max guests filter
    if (maxGuests) {
      filter.maxGuests = { $gte: parseInt(maxGuests) };
    }

    // Amenities filter
    if (amenities) {
      const amenityList = Array.isArray(amenities) ? amenities : [amenities];
      filter.amenities = { $all: amenityList };
    }

    // Geospatial search (find properties within radius of coordinates)
    let query = Property.find(filter);

    if (longitude && latitude && radius) {
      const lon = parseFloat(longitude);
      const lat = parseFloat(latitude);
      const rad = parseFloat(radius) / 6371; // Convert km to radians (Earth radius = 6371 km)

      query = Property.find({
        ...filter,
        location: {
          $geoWithin: {
            $centerSphere: [[lon, lat], rad],
          },
        },
      });
    }

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Property.countDocuments(filter);

    const properties = await query
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('hostId', 'name profilePicture');

    res.status(200).json({
      success: true,
      count: properties.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      properties,
    });
  } catch (error) {
    next(error);
  }
};

// Get single property by ID
exports.getPropertyById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId format
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid property ID format',
      });
    }

    const property = await Property.findById(id)
      .populate('hostId', 'name email profilePicture phoneNumber bio')
      .lean();

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    res.status(200).json({
      success: true,
      property,
    });
  } catch (error) {
    next(error);
  }
};

// Update property (host only)
exports.updateProperty = async (req, res, next) => {
  try {
    const { id } = req.params;
    const property = await Property.findById(id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    // Check if user is the host
    if (property.hostId.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Only the host can update this property',
      });
    }

    // Update allowed fields
    const updatableFields = [
      'title',
      'description',
      'pricePerNight',
      'bedrooms',
      'bathrooms',
      'maxGuests',
      'amenities',
      'instantBooking',
      'cancellationPolicy',
      'isAvailable',
    ];

    updatableFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        property[field] = req.body[field];
      }
    });

    await property.save();

    res.status(200).json({
      success: true,
      message: 'Property updated successfully',
      property,
    });
  } catch (error) {
    next(error);
  }
};

// Delete property (host only) - soft delete
exports.deleteProperty = async (req, res, next) => {
  try {
    const { id } = req.params;
    const property = await Property.findById(id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    // Check if user is the host
    if (property.hostId.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Only the host can delete this property',
      });
    }

    // Soft delete
    property.isAvailable = false;
    await property.save();

    res.status(200).json({
      success: true,
      message: 'Property deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Get host's properties
exports.getHostProperties = async (req, res, next) => {
  try {
    const properties = await Property.find({ hostId: req.user.userId })
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    next(error);
  }
};

// Add property to wishlist
exports.addToWishlist = async (req, res, next) => {
  try {
    const { propertyId } = req.params;

    // Check if property exists
    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    // Add to wishlist if not already present
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { $addToSet: { wishlist: propertyId } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Property added to wishlist',
      user,
    });
  } catch (error) {
    next(error);
  }
};

// Remove property from wishlist
exports.removeFromWishlist = async (req, res, next) => {
  try {
    const { propertyId } = req.params;

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { $pull: { wishlist: propertyId } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Property removed from wishlist',
      user,
    });
  } catch (error) {
    next(error);
  }
};

// Get user's wishlist
exports.getWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.userId)
      .populate('wishlist')
      .lean();

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      count: user.wishlist.length,
      wishlist: user.wishlist,
    });
  } catch (error) {
    next(error);
  }
};

// Search properties by coordinates (geospatial)
exports.searchNearby = async (req, res, next) => {
  try {
    const { longitude, latitude, radius = 5 } = req.query;

    if (!longitude || !latitude) {
      return res.status(400).json({
        success: false,
        message: 'Longitude and latitude are required',
      });
    }

    const lon = parseFloat(longitude);
    const lat = parseFloat(latitude);
    const rad = parseFloat(radius) / 6371; // Convert km to radians

    // Validate coordinates
    if (lon < -180 || lon > 180 || lat < -90 || lat > 90) {
      return res.status(400).json({
        success: false,
        message: 'Invalid coordinates',
      });
    }

    const properties = await Property.find({
      isAvailable: true,
      location: {
        $geoWithin: {
          $centerSphere: [[lon, lat], rad],
        },
      },
    })
      .populate('hostId', 'name profilePicture')
      .lean();

    res.status(200).json({
      success: true,
      count: properties.length,
      radius: `${radius}km`,
      properties,
    });
  } catch (error) {
    next(error);
  }
};
