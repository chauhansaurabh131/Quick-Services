import * as TYPES from './actionTypes';

export const loginCustomer = (payload, callback) => ({
  type: TYPES.LOGIN_CUSTOMER,
  data: {payload, callback},
});

export const loginCustomerSuccess = data => ({
  type: TYPES.LOGIN_CUSTOMER_SUCCESS,
  data,
});

export const loginCustomerFailed = error => ({
  type: TYPES.LOGIN_CUSTOMER_FAILED,
  error,
});

export const registerVendor = (payload, callback) => ({
  type: TYPES.REGISTER_VENDOR,
  data: {payload, callback},
});

export const registerVendorSuccess = data => ({
  type: TYPES.REGISTER_VENDOR_SUCCESS,
  data,
});

export const registerVendorFailed = error => ({
  type: TYPES.REGISTER_VENDOR_FAILED,
  error,
});

export const verifyOtpCustomer = (payload, callback) => ({
  type: TYPES.VERIFY_OTP_CUSTOMER,
  data: {payload, callback},
});

export const verifyOtpCustomerSuccess = data => ({
  type: TYPES.VERIFY_OTP_CUSTOMER_SUCCESS,
  data,
});

export const verifyOtpCustomerFailed = error => ({
  type: TYPES.VERIFY_OTP_CUSTOMER_FAILED,
  error,
});

export const verifyOtpVendor = (payload, callback) => ({
  type: TYPES.VERIFY_OTP_VENDOR,
  data: {payload, callback},
});

export const verifyOtpVendorSuccess = data => ({
  type: TYPES.VERIFY_OTP_VENDOR_SUCCESS,
  data,
});

export const verifyOtpVendorFailed = error => ({
  type: TYPES.VERIFY_OTP_VENDOR_FAILED,
  error,
});

export const updateUserCustomer = (payload, callback) => ({
  type: TYPES.UPDATE_USER_CUSTOMER,
  data: {payload, callback},
});

export const updateUserCustomerSuccess = (data, payload) => ({
  type: TYPES.UPDATE_USER_CUSTOMER_SUCCESS,
  data,
  payload,
});

export const updateUserCustomerFailed = error => ({
  type: TYPES.UPDATE_USER_CUSTOMER_FAILED,
  error,
});

export const verifyUpdateOtp = (payload, callback) => ({
  type: TYPES.VERIFY_UPDATE_OTP,
  data: {payload, callback},
});

export const verifyUpdateOtpSuccess = data => ({
  type: TYPES.VERIFY_UPDATE_OTP_SUCCESS,
  data,
});

export const verifyUpdateOtpFailed = error => ({
  type: TYPES.VERIFY_UPDATE_OTP_FAILED,
  error,
});

export const sendUpdateMobileOtp = (payload, callback) => ({
  type: TYPES.SEND_UPDATE_MOBILE_OTP,
  data: {payload, callback},
});

export const sendUpdateMobileOtpSuccess = data => ({
  type: TYPES.SEND_UPDATE_MOBILE_OTP_SUCCESS,
  data,
});

export const sendUpdateMobileOtpFailed = error => ({
  type: TYPES.SEND_UPDATE_MOBILE_OTP_FAILED,
  error,
});

export const updateVendorProfile = (payload, callback) => ({
  type: TYPES.UPDATE_VENDOR_PROFILE,
  data: {payload, callback},
});

export const updateVendorProfileSuccess = (data, payload) => ({
  type: TYPES.UPDATE_VENDOR_PROFILE_SUCCESS,
  data,
  payload,
});

export const updateVendorProfileFailed = error => ({
  type: TYPES.UPDATE_VENDOR_PROFILE_FAILED,
  error,
});

export const saveBusinessAddress = (payload, callback) => ({
  type: TYPES.SAVE_BUSINESS_ADDRESS,
  data: {payload, callback},
});

export const saveBusinessAddressSuccess = (data, payload) => ({
  type: TYPES.SAVE_BUSINESS_ADDRESS_SUCCESS,
  data,
  payload,
});

export const saveBusinessAddressFailed = error => ({
  type: TYPES.SAVE_BUSINESS_ADDRESS_FAILED,
  error,
});

export const updateBusinessAddress = (addressId, payload, callback) => ({
  type: TYPES.UPDATE_BUSINESS_ADDRESS,
  data: {addressId, payload, callback},
});

export const updateBusinessAddressSuccess = (data, payload) => ({
  type: TYPES.UPDATE_BUSINESS_ADDRESS_SUCCESS,
  data,
  payload,
});

