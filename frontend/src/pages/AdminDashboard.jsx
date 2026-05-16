import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Users, Home, AlertCircle, TrendingUp, Loader, CheckCircle, XCircle } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [selectedTab, setSelectedTab] = useState('overview');

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/');
      return;
    }
  }, [user, navigate]);

  // Mock data for admin features
  const mockStats = {
    totalUsers: 1243,
    totalProperties: 487,
    totalBookings: 2156,
    totalRevenue: 145678.90,
    pendingVerifications: 24,
    flaggedListings: 12,
  };

  const mockPendingVerifications = [
    {
      id: 1,
      hostName: 'John Smith',
      email: 'john@example.com',
      propertyTitle: 'Luxury Beach Villa',
      submittedAt: '2024-05-15',
      documents: ['ID Verification', 'Property Deed'],
    },
    {
      id: 2,
      hostName: 'Sarah Johnson',
      email: 'sarah@example.com',
      propertyTitle: 'Mountain Cabin',
      submittedAt: '2024-05-14',
      documents: ['ID Verification'],
    },
  ];

  const mockFlaggedListings = [
    {
      id: 1,
      propertyTitle: 'Suspiciously Cheap Apartment',
      hostName: 'Unknown Host',
      reason: 'Price significantly lower than market rate',
      reportedAt: '2024-05-16',
    },
    {
      id: 2,
      propertyTitle: 'Misleading Photos',
      hostName: 'Bob Wilson',
      reason: 'Photos do not match actual property',
      reportedAt: '2024-05-15',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <h1 className="text-4xl font-bold">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Users', value: mockStats.totalUsers, icon: Users, color: 'bg-blue-100 text-blue-600' },
          { label: 'Total Properties', value: mockStats.totalProperties, icon: Home, color: 'bg-green-100 text-green-600' },
          { label: 'Total Revenue', value: `$${(mockStats.totalRevenue / 1000).toFixed(0)}K`, icon: TrendingUp, color: 'bg-purple-100 text-purple-600' },
          { label: 'Pending Verifications', value: mockStats.pendingVerifications, icon: AlertCircle, color: 'bg-yellow-100 text-yellow-600' },
          { label: 'Flagged Listings', value: mockStats.flaggedListings, icon: AlertCircle, color: 'bg-red-100 text-red-600' },
          { label: 'Total Bookings', value: mockStats.totalBookings, icon: Users, color: 'bg-indigo-100 text-indigo-600' },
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
          {[
            { id: 'overview', label: '📊 Overview' },
            { id: 'verifications', label: '✅ Verifications' },
            { id: 'fraud', label: '⚠️ Fraud Detection' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`flex-1 py-4 px-6 font-semibold transition ${
                selectedTab === tab.id
                  ? 'border-b-2 border-primary text-primary'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {selectedTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-4">Platform Activity</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700 mb-4">
                    Platform is running smoothly with consistent user engagement and booking activity.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded p-3">
                      <p className="text-sm text-gray-600">New Users (Today)</p>
                      <p className="text-2xl font-bold text-primary">42</p>
                    </div>
                    <div className="bg-white rounded p-3">
                      <p className="text-sm text-gray-600">Bookings (Today)</p>
                      <p className="text-2xl font-bold text-primary">18</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
                <div className="flex gap-3 flex-wrap">
                  <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-red-600 transition">
                    Generate Report
                  </button>
                  <button className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition">
                    View Analytics
                  </button>
                  <button className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition">
                    System Settings
                  </button>
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'verifications' && (
            <div>
              <h3 className="text-xl font-bold mb-4">
                Host Verifications ({mockPendingVerifications.length} Pending)
              </h3>
              <div className="space-y-4">
                {mockPendingVerifications.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border rounded-lg p-4 hover:shadow-lg transition"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="text-lg font-bold">{item.hostName}</h4>
                        <p className="text-gray-600 text-sm">{item.email}</p>
                      </div>
                      <span className="text-xs text-gray-500">{item.submittedAt}</span>
                    </div>
                    <p className="text-gray-700 mb-3">
                      <span className="font-semibold">Property:</span> {item.propertyTitle}
                    </p>
                    <p className="text-gray-700 mb-4">
                      <span className="font-semibold">Documents:</span> {item.documents.join(', ')}
                    </p>
                    <div className="flex gap-3">
                      <button className="bg-green-100 text-green-700 px-4 py-2 rounded-lg hover:bg-green-200 transition flex items-center gap-2">
                        <CheckCircle size={16} />
                        Approve
                      </button>
                      <button className="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition flex items-center gap-2">
                        <XCircle size={16} />
                        Reject
                      </button>
                      <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition">
                        Review Details
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {selectedTab === 'fraud' && (
            <div>
              <h3 className="text-xl font-bold mb-4">
                Flagged Listings ({mockFlaggedListings.length} Items)
              </h3>
              <div className="space-y-4">
                {mockFlaggedListings.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border border-red-200 rounded-lg p-4 hover:shadow-lg transition bg-red-50"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="text-lg font-bold">{item.propertyTitle}</h4>
                        <p className="text-gray-600 text-sm">Host: {item.hostName}</p>
                      </div>
                      <span className="text-xs text-gray-500">{item.reportedAt}</span>
                    </div>
                    <div className="bg-red-100 rounded p-3 mb-4">
                      <p className="text-sm text-red-800">
                        <span className="font-semibold">Reason:</span> {item.reason}
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <button className="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition">
                        Remove Listing
                      </button>
                      <button className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-lg hover:bg-yellow-200 transition">
                        Warn Host
                      </button>
                      <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition">
                        Investigate
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default AdminDashboard;
