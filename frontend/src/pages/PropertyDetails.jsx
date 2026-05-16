import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, Users, Wifi, AlertCircle, Loader, ChevronLeft, ChevronRight } from 'lucide-react';
import BookingWidget from '../components/BookingWidget';
import ReviewSection from '../components/ReviewSection';
import { getPropertyById } from '../services/propertyService';

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    fetchPropertyDetails();
  }, [id]);

  const fetchPropertyDetails = async () => {
    try {
      const data = await getPropertyById(id);
      setProperty(data);
    } catch (err) {
      setError('Failed to load property details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <Loader size={40} className="animate-spin text-primary mx-auto mb-4" />
          <p className="text-gray-600">Loading property details...</p>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded-lg flex items-center gap-2">
        <AlertCircle size={20} />
        {error || 'Property not found'}
      </div>
    );
  }

  const images = property.images && property.images.length > 0
    ? property.images.map(img => img.url)
    : ['https://source.unsplash.com/800x600/?luxury,property'];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const amenityIcons = {
    WiFi: <Wifi size={20} />,
    default: <Wifi size={20} />,
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Image Gallery */}
      <div className="relative h-96 rounded-lg overflow-hidden bg-gray-200 group">
        <img
          src={images[currentImageIndex]}
          alt={property.title}
          className="w-full h-full object-cover"
        />

        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 opacity-0 group-hover:opacity-100 transition z-10"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 opacity-0 group-hover:opacity-100 transition z-10"
            >
              <ChevronRight size={24} />
            </button>
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-2 h-2 rounded-full transition ${
                    idx === currentImageIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-4xl font-bold mb-2">{property.title}</h1>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                <Star size={20} className="text-yellow-400 fill-current" />
                <span className="font-semibold">
                  {property.averageRating?.toFixed(1) || 'N/A'}
                </span>
                {property.allReviews?.length > 0 && (
                  <span className="text-gray-600">({property.allReviews.length} reviews)</span>
                )}
              </div>
              <span className="text-gray-600 flex items-center gap-1">
                <MapPin size={16} />
                {property.city}, {property.country}
              </span>
            </div>
          </div>

          {/* Property Info Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Guests', value: property.maxGuests },
              { label: 'Bedrooms', value: property.bedrooms },
              { label: 'Bathrooms', value: property.bathrooms },
              { label: 'Type', value: property.type },
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 rounded-lg p-4 text-center">
                <p className="text-gray-600 text-sm">{item.label}</p>
                <p className="text-2xl font-bold">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <h2 className="text-2xl font-bold mb-3">About this property</h2>
            <p className="text-gray-700 leading-relaxed">{property.description}</p>
          </div>

          {/* Amenities */}
          {property.amenities && property.amenities.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-gray-700">
                    <div className="text-primary">
                      {amenityIcons[amenity] || amenityIcons.default}
                    </div>
                    {amenity}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Host Info */}
          {property.hostId && (
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Hosted by {property.hostId.name}</h3>
              <p className="text-gray-700 mb-4">{property.hostId.bio || 'Professional host'}</p>
              <div className="flex gap-4">
                <div>
                  <p className="text-gray-600 text-sm">Response rate</p>
                  <p className="font-bold">Excellent</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Response time</p>
                  <p className="font-bold">&lt; 1 hour</p>
                </div>
              </div>
            </div>
          )}

          {/* Cancellation Policy */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-900 font-semibold mb-2">Cancellation Policy</p>
            <p className="text-blue-800 text-sm">
              {property.cancellationPolicy === 'Flexible'
                ? 'Free cancellation until 48 hours before check-in'
                : property.cancellationPolicy === 'Moderate'
                ? 'Free cancellation until 14 days before check-in'
                : 'No refunds after booking confirmation'}
            </p>
          </div>

          {/* Reviews Section */}
          <ReviewSection propertyId={property._id} />
        </div>

        {/* Booking Widget */}
        <div>
          <BookingWidget property={property} />
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyDetails;
