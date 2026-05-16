import apiClient from './apiClient';

// Property APIs
export const searchProperties = async (filters) => {
  const response = await apiClient.get('/properties/all', { params: filters });
  return response.data.properties;
};

export const getPropertyById = async (id) => {
  const response = await apiClient.get(`/properties/${id}`);
  return response.data.property;
};

export const getMyBookings = async () => {
  const response = await apiClient.get('/bookings/my-bookings');
  return response.data.bookings;
};

export const getPropertyBookings = async () => {
  const response = await apiClient.get('/bookings/host/my-bookings');
  return response.data.bookings;
};

export const createPaymentIntent = async (bookingData) => {
  const response = await apiClient.post('/bookings/payment-intent', bookingData);
  return response.data.paymentIntent;
};

export const getPropertyReviews = async (propertyId, page = 1, limit = 10) => {
  const response = await apiClient.get(`/reviews/property/${propertyId}`, {
    params: { page, limit },
  });
  return response.data.reviews;
};

export const getPropertyRatingStats = async (propertyId) => {
  const response = await apiClient.get(`/reviews/stats/${propertyId}`);
  return response.data.stats;
};

export const getHostProperties = async () => {
  const response = await apiClient.get('/properties/host/my-properties');
  return response.data.properties;
};

export const addToWishlist = async (propertyId) => {
  const response = await apiClient.post(`/properties/wishlist/${propertyId}`);
  return response.data.user;
};

export const removeFromWishlist = async (propertyId) => {
  const response = await apiClient.delete(`/properties/wishlist/${propertyId}`);
  return response.data.user;
};