export const updateBusinessAddressFailed = error => ({
  type: TYPES.UPDATE_BUSINESS_ADDRESS_FAILED,
  error,
});

export const getVendorCategories = callback => ({
  type: TYPES.GET_VENDOR_CATEGORIES,
  data: {callback},
});

export const getVendorCategoriesSuccess = data => ({
  type: TYPES.GET_VENDOR_CATEGORIES_SUCCESS,
  data,
});

export const getVendorCategoriesFailed = error => ({
  type: TYPES.GET_VENDOR_CATEGORIES_FAILED,
  error,
});

export const getCategories = callback => ({
  type: TYPES.GET_CATEGORIES,
  data: {callback},
});

export const getCategoriesSuccess = data => ({
  type: TYPES.GET_CATEGORIES_SUCCESS,
  data,
});

export const getCategoriesFailed = error => ({
  type: TYPES.GET_CATEGORIES_FAILED,
  error,
});

export const getCategoryById = (categoryId, callback) => ({
  type: TYPES.GET_CATEGORY_BY_ID,
  data: {categoryId, callback},
});

export const getCategoryByIdSuccess = data => ({
  type: TYPES.GET_CATEGORY_BY_ID_SUCCESS,
  data,
});

export const getCategoryByIdFailed = error => ({
  type: TYPES.GET_CATEGORY_BY_ID_FAILED,
  error,
});

export const getServicesByCategory = (categoryId, callback) => ({
  type: TYPES.GET_SERVICES_BY_CATEGORY,
  data: {categoryId, callback},
});

export const getServicesByCategorySuccess = (data, categoryId) => ({
  type: TYPES.GET_SERVICES_BY_CATEGORY_SUCCESS,
  data,
  categoryId,
});

export const getServicesByCategoryFailed = error => ({
  type: TYPES.GET_SERVICES_BY_CATEGORY_FAILED,
  error,
});

export const getVendorServicesByCategory = (
  categoryId,
  longitude,
  latitude,
  callback,
  page = 1,
  limit = 10,
  filter = null,
) => ({
  type: TYPES.GET_VENDOR_SERVICES_BY_CATEGORY,
  data: {categoryId, longitude, latitude, callback, page, limit, filter},
});

export const getVendorServicesByCategorySuccess = (data, categoryId) => ({
  type: TYPES.GET_VENDOR_SERVICES_BY_CATEGORY_SUCCESS,
  data,
  categoryId,
});

export const getVendorServicesByCategoryFailed = error => ({
  type: TYPES.GET_VENDOR_SERVICES_BY_CATEGORY_FAILED,
  error,
});

export const getVendorUserDetails = (vendorUserId, callback) => ({
  type: TYPES.GET_VENDOR_USER_DETAILS,
  data: {vendorUserId, callback},
});

export const getVendorUserDetailsSuccess = data => ({
  type: TYPES.GET_VENDOR_USER_DETAILS_SUCCESS,
  data,
});

export const getVendorUserDetailsFailed = error => ({
  type: TYPES.GET_VENDOR_USER_DETAILS_FAILED,
  error,
});

export const saveVendorServices = (payload, callback) => ({
  type: TYPES.SAVE_VENDOR_SERVICES,
  data: {payload, callback},
});

export const saveVendorServicesSuccess = (data, payload) => ({
  type: TYPES.SAVE_VENDOR_SERVICES_SUCCESS,
  data,
  payload,
});

export const saveVendorServicesFailed = error => ({
  type: TYPES.SAVE_VENDOR_SERVICES_FAILED,
  error,
});

export const updateVendorService = (vendorServiceId, payload, callback) => ({
  type: TYPES.UPDATE_VENDOR_SERVICE,
  data: {vendorServiceId, payload, callback},
});

export const updateVendorServiceSuccess = (data, vendorServiceId, payload) => ({
  type: TYPES.UPDATE_VENDOR_SERVICE_SUCCESS,
  data,
  vendorServiceId,
  payload,
});

export const updateVendorServiceFailed = error => ({
  type: TYPES.UPDATE_VENDOR_SERVICE_FAILED,
  error,
});

export const resendOtpVendor = (payload, callback) => ({
  type: TYPES.RESEND_OTP_VENDOR,
  data: {payload, callback},
});

export const resendOtpVendorSuccess = data => ({
  type: TYPES.RESEND_OTP_VENDOR_SUCCESS,
  data,
});

