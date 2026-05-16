import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, DollarSign, Clock, Loader, AlertCircle } from 'lucide-react';
import { getMyBookings } from '../services/propertyService';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const data = await getMyBookings();
      setBookings(data);
    } catch (err) {
      setError('Failed to load bookings');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      completed: 'bg-blue-100 text-blue-800',
    };
    return colors[status] || colors.pending;
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: '⏳',
      confirmed: '✅',
      cancelled: '❌',
      completed: '🏁',
    };
    return icons[status] || '•';
  };

  const calculateNights = (checkIn, checkOut) => {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
    return nights;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-4xl font-bold mb-8">My Bookings</h1>

        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center gap-2">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-96">
            <div className="text-center">
              <Loader size={40} className="animate-spin text-primary mx-auto mb-2" />
              <p className="text-gray-600">Loading your bookings...</p>
            </div>
          </div>
        ) : bookings.length > 0 ? (
          <div className="grid gap-6">
            {bookings.map((booking, index) => (
              <motion.div
                key={booking._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold mb-2">
                          {booking.propertyId?.title || 'Property'}
                        </h3>
                        <p className="text-gray-600 flex items-center gap-2 mb-4">
                          <MapPin size={16} />
                          {booking.propertyId?.city || 'City'},{' '}
                          {booking.propertyId?.country || 'Country'}
                        </p>
                      </div>
                      <span
                        className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap ${getStatusColor(
                          booking.status
                        )}`}
                      >
                        {getStatusIcon(booking.status)}{' '}
                        {booking.status.charAt(0).toUpperCase() +
                          booking.status.slice(1)}
                      </span>
                    </div>

                    <div className="space-y-2 mb-4">
                      <p className="flex items-center gap-2 text-gray-700">
                        <Calendar size={16} className="text-primary" />
                        {new Date(booking.checkInDate).toLocaleDateString()} -{' '}
                        {new Date(booking.checkOutDate).toLocaleDateString()}
                      </p>
                      <p className="flex items-center gap-2 text-gray-700">
                        <Clock size={16} className="text-primary" />
                        {calculateNights(booking.checkInDate, booking.checkOutDate)} nights
                      </p>
                      <p className="text-gray-700">
                        👥 {booking.numberOfGuests} guest
                        {booking.numberOfGuests > 1 ? 's' : ''}
                      </p>
                    </div>

                    {booking.specialRequests && (
                      <div className="bg-gray-50 rounded p-3 mt-4">
                        <p className="text-sm text-gray-700">
                          <span className="font-semibold">Special Requests: </span>
                          {booking.specialRequests}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between">
                    <div>
                      <p className="text-gray-600 text-sm mb-2">Total Price</p>
                      <p className="text-3xl font-bold text-primary">
                        ${booking.totalPrice.toFixed(2)}
                      </p>
                      <div className="text-xs text-gray-600 mt-2 space-y-1">
                        <p>Subtotal: ${booking.subTotal.toFixed(2)}</p>
                        <p>Service Fee: ${booking.serviceFee.toFixed(2)}</p>
                        <p>Tax: ${booking.taxAmount.toFixed(2)}</p>
                      </div>
                    </div>

                    <div className="space-y-2 mt-4">
                      {booking.status === 'confirmed' && (
                        <button className="w-full bg-primary text-white py-2 rounded-lg hover:bg-red-600 transition text-sm font-semibold">
                          Write Review
                        </button>
                      )}
                      {booking.status === 'pending' && (
                        <button className="w-full bg-red-100 text-red-700 py-2 rounded-lg hover:bg-red-200 transition text-sm font-semibold">
                          Cancel Booking
                        </button>
                      )}
                      <button className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition text-sm font-semibold">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <Calendar size={40} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-lg mb-2">No bookings yet</p>
            <p className="text-gray-500">
              Start exploring and book your first property!
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Bookings;
