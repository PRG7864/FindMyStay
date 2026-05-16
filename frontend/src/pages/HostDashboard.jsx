import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DollarSign, Home, BookOpen, Star, Loader, Plus, Edit2 } from 'lucide-react';
import { getHostProperties, getPropertyBookings } from '../services/propertyService';

const HostDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedTab, setSelectedTab] = useState('properties');

  useEffect(() => {
    if (user?.role !== 'host') {
      navigate('/');
      return;
    }
    fetchData();
  }, [user, navigate]);

  const fetchData = async () => {
    try {
      const [propsData, bookingsData] = await Promise.all([
        getHostProperties(),
        getPropertyBookings(),
      ]);
      setProperties(propsData);
      setBookings(bookingsData);
    } catch (err) {
      setError('Failed to load data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Calculate stats
  const stats = {
    totalProperties: properties.length,
    totalEarnings: bookings
      .filter(b => b.status === 'completed')
      .reduce((sum, b) => sum + b.totalPrice, 0),
    pendingBookings: bookings.filter(b => b.status === 'pending').length,
    averageRating: properties.length > 0
      ? (properties.reduce((sum, p) => sum + (p.averageRating || 0), 0) / properties.length).toFixed(1)
      : 0,
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <Loader size={40} className="animate-spin text-primary mx-auto mb-4" />
          <p className="text-gray-600">Loading host dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Host Dashboard</h1>
        <button
          onClick={() => navigate('/host/create-property')}
          className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-red-600 transition flex items-center gap-2"
        >
          <Plus size={20} />
          List New Property
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded-lg">
          {error}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Properties', value: stats.totalProperties, icon: Home, color: 'bg-blue-100 text-blue-600' },
          { label: 'Total Earnings', value: `$${stats.totalEarnings.toFixed(2)}`, icon: DollarSign, color: 'bg-green-100 text-green-600' },
          { label: 'Pending Bookings', value: stats.pendingBookings, icon: BookOpen, color: 'bg-yellow-100 text-yellow-600' },
          { label: 'Avg Rating', value: stats.averageRating, icon: Star, color: 'bg-purple-100 text-purple-600' },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-white rounded-lg shadow-lg p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon size={24} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-lg">
        <div className="border-b flex">
          {['properties', 'bookings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`flex-1 py-4 px-6 font-semibold transition ${
                selectedTab === tab
                  ? 'border-b-2 border-primary text-primary'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {tab === 'properties' ? '📍 Properties' : '📅 Bookings'}
            </button>
          ))}
        </div>

        <div className="p-6">
          {selectedTab === 'properties' ? (
            properties.length > 0 ? (
              <div className="space-y-4">
                {properties.map((prop) => (
                  <motion.div
                    key={prop._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border rounded-lg p-4 hover:shadow-lg transition"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">{prop.title}</h3>
                        <p className="text-gray-600 mb-2">{prop.description.substring(0, 100)}...</p>
                        <div className="flex gap-4 text-sm text-gray-600">
                          <span>💰 ${prop.pricePerNight}/night</span>
                          <span>⭐ {prop.averageRating?.toFixed(1) || 'N/A'}</span>
                          <span>👥 Max {prop.maxGuests} guests</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-red-600 transition flex items-center gap-2">
                          <Edit2 size={16} />
                          Edit
                        </button>
                        <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
                          View
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Home size={40} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600">No properties listed yet</p>
              </div>
            )
          ) : (
            bookings.length > 0 ? (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <motion.div
                    key={booking._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border rounded-lg p-4 hover:shadow-lg transition"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold mb-1">
                          {booking.propertyId?.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-2">
                          Guest: {booking.guestId?.name}
                        </p>
                        <p className="text-sm text-gray-600">
                          {new Date(booking.checkInDate).toLocaleDateString()} →{' '}
                          {new Date(booking.checkOutDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary mb-2">
                          ${booking.totalPrice.toFixed(2)}
                        </p>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <BookOpen size={40} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600">No bookings yet</p>
              </div>
            )
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default HostDashboard;