export const resendOtpVendorFailed = error => ({
  type: TYPES.RESEND_OTP_VENDOR_FAILED,
  error,
});

export const loginVendor = (payload, callback, token) => ({
  type: TYPES.LOGIN_VENDOR,
  data: {payload, callback, token},
});

export const loginVendorSuccess = data => ({
  type: TYPES.LOGIN_VENDOR_SUCCESS,
  data,
});

export const loginVendorFailed = error => ({
  type: TYPES.LOGIN_VENDOR_FAILED,
  error,
});

export const getMyAvailability = callback => ({
  type: TYPES.GET_MY_AVAILABILITY,
  data: {callback},
});

export const getMyAvailabilitySuccess = data => ({
  type: TYPES.GET_MY_AVAILABILITY_SUCCESS,
  data,
});

export const getMyAvailabilityFailed = error => ({
  type: TYPES.GET_MY_AVAILABILITY_FAILED,
  error,
});

export const updateMyAvailability = (payload, callback) => ({
  type: TYPES.UPDATE_MY_AVAILABILITY,
  data: {payload, callback},
});

export const updateMyAvailabilitySuccess = (data, payload) => ({
  type: TYPES.UPDATE_MY_AVAILABILITY_SUCCESS,
  data,
  payload,
});

export const updateMyAvailabilityFailed = error => ({
  type: TYPES.UPDATE_MY_AVAILABILITY_FAILED,
  error,
});

export const logoutUser = () => ({
  type: TYPES.LOGOUT,
});

export const updateUserLocation = (userId, payload, callback) => ({
  type: TYPES.UPDATE_USER_LOCATION,
  data: {userId, payload, callback},
});

export const updateUserLocationSuccess = data => ({
  type: TYPES.UPDATE_USER_LOCATION_SUCCESS,
  data,
});

export const updateUserLocationFailed = error => ({
  type: TYPES.UPDATE_USER_LOCATION_FAILED,
  error,
});

export const saveCustomerAddress = (payload, callback) => ({
  type: TYPES.SAVE_CUSTOMER_ADDRESS,
  data: {payload, callback},
});

export const saveCustomerAddressSuccess = data => ({
  type: TYPES.SAVE_CUSTOMER_ADDRESS_SUCCESS,
  data,
});

export const saveCustomerAddressFailed = error => ({
  type: TYPES.SAVE_CUSTOMER_ADDRESS_FAILED,
  error,
});

export const updateCustomerAddress = (addressId, payload, callback) => ({
  type: TYPES.UPDATE_CUSTOMER_ADDRESS,
  data: {addressId, payload, callback},
});

export const updateCustomerAddressSuccess = data => ({
  type: TYPES.UPDATE_CUSTOMER_ADDRESS_SUCCESS,
  data,
});

export const updateCustomerAddressFailed = error => ({
  type: TYPES.UPDATE_CUSTOMER_ADDRESS_FAILED,
  error,
});

export const getCustomerAddresses = (userId, callback) => ({
  type: TYPES.GET_CUSTOMER_ADDRESSES,
  data: {userId, callback},
});

export const getCustomerAddressesSuccess = data => ({
  type: TYPES.GET_CUSTOMER_ADDRESSES_SUCCESS,
  data,
});

export const getCustomerAddressesFailed = error => ({
  type: TYPES.GET_CUSTOMER_ADDRESSES_FAILED,
  error,
});

export const deleteCustomerAddress = (addressId, callback) => ({
  type: TYPES.DELETE_CUSTOMER_ADDRESS,
  data: {addressId, callback},
});

export const deleteCustomerAddressSuccess = (data, addressId) => ({
  type: TYPES.DELETE_CUSTOMER_ADDRESS_SUCCESS,
  data,
  addressId,
});

export const deleteCustomerAddressFailed = error => ({
  type: TYPES.DELETE_CUSTOMER_ADDRESS_FAILED,
  error,
});

export const createBooking = (payload, callback) => ({
  type: TYPES.CREATE_BOOKING,
  data: {payload, callback},
});

export const createBookingSuccess = data => ({
  type: TYPES.CREATE_BOOKING_SUCCESS,
  data,
});

export const createBookingFailed = error => ({
  type: TYPES.CREATE_BOOKING_FAILED,
  error,
});

export const getBookingById = (bookingId, callback) => ({
  type: TYPES.GET_BOOKING_BY_ID,
  data: {bookingId, callback},
});

