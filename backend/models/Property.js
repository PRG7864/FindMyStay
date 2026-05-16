const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    hostId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Host ID is required'],
    },
    title: {
      type: String,
      required: [true, 'Please provide a property title'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
      minlength: [10, 'Description must be at least 10 characters'],
      maxlength: [5000, 'Description cannot exceed 5000 characters'],
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        required: [true, 'Coordinates are required'],
        validate: {
          validator: function (v) {
            return v.length === 2 && v[0] >= -180 && v[0] <= 180 && v[1] >= -90 && v[1] <= 90;
          },
          message: 'Coordinates must be valid [longitude, latitude]',
        },
      },
    },
    address: {
      type: String,
      required: [true, 'Please provide an address'],
    },
    city: {
      type: String,
      required: [true, 'City is required'],
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
    },
    pricePerNight: {
      type: Number,
      required: [true, 'Please provide a price per night'],
      min: [0, 'Price cannot be negative'],
    },
    propertyType: {
      type: String,
      enum: ['Apartment', 'House', 'Villa', 'Condo', 'Studio', 'Townhouse', 'Cottage'],
      required: [true, 'Property type is required'],
    },
    bedrooms: {
      type: Number,
      required: [true, 'Number of bedrooms is required'],
      min: [0, 'Bedrooms cannot be negative'],
    },
    bathrooms: {
      type: Number,
      required: [true, 'Number of bathrooms is required'],
      min: [0, 'Bathrooms cannot be negative'],
    },
    maxGuests: {
      type: Number,
      required: [true, 'Max guests is required'],
      min: [1, 'Max guests must be at least 1'],
    },
    amenities: [
      {
        type: String,
        enum: [
          'WiFi',
          'Kitchen',
          'Air Conditioning',
          'Heating',
          'Pool',
          'Hot Tub',
          'Parking',
          'Washer',
          'Dryer',
          'TV',
          'Microwave',
          'Dishwasher',
          'Gym',
          'Garden',
          'Pet Friendly',
          'Balcony',
          'Fireplace',
        ],
      },
    ],
    images: [
      {
        url: String,
        publicId: String,
        _id: false,
      },
    ],
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    instantBooking: {
      type: Boolean,
      default: false,
    },
    cancellationPolicy: {
      type: String,
      enum: ['Flexible', 'Moderate', 'Strict'],
      default: 'Moderate',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

propertySchema.index({ location: '2dsphere' });
propertySchema.index({ city: 1 });
propertySchema.index({ pricePerNight: 1 });
propertySchema.index({ hostId: 1, isAvailable: 1 });

module.exports = mongoose.model('Property', propertySchema);
