import axios from 'axios';

const api = axios.create({
  baseURL: 'https://service.mntech.website/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const customerAuth = {
  register: payload => api.post('/customer/auth/register-customer', payload),
  registerVendor: payload =>
    api.post('/customer/auth/register-vendor', payload),
  verifyOtp: payload => api.post('/customer/auth/verify-otp-customer', payload),
  verifyOtpVendor: payload =>
    api.post('/customer/auth/verify-otp-vendor', payload),
  updateUser: (payload, token) =>
    api.put('/customer/auth/update-user', payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  deleteAccount: token =>
    api.delete('/customer/auth/delete-account', {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  updateUserLocation: (userId, payload, token) =>
    api.put(`/customer/user/${userId}`, payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  saveCustomerAddress: (payload, token) =>
    api.post('/customer/address', payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  updateCustomerAddress: (addressId, payload, token) =>
    api.put(`/customer/address/${addressId}`, payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  getCustomerAddressesByUserId: (userId, token) =>
    api.get(`/customer/address/user/${userId}`, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  deleteCustomerAddress: (addressId, token) =>
    api.delete(`/customer/address/${addressId}`, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  createBooking: (payload, token) =>
    api.post('/customer/bookings', payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  getBookingDetailsById: (bookingId, token) =>
    api.get(`/customer/bookings/${bookingId}`, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  updateBookingAddress: (bookingId, payload, token) =>
    api.put(`/customer/bookings/${bookingId}`, payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  cancelCustomerBookingById: (bookingId, payload, token) =>
    api.put(`/customer/bookings/${bookingId}/cancel`, payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  getVendorBookingsByStatus: (vendorId, status, token) =>
    api.get(`/vendor/bookings/vendor/${vendorId}?status=${status}`, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  acceptVendorBookingById: (bookingId, token) =>
    api.put(
      `/vendor/bookings/${bookingId}/accept`,
      {},
      {
        headers: {
          Authorization: token
            ? token.startsWith('Bearer ')
              ? token
              : `Bearer ${token}`
            : '',
        },
      },
    ),
  cancelVendorBookingById: (bookingId, payload, token) =>
    api.put(`/vendor/bookings/${bookingId}/cancel`, payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  vendorSendOtpApi: (bookingId, token) =>
    api.post(
      `/vendor/bookings/${bookingId}/complete/send-otp`,
      {},
      {
        headers: {
          Authorization: token
            ? token.startsWith('Bearer ')
              ? token
              : `Bearer ${token}`
            : '',
        },
      },
    ),
  vendorResendOtpApi: (bookingId, token) =>
    api.post(
      `/vendor/bookings/${bookingId}/complete/resend-otp`,
      {},
      {
        headers: {
          Authorization: token
            ? token.startsWith('Bearer ')
              ? token
              : `Bearer ${token}`
            : '',
        },
      },
    ),
  vendorVerifyOtpApi: (bookingId, payload, token) =>
    api.post(`/vendor/bookings/${bookingId}/complete/verify-otp`, payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  verifyUpdateOtp: (payload, token) =>
    api.post('/customer/auth/verify-update-otp', payload, {
      headers: {
        Authorization: token.startsWith('Bearer ') ? token : `Bearer ${token}`,
      },
    }),
  updateVendorProfile: (payload, token) =>
    api.put('/vendor/vendorUser/update-profile', payload, {
      headers: {
        Authorization: token.startsWith('Bearer ') ? token : `Bearer ${token}`,
      },
    }),
  saveBusinessAddress: (payload, token) =>
    api.post('/vendor/businessAddress', payload, {
      headers: {
        Authorization: token.startsWith('Bearer ') ? token : `Bearer ${token}`,
      },
    }),
  updateBusinessAddress: (addressId, payload, token) =>
    api.put(`/vendor/businessAddress/${addressId}`, payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  getVendorCategories: token =>
    api.get('/vendor/categories', {
      headers: {
        Authorization: token.startsWith('Bearer ') ? token : `Bearer ${token}`,
      },
    }),
  getCategories: token =>
    api.get('/customer/categories', {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  getCategoryById: (categoryId, token) =>
    api.get(`/vendor/categories/${categoryId}`, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  getVendorServicesByCategory: (
    categoryId,
    longitude,
    latitude,
    token,
    page = 1,
    limit = 10,
    filter = null,
  ) =>
    api.get(`/customer/vendorUser/category/${categoryId}`, {
      params: {
        latitude: latitude,
        longitude: longitude,
        page: page,
        limit: limit,
        ...(filter ? {filter} : {}),
      },
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  getVendorUserDetails: (vendorUserId, token) =>
    api.get(`/customer/vendorUser/${vendorUserId}`, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  getServicesByCategory: (categoryId, token) =>
    api.get(`/vendor/services/category/${categoryId}`, {
      headers: {
        Authorization: token.startsWith('Bearer ') ? token : `Bearer ${token}`,
      },
    }),
  saveVendorServices: (payload, token) =>
    api.post('/vendor/vendorService', payload, {
      headers: {
        Authorization: token.startsWith('Bearer ') ? token : `Bearer ${token}`,
      },
    }),
  updateVendorService: (vendorServiceId, payload, token) =>
    api.put(`/vendor/vendorService/${vendorServiceId}`, payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  resendOtpVendor: payload =>
    api.post('/customer/auth/resend-otp-vendor', payload),
  loginVendor: (payload, token) =>
    api.post(
      '/customer/auth/login',
      payload,
      token
        ? {
            headers: {
              Authorization: token.startsWith('Bearer ')
                ? token
                : `Bearer ${token}`,
            },
          }
        : {},
    ),
  getMyAvailability: token =>
    api.get('/vendor/vendorAvailability/my-availability', {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  updateMyAvailability: (payload, token) =>
    api.put('/vendor/vendorAvailability/my-availability', payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  getCustomerBookingsByStatus: (status, token, page = 1, limit = 10) =>
    api.get('/customer/bookings', {
      params: {
        status: status,
        page: page,
        limit: limit,
      },
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  createCustomerReview: (payload, token) =>
    api.post('/customer/reviews', payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  getVendorPaginatedReviews: (page = 1, limit = 10, token) =>
    api.get('/vendor/reviews/paginated', {
      params: {
        page,
        limit,
      },
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  replyVendorReview: (reviewId, payload, token) =>
    api.put(`/vendor/reviews/${reviewId}/reply`, payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  deleteVendorReviewReply: (reviewId, token) =>
    api.delete(`/vendor/reviews/${reviewId}/reply`, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  getCustomerReviews: (page = 1, limit = 10, token) =>
    api.get('/customer/reviews', {
      params: {
        page,
        limit,
      },
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  updateCustomerReview: (reviewId, payload, token) =>
    api.put(`/customer/reviews/${reviewId}`, payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  deleteCustomerReview: (reviewId, token) =>
    api.delete(`/customer/reviews/${reviewId}`, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  toggleFavoriteVendor: (payload, token) =>
    api.post('/customer/favoriteVendor', payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  getFavoriteVendors: token =>
    api.get('/customer/favoriteVendor', {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  deleteFavoriteVendor: (vendorId, token) =>
    api.delete(`/customer/favoriteVendor/vendor/${vendorId}`, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  getNotificationSettings: token =>
    api.get('/customer/notifications/settings', {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
  updateNotificationSettings: (payload, token) =>
    api.patch('/customer/notifications/settings', payload, {
      headers: {
        Authorization: token
          ? token.startsWith('Bearer ')
            ? token
            : `Bearer ${token}`
          : '',
      },
    }),
};

export const s3Api = {
  getProfilePicUploadUrl: async (payload, token) => {
    let cleanToken = token;
    if (typeof cleanToken === 'object' && cleanToken !== null) {
      cleanToken = cleanToken.token || cleanToken.accessToken || cleanToken.jwt;
    }
    const authHeader = cleanToken
      ? cleanToken.startsWith('Bearer ')
        ? cleanToken
        : `Bearer ${cleanToken}`
      : '';
    console.log(
      'Sending Authorization Header to S3 profilepic API:',
      authHeader ? `${authHeader.substring(0, 25)}...` : 'EMPTY_TOKEN!',
    );

    const headers = {
      'Content-Type': 'application/json',
      Authorization: authHeader,
    };

    try {
      console.log('Attempting S3 upload request on service.mntech.website...');
      return await api.post('/s3/profilepic', payload, {headers});
    } catch (err) {
      console.log(
        'service.mntech.website S3 request error status:',
        err?.response?.status,
        'msg:',
        err?.response?.data || err.message,
      );
      console.log('Trying mntrendigo.mntech.website S3 endpoint fallback...');
      return await axios.post(
        'https://mntrendigo.mntech.website/api/v1/s3/profilepic',
        payload,
        {headers},
      );
    }
  },
};

export default api;