export const getBookingByIdSuccess = data => ({
  type: TYPES.GET_BOOKING_BY_ID_SUCCESS,
  data,
});

export const getBookingByIdFailed = error => ({
  type: TYPES.GET_BOOKING_BY_ID_FAILED,
  error,
});

export const updateBookingAddress = (bookingId, payload, callback) => ({
  type: TYPES.UPDATE_BOOKING_ADDRESS,
  data: {bookingId, payload, callback},
});

export const updateBookingAddressSuccess = data => ({
  type: TYPES.UPDATE_BOOKING_ADDRESS_SUCCESS,
  data,
});

export const updateBookingAddressFailed = error => ({
  type: TYPES.UPDATE_BOOKING_ADDRESS_FAILED,
  error,
});

export const getVendorBookings = (vendorId, status, callback) => ({
  type: TYPES.GET_VENDOR_BOOKINGS,
  data: {vendorId, status, callback},
});

export const getVendorBookingsSuccess = (data, status) => ({
  type: TYPES.GET_VENDOR_BOOKINGS_SUCCESS,
  payload: {data, status},
});

export const getVendorBookingsFailed = error => ({
  type: TYPES.GET_VENDOR_BOOKINGS_FAILED,
  error,
});

export const acceptVendorBooking = (bookingId, callback) => ({
  type: TYPES.ACCEPT_VENDOR_BOOKING,
  data: {bookingId, callback},
});

export const acceptVendorBookingSuccess = data => ({
  type: TYPES.ACCEPT_VENDOR_BOOKING_SUCCESS,
  data,
});

export const acceptVendorBookingFailed = error => ({
  type: TYPES.ACCEPT_VENDOR_BOOKING_FAILED,
  error,
});

export const cancelVendorBooking = (bookingId, cancelReason, callback) => ({
  type: TYPES.CANCEL_VENDOR_BOOKING,
  data: {bookingId, cancelReason, callback},
});

export const cancelVendorBookingSuccess = data => ({
  type: TYPES.CANCEL_VENDOR_BOOKING_SUCCESS,
  data,
});

export const cancelVendorBookingFailed = error => ({
  type: TYPES.CANCEL_VENDOR_BOOKING_FAILED,
  error,
});

export const vendorSendOtp = (bookingId, callback) => ({
  type: TYPES.VENDOR_SEND_OTP,
  data: {bookingId, callback},
});

export const vendorSendOtpSuccess = data => ({
  type: TYPES.VENDOR_SEND_OTP_SUCCESS,
  data,
});

export const vendorSendOtpFailed = error => ({
  type: TYPES.VENDOR_SEND_OTP_FAILED,
  error,
});

export const vendorResendOtp = (bookingId, callback) => ({
  type: TYPES.VENDOR_RESEND_OTP,
  data: {bookingId, callback},
});

export const vendorResendOtpSuccess = data => ({
  type: TYPES.VENDOR_RESEND_OTP_SUCCESS,
  data,
});

export const vendorResendOtpFailed = error => ({
  type: TYPES.VENDOR_RESEND_OTP_FAILED,
  error,
});

export const vendorVerifyOtp = (bookingId, otp, callback) => ({
  type: TYPES.VENDOR_VERIFY_OTP,
  data: {bookingId, otp, callback},
});

export const vendorVerifyOtpSuccess = data => ({
  type: TYPES.VENDOR_VERIFY_OTP_SUCCESS,
  data,
});

export const vendorVerifyOtpFailed = error => ({
  type: TYPES.VENDOR_VERIFY_OTP_FAILED,
  error,
});

export const getCustomerBookings = (status, p2, p3, p4) => {
  let page = 1;
  let limit = 10;
  let callback;

  if (typeof p2 === 'function') {
    callback = p2;
  } else if (typeof p2 === 'number' || (typeof p2 === 'string' && !isNaN(p2))) {
    page = Number(p2) || 1;
    if (typeof p3 === 'function') {
      callback = p3;
    } else if (
      typeof p3 === 'number' ||
      (typeof p3 === 'string' && !isNaN(p3))
    ) {
      limit = Number(p3) || 10;
      if (typeof p4 === 'function') {
        callback = p4;
      }
    }
  }

  return {
    type: TYPES.GET_CUSTOMER_BOOKINGS,
    data: {
      status: status || 'accepted',
      page,
      limit,
      callback,
    },
  };
};

export const getCustomerBookingsSuccess = (data, status, page = 1) => ({
  type: TYPES.GET_CUSTOMER_BOOKINGS_SUCCESS,
  payload: {data, status, page},
});

