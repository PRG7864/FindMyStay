import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, User } from 'lucide-react';
import { getPropertyReviews, getPropertyRatingStats } from '../services/propertyService';

const ReviewSection = ({ propertyId }) => {
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReviews();
    fetchStats();
  }, [propertyId]);

  const fetchReviews = async () => {
    try {
      const data = await getPropertyReviews(propertyId, 1, 10);
      setReviews(data);
    } catch (err) {
      setError('Failed to load reviews');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await getPropertyRatingStats(propertyId);
      setStats(data);
    } catch (err) {
      console.error(err);
    }
  };

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={
              i < Math.round(rating)
                ? 'text-yellow-400 fill-current'
                : 'text-gray-300'
            }
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return <div className="text-center py-8">Loading reviews...</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-2xl font-bold mb-6">Reviews</h3>

      {/* Rating Summary */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 pb-8 border-b">
          <div>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-4xl font-bold">{stats.averageRating?.toFixed(1) || 'N/A'}</span>
              <span className="text-gray-600">/ 5</span>
            </div>
            {renderStars(stats.averageRating || 0)}
            <p className="text-gray-600 text-sm mt-2">
              Based on {stats.totalReviews || 0} reviews
            </p>
          </div>

          <div className="space-y-2">
            {[
              { name: 'Cleanliness', key: 'cleanliness' },
              { name: 'Communication', key: 'communication' },
              { name: 'Check-in', key: 'checkIn' },
              { name: 'Accuracy', key: 'accuracy' },
              { name: 'Location', key: 'location' },
              { name: 'Value', key: 'value' },
            ].map((category) => (
              <div key={category.key} className="flex justify-between items-center">
                <span className="text-gray-700 text-sm">{category.name}</span>
                <div className="flex items-center gap-2">
                  {renderStars(stats.categoryAverages?.[category.key] || 0)}
                  <span className="text-sm text-gray-600">
                    {(stats.categoryAverages?.[category.key] || 0).toFixed(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reviews List */}
      {reviews.length > 0 ? (
        <div className="space-y-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review._id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="border-b pb-6 last:border-b-0"
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                    <User size={20} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="font-semibold">{review.guestId?.name || 'Guest'}</p>
                    <p className="text-xs text-gray-600">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                {renderStars(review.rating)}
              </div>

              <h4 className="font-semibold mb-1">{review.title}</h4>
              <p className="text-gray-700 text-sm mb-3 line-clamp-3">{review.comment}</p>

              {review.images && review.images.length > 0 && (
                <div className="flex gap-2 mb-3">
                  {review.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={img.url}
                      alt="Review"
                      className="w-20 h-20 object-cover rounded"
                    />
                  ))}
                </div>
              )}

              {review.isVerified && (
                <p className="text-xs text-green-600 font-semibold">✓ Verified Purchase</p>
              )}
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-600">
          <p>No reviews yet. Be the first to review!</p>
        </div>
      )}
    </div>
  );
};

export default ReviewSection;
