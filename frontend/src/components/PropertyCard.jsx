import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Heart, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { addToWishlist, removeFromWishlist } from '../services/propertyService';

const PropertyCard = ({ property }) => {
  const { user, isAuthenticated } = useAuth();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleWishlist = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to add to wishlist');
      return;
    }

    setLoading(true);
    try {
      if (isWishlisted) {
        await removeFromWishlist(property._id);
      } else {
        await addToWishlist(property._id);
      }
      setIsWishlisted(!isWishlisted);
    } catch (error) {
      alert('Error updating wishlist');
    } finally {
      setLoading(false);
    }
  };

  const imageUrl = property.images?.[0]?.url || 'https://source.unsplash.com/400x300/?luxury,property';

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition cursor-pointer"
    >
      <Link to={`/properties/${property._id}`} className="block">
        <div className="relative h-48 overflow-hidden bg-gray-200">
          <img
            src={imageUrl}
            alt={property.title}
            className="w-full h-full object-cover hover:scale-110 transition duration-300"
          />
          <button
            onClick={handleWishlist}
            disabled={loading}
            className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition"
          >
            <Heart
              size={20}
              className={isWishlisted ? 'fill-primary text-primary' : 'text-gray-600'}
            />
          </button>
          {property.type && (
            <div className="absolute top-3 left-3 bg-primary text-white px-3 py-1 rounded-full text-sm">
              {property.type}
            </div>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link to={`/properties/${property._id}`}>
          <h3 className="text-lg font-semibold mb-1 hover:text-primary line-clamp-1">
            {property.title}
          </h3>
        </Link>
        <p className="text-gray-600 text-sm flex items-center mb-3">
          <MapPin size={14} className="mr-1" />
          {property.city}, {property.country}
        </p>

        <div className="mb-3">
          <p className="text-gray-700 text-sm line-clamp-2">{property.description}</p>
        </div>

        <div className="flex justify-between items-center mb-3">
          <span className="text-2xl font-bold text-primary">
            ${property.pricePerNight}/night
          </span>
          {property.averageRating && (
            <div className="flex items-center gap-1">
              <Star size={16} className="text-yellow-400 fill-current" />
              <span className="font-semibold text-sm">
                {property.averageRating.toFixed(1)}
              </span>
              {property.allReviews?.length > 0 && (
                <span className="text-gray-600 text-xs">
                  ({property.allReviews.length})
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex gap-2 mb-3 text-xs text-gray-600">
          {property.bedrooms && <span>{property.bedrooms} beds</span>}
          {property.bathrooms && <span>•</span>}
          {property.bathrooms && <span>{property.bathrooms} baths</span>}
          {property.maxGuests && <span>•</span>}
          {property.maxGuests && <span>{property.maxGuests} guests</span>}
        </div>

        <Link
          to={`/properties/${property._id}`}
          className="w-full bg-primary text-white py-2 rounded-lg text-center hover:bg-red-600 transition text-sm font-semibold"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