export const getCustomerBookingsFailed = error => ({
  type: TYPES.GET_CUSTOMER_BOOKINGS_FAILED,
  error,
});

export const cancelCustomerBooking = (bookingId, payload, callback) => ({
  type: TYPES.CANCEL_CUSTOMER_BOOKING,
  data: {bookingId, payload, callback},
});

export const cancelCustomerBookingSuccess = data => ({
  type: TYPES.CANCEL_CUSTOMER_BOOKING_SUCCESS,
  data,
});

export const cancelCustomerBookingFailed = error => ({
  type: TYPES.CANCEL_CUSTOMER_BOOKING_FAILED,
  error,
});

export const createCustomerReview = (payload, callback) => ({
  type: TYPES.CREATE_CUSTOMER_REVIEW,
  data: {payload, callback},
});

export const createCustomerReviewSuccess = data => ({
  type: TYPES.CREATE_CUSTOMER_REVIEW_SUCCESS,
  data,
});

export const createCustomerReviewFailed = error => ({
  type: TYPES.CREATE_CUSTOMER_REVIEW_FAILED,
  error,
});

export const uploadProfilePic = (payload, callback) => ({
  type: TYPES.UPLOAD_PROFILE_PIC,
  data: {payload, callback},
});

export const uploadProfilePicSuccess = (data, payload) => ({
  type: TYPES.UPLOAD_PROFILE_PIC_SUCCESS,
  data,
  payload,
});

export const uploadProfilePicFailed = error => ({
  type: TYPES.UPLOAD_PROFILE_PIC_FAILED,
  error,
});

export const getVendorPaginatedReviews = (p1, p2, p3) => {
  let page = 1;
  let limit = 10;
  let callback;

  if (typeof p1 === 'function') {
    callback = p1;
  } else if (typeof p1 === 'number' || (typeof p1 === 'string' && !isNaN(p1))) {
    page = Number(p1) || 1;
    if (typeof p2 === 'function') {
      callback = p2;
    } else if (
      typeof p2 === 'number' ||
      (typeof p2 === 'string' && !isNaN(p2))
    ) {
      limit = Number(p2) || 10;
      if (typeof p3 === 'function') {
        callback = p3;
      }
    }
  }

  return {
    type: TYPES.GET_VENDOR_PAGINATED_REVIEWS,
    data: {
      page,
      limit,
      callback,
    },
  };
};

export const getVendorPaginatedReviewsSuccess = (data, page = 1) => ({
  type: TYPES.GET_VENDOR_PAGINATED_REVIEWS_SUCCESS,
  payload: {data, page},
});

export const getVendorPaginatedReviewsFailed = error => ({
  type: TYPES.GET_VENDOR_PAGINATED_REVIEWS_FAILED,
  error,
});

export const replyVendorReview = (reviewId, payload, callback) => ({
  type: TYPES.REPLY_VENDOR_REVIEW,
  data: {reviewId, payload, callback},
});

export const replyVendorReviewSuccess = (data, reviewId) => ({
  type: TYPES.REPLY_VENDOR_REVIEW_SUCCESS,
  payload: {data, reviewId},
});

export const replyVendorReviewFailed = error => ({
  type: TYPES.REPLY_VENDOR_REVIEW_FAILED,
  error,
});

export const getCustomerReviews = (p1, p2, p3) => {
  let page = 1;
  let limit = 10;
  let callback;

  if (typeof p1 === 'function') {
    callback = p1;
  } else if (typeof p1 === 'number' || (typeof p1 === 'string' && !isNaN(p1))) {
    page = Number(p1) || 1;
    if (typeof p2 === 'function') {
      callback = p2;
    } else if (
      typeof p2 === 'number' ||
      (typeof p2 === 'string' && !isNaN(p2))
    ) {
      limit = Number(p2) || 10;
      if (typeof p3 === 'function') {
        callback = p3;
      }
    }
  }

  return {
    type: TYPES.GET_CUSTOMER_REVIEWS,
    data: {
      page,
      limit,
      callback,
    },
  };
};

export const getCustomerReviewsSuccess = (data, page = 1) => ({
  type: TYPES.GET_CUSTOMER_REVIEWS_SUCCESS,
  payload: {data, page},
});

export const getCustomerReviewsFailed = error => ({
  type: TYPES.GET_CUSTOMER_REVIEWS_FAILED,
  error,
});

