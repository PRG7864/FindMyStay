import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, DollarSign, AlertCircle, Loader } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { createPaymentIntent } from '../services/propertyService';

const BookingWidget = ({ property }) => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [numberOfGuests, setNumberOfGuests] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [bookingSummary, setBookingSummary] = useState(null);

  const calculateBookingDetails = () => {
    if (!checkInDate || !checkOutDate) return null;

    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));

    if (nights <= 0) {
      setError('Check-out date must be after check-in date');
      return null;
    }

    const subTotal = nights * property.pricePerNight;
    const serviceFee = subTotal * 0.1;
    const tax = (subTotal + serviceFee) * 0.08;
    const totalPrice = subTotal + serviceFee + tax;

    return {
      nights,
      subTotal: subTotal.toFixed(2),
      serviceFee: serviceFee.toFixed(2),
      tax: tax.toFixed(2),
      totalPrice: totalPrice.toFixed(2),
    };
  };

  const handleDateChange = () => {
    setError('');
    const summary = calculateBookingDetails();
    if (summary) {
      setBookingSummary(summary);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setError('');

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!checkInDate || !checkOutDate) {
      setError('Please select check-in and check-out dates');
      return;
    }

    if (numberOfGuests > property.maxGuests) {
      setError(`Maximum guests allowed: ${property.maxGuests}`);
      return;
    }

    setLoading(true);

    try {
      const bookingData = {
        propertyId: property._id,
        checkInDate: new Date(checkInDate),
        checkOutDate: new Date(checkOutDate),
        numberOfGuests,
        pricePerNight: property.pricePerNight,
      };

      const paymentData = await createPaymentIntent(bookingData);

      // Store booking data in sessionStorage for payment completion
      sessionStorage.setItem('bookingData', JSON.stringify({
        ...bookingData,
        paymentIntentId: paymentData.paymentIntentId,
      }));

      // Redirect to payment page (would integrate Stripe in real implementation)
      navigate(`/booking/payment/${paymentData.paymentIntentId}`, {
        state: { bookingData: paymentData },
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  const todayDate = new Date().toISOString().split('T')[0];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 sticky top-20">
      <p className="text-3xl font-bold text-primary mb-6">
        ${property.pricePerNight}
        <span className="text-lg text-gray-600">/night</span>
      </p>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg flex gap-2 text-sm">
          <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
          {error}
        </div>
      )}

      <form onSubmit={handleBooking} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-semibold text-sm mb-2">
            <Calendar size={16} className="inline mr-1" />
            Check-in
          </label>
          <input
            type="date"
            value={checkInDate}
            onChange={(e) => {
              setCheckInDate(e.target.value);
              handleDateChange();
            }}
            min={todayDate}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary text-sm"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold text-sm mb-2">
            <Calendar size={16} className="inline mr-1" />
            Check-out
          </label>
          <input
            type="date"
            value={checkOutDate}
            onChange={(e) => {
              setCheckOutDate(e.target.value);
              handleDateChange();
            }}
            min={checkInDate || todayDate}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary text-sm"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold text-sm mb-2">
            <Users size={16} className="inline mr-1" />
            Guests
          </label>
          <select
            value={numberOfGuests}
            onChange={(e) => setNumberOfGuests(parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary text-sm"
          >
            {Array.from({ length: property.maxGuests }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1} {i === 0 ? 'guest' : 'guests'}
              </option>
            ))}
          </select>
        </div>

        {bookingSummary && (
          <div className="bg-gray-50 rounded-lg p-4 space-y-2 border border-gray-200">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">
                ${property.pricePerNight} × {bookingSummary.nights} nights
              </span>
              <span className="font-semibold">${bookingSummary.subTotal}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Service fee</span>
              <span className="font-semibold">${bookingSummary.serviceFee}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax</span>
              <span className="font-semibold">${bookingSummary.tax}</span>
            </div>
            <div className="border-t pt-2 flex justify-between text-base font-bold">
              <span>Total</span>
              <span className="text-primary">${bookingSummary.totalPrice}</span>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !checkInDate || !checkOutDate}
          className="w-full bg-primary text-white font-semibold py-3 rounded-lg hover:bg-red-600 transition disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading && <Loader size={18} className="animate-spin" />}
          {loading ? 'Processing...' : 'Book Now'}
        </button>

        {!isAuthenticated && (
          <p className="text-sm text-gray-600 text-center">
            You need to be logged in to book
          </p>
        )}
      </form>

      <div className="mt-6 pt-6 border-t space-y-2 text-sm text-gray-600">
        <p>✓ Free cancellation for 48 hours</p>
        <p>✓ Instant confirmation</p>
        <p>✓ Secure payment</p>
      </div>
    </div>
  );
};

export default BookingWidget;