export const updateCustomerReview = (reviewId, payload, callback) => ({
  type: TYPES.UPDATE_CUSTOMER_REVIEW,
  data: {reviewId, payload, callback},
});

export const updateCustomerReviewSuccess = (data, reviewId) => ({
  type: TYPES.UPDATE_CUSTOMER_REVIEW_SUCCESS,
  payload: {data, reviewId},
});

export const updateCustomerReviewFailed = error => ({
  type: TYPES.UPDATE_CUSTOMER_REVIEW_FAILED,
  error,
});

export const deleteCustomerReview = (reviewId, callback) => ({
  type: TYPES.DELETE_CUSTOMER_REVIEW,
  data: {reviewId, callback},
});

export const deleteCustomerReviewSuccess = (data, reviewId) => ({
  type: TYPES.DELETE_CUSTOMER_REVIEW_SUCCESS,
  payload: {data, reviewId},
});

export const deleteCustomerReviewFailed = error => ({
  type: TYPES.DELETE_CUSTOMER_REVIEW_FAILED,
  error,
});

export const deleteVendorReviewReply = (reviewId, callback) => ({
  type: TYPES.DELETE_VENDOR_REVIEW_REPLY,
  data: {reviewId, callback},
});

export const deleteVendorReviewReplySuccess = (data, reviewId) => ({
  type: TYPES.DELETE_VENDOR_REVIEW_REPLY_SUCCESS,
  payload: {data, reviewId},
});

export const deleteVendorReviewReplyFailed = error => ({
  type: TYPES.DELETE_VENDOR_REVIEW_REPLY_FAILED,
  error,
});

export const toggleFavoriteVendor = (payload, callback) => ({
  type: TYPES.TOGGLE_FAVORITE_VENDOR,
  data: {payload, callback},
});

export const toggleFavoriteVendorSuccess = (data, payload) => ({
  type: TYPES.TOGGLE_FAVORITE_VENDOR_SUCCESS,
  data,
  payload,
});

export const toggleFavoriteVendorFailed = error => ({
  type: TYPES.TOGGLE_FAVORITE_VENDOR_FAILED,
  error,
});

export const getFavoriteVendors = callback => ({
  type: TYPES.GET_FAVORITE_VENDORS,
  data: {callback},
});

export const getFavoriteVendorsSuccess = data => ({
  type: TYPES.GET_FAVORITE_VENDORS_SUCCESS,
  data,
});

export const getFavoriteVendorsFailed = error => ({
  type: TYPES.GET_FAVORITE_VENDORS_FAILED,
  error,
});

export const deleteFavoriteVendor = (vendorId, callback) => ({
  type: TYPES.DELETE_FAVORITE_VENDOR,
  data: {vendorId, callback},
});

export const deleteFavoriteVendorSuccess = (data, vendorId) => ({
  type: TYPES.DELETE_FAVORITE_VENDOR_SUCCESS,
  data,
  vendorId,
});

export const deleteFavoriteVendorFailed = error => ({
  type: TYPES.DELETE_FAVORITE_VENDOR_FAILED,
  error,
});

export const deleteAccount = (payload, callback) => {
  if (typeof payload === 'function' && !callback) {
    callback = payload;
    payload = {};
  }
  return {
    type: TYPES.DELETE_ACCOUNT,
    data: {payload, callback},
  };
};

export const deleteAccountSuccess = data => ({
  type: TYPES.DELETE_ACCOUNT_SUCCESS,
  data,
});

export const deleteAccountFailed = error => ({
  type: TYPES.DELETE_ACCOUNT_FAILED,
  error,
});

export const getNotificationSettings = callback => ({
  type: TYPES.GET_NOTIFICATION_SETTINGS,
  data: {callback},
});

export const getNotificationSettingsSuccess = data => ({
  type: TYPES.GET_NOTIFICATION_SETTINGS_SUCCESS,
  data,
});

export const getNotificationSettingsFailed = error => ({
  type: TYPES.GET_NOTIFICATION_SETTINGS_FAILED,
  error,
});

export const updateNotificationSettings = (payload, callback) => ({
  type: TYPES.UPDATE_NOTIFICATION_SETTINGS,
  data: {payload, callback},
});

export const updateNotificationSettingsSuccess = data => ({
  type: TYPES.UPDATE_NOTIFICATION_SETTINGS_SUCCESS,
  data,
});

export const updateNotificationSettingsFailed = error => ({
  type: TYPES.UPDATE_NOTIFICATION_SETTINGS_FAILED,
  error,
});
