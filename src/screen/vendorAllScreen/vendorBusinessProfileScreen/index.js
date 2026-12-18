import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {launchImageLibrary} from 'react-native-image-picker';
import RBSheet from 'react-native-raw-bottom-sheet';
import Toast from 'react-native-toast-message';
import {colors} from '../../../utils/colors';
import {fontFamily, fontSize, hp, wp} from '../../../utils/helpers';
import {icons} from '../../../assets';
import {customerAuth, s3Api} from '../../../apis';
import {
  getVendorUserDetails,
  saveBusinessAddress,
  updateBusinessAddress,
  updateVendorProfile,
} from '../../../actions/customerAuthActions';
import BorderShowLabelTextInputComponent from '../../../components/borderShowLabelTextInputComponent';

const COUNTRY_CODE_ID = '6a420c2f668100ad2212e8ea';

const extractPicUrl = val => {
  if (!val) {
    return null;
  }
  if (typeof val === 'string' && val.trim().length > 0) {
    const trimmed = val.trim();
    if (
      trimmed === '[object Object]' ||
      trimmed === 'null' ||
      trimmed === 'undefined'
    ) {
      return null;
    }
    if (
      trimmed.startsWith('file://') ||
      trimmed.startsWith('content://') ||
      trimmed.startsWith('ph://') ||
      trimmed.startsWith('assets-library://')
    ) {
      return trimmed;
    }
    if (trimmed.startsWith('http://')) {
      return trimmed.replace('http://', 'https://');
    }
    if (trimmed.startsWith('https://')) {
      return trimmed;
    }
    if (
      !trimmed.startsWith('http') &&
      !trimmed.startsWith('/') &&
      trimmed.includes('.')
    ) {
      return `https://trendigo-s3.s3.amazonaws.com/${trimmed}`;
    }
    return trimmed;
  }
  if (Array.isArray(val) && val.length > 0) {
    return extractPicUrl(val[0]);
  }
  if (typeof val === 'object' && val !== null) {
    return (
      extractPicUrl(val.url) ||
      extractPicUrl(val.location) ||
      extractPicUrl(val.fileUrl) ||
      extractPicUrl(val.uri) ||
      extractPicUrl(val.s3Url) ||
      extractPicUrl(val.publicUrl) ||
      extractPicUrl(val.profilePic) ||
      extractPicUrl(val.profileImage) ||
      null
    );
  }
  return null;
};

const formatPhoneDisplay = raw => {
  if (!raw) {
    return 'Not added';
  }
  const str = String(raw).trim();
  if (!str) {
    return 'Not added';
  }
  const digits = str.replace(/\D/g, '');
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return str.startsWith('+') ? str : `+91 ${str}`;
};

const VendorBusinessProfileScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const {user, vendorUserDetails} = useSelector(state => state.auth || {});

  const reduxUser =
    user?.user || user?.data?.user || user?.vendorUser || user || {};

  const vendorUserId =
    reduxUser?._id ||
    reduxUser?.id ||
    user?._id ||
    user?.id ||
    user?.user?._id ||
    user?.user?.id;

  const apiData = vendorUserDetails?.data || vendorUserDetails || {};
  const vendorUserObj = apiData?.vendorUser || apiData || {};
  const nestedUserObj =
    (typeof vendorUserObj?.userId === 'object' && vendorUserObj.userId) ||
    apiData?.userId ||
    {};
  const addrCandidates = [
    apiData?.businessAddress,
    vendorUserObj?.businessAddress,
    reduxUser?.businessAddress,
    user?.businessAddress,
    reduxUser,
    user?.vendorUser,
    user,
    vendorUserObj,
    apiData,
    nestedUserObj,
  ];
  const businessAddrObj =
    addrCandidates.find(
      c =>
        (typeof c === 'string' && c.trim().length > 0) ||
        (c &&
          typeof c === 'object' &&
          (c.addressLine1 || c.city || c.state || c.pinCode || c.fullAddress)),
    ) || {};

  const businessAddressId =
    apiData?.businessAddress?._id ||
    apiData?.businessAddress?.id ||
    vendorUserObj?.businessAddress?._id ||
    vendorUserObj?.businessAddress?.id ||
    reduxUser?.businessAddress?._id ||
    reduxUser?.businessAddress?.id ||
    user?.businessAddress?._id ||
    user?.businessAddress?.id ||
    apiData?.businessAddressId ||
    vendorUserObj?.businessAddressId ||
    reduxUser?.businessAddressId ||
    user?.businessAddressId ||
    ((user?.addressLine1 || user?.pinCode) &&
    (user?._id || user?.id) &&
    (user?._id || user?.id) !== vendorUserId
      ? user?._id || user?.id
      : null);

  const [localProfileImage, setLocalProfileImage] = useState(null);
  const [asyncImage, setAsyncImage] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Edit Basic Info Sheet State
  const editBasicSheetRef = useRef(null);
  const [editName, setEditName] = useState('');
  const [editBusinessName, setEditBusinessName] = useState('');
  const [editGstNumber, setEditGstNumber] = useState('');
  const [savingBasic, setSavingBasic] = useState(false);

  // Edit Address Sheet State
  const editAddressSheetRef = useRef(null);
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [savingAddress, setSavingAddress] = useState(false);

  // Change Contact / Email Sheet State
  const changeContactSheetRef = useRef(null);
  const [changeMode, setChangeMode] = useState('mobile'); // 'mobile' | 'email'
  const [newContactValue, setNewContactValue] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const otpInputRef = useRef(null);

  useFocusEffect(
    useCallback(() => {
      if (vendorUserId) {
        dispatch(getVendorUserDetails(vendorUserId));
      }
    }, [vendorUserId, dispatch]),
  );

  useEffect(() => {
    const loadStoragePic = async () => {
      try {
        const storedPic = await AsyncStorage.getItem('VENDOR_PROFILE_PIC');
        if (storedPic) {
          const extracted = extractPicUrl(storedPic);
          if (extracted) {
            setAsyncImage(extracted);
            return;
          }
        }
        const storedUser = await AsyncStorage.getItem('USER');
        if (storedUser) {
          const parsed = JSON.parse(storedUser);
          const pic = extractPicUrl(
            parsed?.profilePic ||
              parsed?.profileImage ||
              parsed?.userProfilePic ||
              parsed?.vendorUser?.profilePic ||
              parsed?.vendorUser?.profileImage,
          );
          if (pic) {
            setAsyncImage(pic);
          }
        }
      } catch (err) {}
    };
    loadStoragePic();
  }, []);

  const getToken = async () => {
    let token = await AsyncStorage.getItem('token');
    if (typeof token === 'object' && token !== null) {
      token = token.token || token.accessToken;
    }
    if (!token || token === '[object Object]') {
      let rawToken =
        user?.token ||
        user?.accessToken ||
        user?.data?.token ||
        user?.data?.accessToken ||
        user?.tokens?.access?.token ||
        user?.tokens?.access ||
        user?.data?.tokens?.access?.token ||
        user?.data?.tokens?.access ||
        user?.user?.token ||
        user?.data?.user?.token;

      if (typeof rawToken === 'object' && rawToken !== null) {
        rawToken = rawToken.token || rawToken.accessToken;
      }
      token = typeof rawToken === 'string' ? rawToken : null;
    }
    return token || '';
  };

  const displayProfileImageUri =
    extractPicUrl(localProfileImage) ||
    extractPicUrl(asyncImage) ||
    extractPicUrl(reduxUser?.profilePic) ||
    extractPicUrl(reduxUser?.profileImage) ||
    extractPicUrl(reduxUser?.userProfilePic) ||
    extractPicUrl(reduxUser?.profile_pic) ||
    extractPicUrl(reduxUser?.profile_image) ||
    extractPicUrl(user?.profilePic) ||
    extractPicUrl(user?.profileImage) ||
    extractPicUrl(user?.userProfilePic) ||
    extractPicUrl(vendorUserObj?.profilePic) ||
    extractPicUrl(vendorUserObj?.profileImage) ||
    extractPicUrl(vendorUserObj?.userProfilePic) ||
    extractPicUrl(nestedUserObj?.profilePic) ||
    extractPicUrl(nestedUserObj?.profileImage) ||
    extractPicUrl(apiData?.profilePic) ||
    extractPicUrl(apiData?.profileImage) ||
    extractPicUrl(apiData?.userProfilePic) ||
    null;

  const displayName =
    reduxUser?.name ||
    reduxUser?.fullName ||
    user?.name ||
    user?.fullName ||
    nestedUserObj?.name ||
    nestedUserObj?.fullName ||
    vendorUserObj?.name ||
    vendorUserObj?.fullName ||
    '';

  const displayBusinessName =
    reduxUser?.businessName ||
    reduxUser?.business_name ||
    user?.businessName ||
    vendorUserObj?.businessName ||
    vendorUserObj?.business_name ||
    apiData?.businessName ||
    '';

  const displayGstNumber =
    reduxUser?.gstNumber ||
    reduxUser?.gstin ||
    user?.gstNumber ||
    user?.gstin ||
    vendorUserObj?.gstNumber ||
    vendorUserObj?.gstin ||
    apiData?.gstNumber ||
    apiData?.gstin ||
    '';

  const formatAddressText = () => {
    if (typeof businessAddrObj === 'string' && businessAddrObj.trim()) {
      return businessAddrObj.trim();
    }
    if (businessAddrObj && typeof businessAddrObj === 'object') {
      if (
        typeof businessAddrObj.fullAddress === 'string' &&
        businessAddrObj.fullAddress.trim()
      ) {
        return businessAddrObj.fullAddress.trim();
      }
      const parts = [
        businessAddrObj.addressLine1,
        businessAddrObj.addressLine2,
        businessAddrObj.city,
        businessAddrObj.state && businessAddrObj.pinCode
          ? `${businessAddrObj.state} ${businessAddrObj.pinCode}`
          : businessAddrObj.state || businessAddrObj.pinCode,
        businessAddrObj.country,
      ].filter(p => typeof p === 'string' && p.trim() !== '');
      if (parts.length > 0) {
        return parts.join(', ');
      }
    }
    if (typeof reduxUser?.address === 'string' && reduxUser.address.trim()) {
      return reduxUser.address.trim();
    }
    return 'Not added';
  };

  const displayAddress = formatAddressText();

  const rawMobile =
    reduxUser?.mobileNumber ||
    reduxUser?.mobile ||
    user?.mobileNumber ||
    nestedUserObj?.mobileNumber ||
    vendorUserObj?.mobileNumber ||
    '';

  const displayEmail =
    reduxUser?.email ||
    user?.email ||
    nestedUserObj?.email ||
    vendorUserObj?.email ||
    '';

  const handlePickPhoto = () => {
    launchImageLibrary({mediaType: 'photo', quality: 1}, async response => {
      if (response.didCancel) {
        return;
      }
      if (response.errorCode) {
        Alert.alert('Error', response.errorMessage || 'Failed to select image');
        return;
      }
      const asset = response.assets?.[0];
      if (!asset?.uri) {
        return;
      }

      const selectedUri = asset.uri;
      const fileName = asset.fileName || `vendor-avatar-${Date.now()}.jpg`;
      const contentType = asset.type || 'image/jpeg';

      setLocalProfileImage(selectedUri);
      setUploadingImage(true);

      try {
        const token = await getToken();
        const s3Payload = {
          key: fileName,
          contentType,
          profileType: 'profileImage',
          isProfilePic: true,
          caption: 'Vendor Profile Picture',
        };

        const apiRes = await s3Api.getProfilePicUploadUrl(s3Payload, token);
        const resData = apiRes?.data?.data || apiRes?.data || {};

        const presignedUploadUrl =
          resData.uploadUrl ||
          resData.upload_url ||
          resData.presignedUrl ||
          resData.putUrl ||
          (typeof resData.url === 'string' &&
          resData.url.includes('X-Amz-Algorithm')
            ? resData.url
            : null);

        let displayUrl =
          resData.fileUrl ||
          resData.downloadUrl ||
          resData.publicUrl ||
          resData.imageUrl ||
          resData.location ||
          resData.s3Url;

        if (presignedUploadUrl) {
          const imageBlobRes = await fetch(selectedUri);
          const blob = await imageBlobRes.blob();

          let s3UploadRes = await fetch(presignedUploadUrl, {
            method: 'PUT',
            headers: {'Content-Type': contentType},
            body: blob,
          });

          if (!s3UploadRes.ok && s3UploadRes.status === 403) {
            s3UploadRes = await fetch(presignedUploadUrl, {
              method: 'PUT',
              headers: {
                'Content-Type': contentType,
                'x-amz-acl': 'public-read',
              },
              body: blob,
            });
          }

          if (!s3UploadRes.ok) {
            throw new Error(
              `S3 PUT upload failed with status ${s3UploadRes.status}`,
            );
          }
        }

        if (!displayUrl) {
          if (resData.key) {
            displayUrl = resData.key.startsWith('http')
              ? resData.key
              : `https://trendigo-s3.s3.amazonaws.com/${resData.key}`;
          } else if (presignedUploadUrl) {
            displayUrl = presignedUploadUrl.split('?')[0];
          } else {
            displayUrl = selectedUri;
          }
        }

        try {
          await AsyncStorage.setItem('VENDOR_PROFILE_PIC', displayUrl);
          const storedUserStr = await AsyncStorage.getItem('USER');
          if (storedUserStr) {
            const storedUser = JSON.parse(storedUserStr);
            const updatedStoredUser = {
              ...storedUser,
              profileImage: displayUrl,
              profilePic: displayUrl,
              userProfilePic: displayUrl,
              vendorUser: {
                ...(storedUser.vendorUser || {}),
                profileImage: displayUrl,
                profilePic: displayUrl,
              },
            };
            await AsyncStorage.setItem(
              'USER',
              JSON.stringify(updatedStoredUser),
            );
          }
        } catch (e) {}

        setAsyncImage(displayUrl);

        dispatch(
          updateVendorProfile(
            {profilePic: displayUrl, profileImage: displayUrl},
            err => {
              setUploadingImage(false);
              if (err) {
                Alert.alert(
                  'Upload Failed',
                  err?.message || 'Could not update profile picture.',
                );
              } else {
                if (vendorUserId) {
                  dispatch(getVendorUserDetails(vendorUserId));
                }
                Toast.show({
                  type: 'success',
                  text1: 'Profile photo updated',
                });
              }
            },
          ),
        );
      } catch (uploadError) {
        setUploadingImage(false);
        Alert.alert(
          'Upload Error',
          uploadError?.message || 'Failed to upload image',
        );
      }
    });
  };

  const openEditBasicSheet = () => {
    setEditName(displayName);
    setEditBusinessName(displayBusinessName);
    setEditGstNumber(displayGstNumber);
    editBasicSheetRef.current?.open();
  };

  const handleSaveBasicInfo = () => {
    if (!editName.trim()) {
      Alert.alert('Required Field', 'Please enter your name.');
      return;
    }

    const payload = {
      name: editName.trim(),
    };

    setSavingBasic(true);
    dispatch(
      updateVendorProfile(payload, err => {
        setSavingBasic(false);
        if (err) {
          Alert.alert(
            'Update Failed',
            err?.message || err?.msg || 'Could not update business profile.',
          );
        } else {
          editBasicSheetRef.current?.close();
          if (vendorUserId) {
            dispatch(getVendorUserDetails(vendorUserId));
          }
          Toast.show({
            type: 'success',
            text1: 'Business profile updated',
          });
        }
      }),
    );
  };

  const openEditAddressSheet = () => {
    const addr =
      businessAddrObj && typeof businessAddrObj === 'object'
        ? businessAddrObj
        : {};
    setAddressLine1(addr.addressLine1 || '');
    setAddressLine2(addr.addressLine2 || '');
    setCity(addr.city || '');
    setStateName(addr.state || '');
    setPinCode(
      addr.pinCode
        ? String(addr.pinCode)
            .replace(/[^0-9]/g, '')
            .slice(0, 6)
        : '',
    );
    editAddressSheetRef.current?.open();
  };

  const handleSaveAddress = () => {
    if (!addressLine1.trim()) {
      Alert.alert('Required Field', 'Please enter Address Line 1.');
      return;
    }
    if (!city.trim()) {
      Alert.alert('Required Field', 'Please enter City.');
      return;
    }
    if (!stateName.trim()) {
      Alert.alert('Required Field', 'Please enter State.');
      return;
    }
    if (pinCode.trim().length !== 6) {
      Alert.alert('Invalid Pin Code', 'Please enter a valid 6-digit Pin Code.');
      return;
    }

    const payload = {
      addressLine1: addressLine1.trim(),
      addressLine2: addressLine2.trim(),
      city: city.trim(),
      state: stateName.trim(),
      pinCode: pinCode.trim(),
    };

    const onAddressSaveComplete = err => {
      setSavingAddress(false);
      if (err) {
        Alert.alert(
          'Save Failed',
          err?.message || err?.msg || 'Could not update business address.',
        );
      } else {
        editAddressSheetRef.current?.close();
        if (vendorUserId) {
          dispatch(getVendorUserDetails(vendorUserId));
        }
        Toast.show({
          type: 'success',
          text1: 'Business address updated',
        });
      }
    };

    setSavingAddress(true);
    if (businessAddressId) {
      dispatch(
        updateBusinessAddress(
          businessAddressId,
          payload,
          onAddressSaveComplete,
        ),
      );
    } else {
      dispatch(saveBusinessAddress(payload, onAddressSaveComplete));
    }
  };

  const openChangeContactSheet = mode => {
    setChangeMode(mode);
    setNewContactValue(
      mode === 'mobile'
        ? rawMobile
          ? String(rawMobile).replace(/\D/g, '').slice(-10)
          : ''
        : displayEmail,
    );
    setOtpStep(false);
    setOtpValue('');
    changeContactSheetRef.current?.open();
  };

  const handleSendContactOtp = () => {
    if (changeMode === 'mobile') {
      const cleanNumber = newContactValue.replace(/\D/g, '');
      if (cleanNumber.length !== 10) {
        Alert.alert(
          'Invalid Number',
          'Please enter a valid 10-digit mobile number.',
        );
        return;
      }
      setSendingOtp(true);
      const payload = {
        mobileNumber: cleanNumber,
        countryCodeId: COUNTRY_CODE_ID,
        ...(displayName ? {name: displayName} : {}),
      };
      dispatch(
        updateVendorProfile(payload, err => {
          setSendingOtp(false);
          if (err) {
            Alert.alert(
              'Error',
              err?.message || err?.msg || 'Failed to send OTP.',
            );
          } else {
            setOtpStep(true);
            setOtpValue('');
            setTimeout(() => otpInputRef.current?.focus(), 300);
          }
        }),
      );
    } else {
      const trimmedEmail = newContactValue.trim();
      if (!trimmedEmail || !trimmedEmail.includes('@')) {
        Alert.alert('Invalid Email', 'Please enter a valid email address.');
        return;
      }
      setSendingOtp(true);
      const payload = {
        email: trimmedEmail,
        ...(displayName ? {name: displayName} : {}),
      };
      dispatch(
        updateVendorProfile(payload, err => {
          setSendingOtp(false);
          if (err) {
            Alert.alert(
              'Error',
              err?.message || err?.msg || 'Failed to send OTP.',
            );
          } else {
            setOtpStep(true);
            setOtpValue('');
            setTimeout(() => otpInputRef.current?.focus(), 300);
          }
        }),
      );
    }
  };

  const handleVerifyContactOtp = async () => {
    if (otpValue.length !== 4) {
      Alert.alert('Invalid OTP', 'Please enter the 4-digit OTP.');
      return;
    }
    setVerifyingOtp(true);
    try {
      const token = await getToken();
      await customerAuth.verifyUpdateOtp(
        {otp: otpValue, type: changeMode},
        token,
      );
      setVerifyingOtp(false);
      changeContactSheetRef.current?.close();
      if (vendorUserId) {
        dispatch(getVendorUserDetails(vendorUserId));
      }
      Toast.show({
        type: 'success',
        text1:
          changeMode === 'mobile'
            ? 'Contact number updated'
            : 'Email address updated',
      });
    } catch (error) {
      setVerifyingOtp(false);
      const errorMsg =
        error?.response?.data?.message ||
        error?.response?.data?.msg ||
        error?.message ||
        'OTP verification failed.';
      Alert.alert('Verification Failed', errorMsg);
    }
  };

  const isBasicFieldsEmpty = !editName.trim();
  const isBasicSaveDisabled = savingBasic || isBasicFieldsEmpty;
  const basicSaveBg = savingBasic
    ? '#A97FE9'
    : isBasicFieldsEmpty
    ? '#C4B0E8'
    : colors.primaryColor;

  const isAddressFieldsEmpty =
    !addressLine1.trim() ||
    !city.trim() ||
    !stateName.trim() ||
    pinCode.trim().length !== 6;
  const isAddressSaveDisabled = savingAddress || isAddressFieldsEmpty;
  const addressSaveBg = savingAddress
    ? '#A97FE9'
    : isAddressFieldsEmpty
    ? '#C4B0E8'
    : colors.primaryColor;

  const isContactInputInvalid =
    changeMode === 'mobile'
      ? newContactValue.replace(/\D/g, '').length !== 10
      : !newContactValue.trim() || !newContactValue.includes('@');
  const isSendOtpDisabled = sendingOtp || isContactInputInvalid;
  const sendOtpBg = sendingOtp
    ? '#A97FE9'
    : isContactInputInvalid
    ? '#C4B0E8'
    : colors.primaryColor;

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      {/* HEADER */}
      <View
        style={{
          height: hp(54),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottomWidth: 1,
          borderBottomColor: '#F0F0F0',
        }}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
          style={{
            position: 'absolute',
            left: 0,
            width: wp(54),
            height: '100%',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Image
            source={icons.back_Arrow_Icon}
            style={{
              width: hp(15),
              height: hp(15),
              resizeMode: 'contain',
              tintColor: colors.pureBlack,
            }}
          />
        </TouchableOpacity>

        <Text
          style={{
            color: colors.pureBlack,
            fontSize: fontSize(15),
            fontFamily: fontFamily.poppins500,
          }}>
          Business Profile
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(40)}}>
        {/* PROFILE / STORE AVATAR */}
        <View
          style={{
            alignSelf: 'center',
            marginTop: hp(28),
            marginBottom: hp(28),
            position: 'relative',
          }}>
          <TouchableOpacity
            activeOpacity={0.85}
            disabled={uploadingImage}
            onPress={handlePickPhoto}
            style={{
              width: hp(106),
              height: hp(106),
              borderRadius: hp(53),
              borderWidth: displayProfileImageUri ? 1 : 0,
              borderColor: displayProfileImageUri ? '#333333' : 'transparent',
              backgroundColor: '#F2F2F2',
              overflow: 'hidden',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            {uploadingImage ? (
              <ActivityIndicator size="large" color={colors.primaryColor} />
            ) : displayProfileImageUri ? (
              <Image
                key={displayProfileImageUri}
                source={{uri: displayProfileImageUri}}
                style={{width: '100%', height: '100%'}}
                resizeMode="cover"
              />
            ) : (
              <Image
                source={icons.camera_Icon}
                style={{width: wp(28), height: hp(26), resizeMode: 'contain'}}
              />
            )}
          </TouchableOpacity>

          {Boolean(displayProfileImageUri) && (
            <TouchableOpacity
              activeOpacity={0.85}
              disabled={uploadingImage}
              onPress={handlePickPhoto}
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: hp(32),
                height: hp(32),
                borderRadius: hp(16),
                backgroundColor: colors.primaryColor,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Image
                source={icons.edit_Icon}
                style={{
                  width: hp(14),
                  height: hp(14),
                  resizeMode: 'contain',
                  tintColor: colors.white,
                }}
              />
            </TouchableOpacity>
          )}
        </View>

        <View style={{paddingHorizontal: wp(20)}}>
          {/* BASIC INFO SECTION */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
            }}>
            <View style={{flex: 1, paddingRight: wp(12)}}>
              <Text
                style={{
                  color: '#8E8E93',
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins400,
                }}>
                Your Name
              </Text>
              <Text
                style={{
                  color: colors.pureBlack,
                  fontSize: fontSize(15),
                  fontFamily: fontFamily.poppins400,
                  marginTop: hp(2),
                }}>
                {displayName || 'Not added'}
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={openEditBasicSheet}
              hitSlop={{top: 8, bottom: 8, left: 10, right: 10}}>
              <Text
                style={{
                  color: colors.pureBlack,
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins600,
                  letterSpacing: 0.3,
                }}>
                EDIT
              </Text>
            </TouchableOpacity>
          </View>

          <View style={{marginTop: hp(18)}}>
            <Text
              style={{
                color: '#8E8E93',
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
              }}>
              Business Name
            </Text>
            <Text
              style={{
                color: colors.pureBlack,
                fontSize: fontSize(15),
                fontFamily: fontFamily.poppins400,
                marginTop: hp(2),
              }}>
              {displayBusinessName || 'Not added'}
            </Text>
          </View>

          <View style={{marginTop: hp(18)}}>
            <Text
              style={{
                color: '#8E8E93',
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
              }}>
              GSTIN or Registration Number
            </Text>
            <Text
              style={{
                color: colors.pureBlack,
                fontSize: fontSize(15),
                fontFamily: fontFamily.poppins400,
                marginTop: hp(2),
              }}>
              {displayGstNumber || 'Not added'}
            </Text>
          </View>

          {/* DIVIDER */}
          <View
            style={{
              height: 1,
              backgroundColor: '#EEEEEE',
              marginVertical: hp(20),
            }}
          />

          {/* BUSINESS ADDRESS SECTION */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <Text
              style={{
                color: '#8E8E93',
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
              }}>
              Business Address
            </Text>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={openEditAddressSheet}
              hitSlop={{top: 8, bottom: 8, left: 10, right: 10}}>
              <Text
                style={{
                  color: colors.pureBlack,
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins600,
                  letterSpacing: 0.3,
                }}>
                EDIT
              </Text>
            </TouchableOpacity>
          </View>

          <Text
            style={{
              color: colors.pureBlack,
              fontSize: fontSize(15),
              fontFamily: fontFamily.poppins400,
              lineHeight: hp(23),
              marginTop: hp(8),
            }}>
            {displayAddress}
          </Text>

          {/* DIVIDER */}
          <View
            style={{
              height: 1,
              backgroundColor: '#EEEEEE',
              marginVertical: hp(20),
            }}
          />

          {/* CONTACT NUMBER SECTION */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <Text
              style={{
                color: '#8E8E93',
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
              }}>
              Contact Number
            </Text>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => openChangeContactSheet('mobile')}
              hitSlop={{top: 8, bottom: 8, left: 10, right: 10}}>
              <Text
                style={{
                  color: colors.pureBlack,
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins600,
                  letterSpacing: 0.3,
                }}>
                CHANGE
              </Text>
            </TouchableOpacity>
          </View>

          <Text
            style={{
              color: colors.pureBlack,
              fontSize: fontSize(15),
              fontFamily: fontFamily.poppins400,
              marginTop: hp(4),
            }}>
            {formatPhoneDisplay(rawMobile)}
          </Text>

          {/* DIVIDER */}
          <View
            style={{
              height: 1,
              backgroundColor: '#EEEEEE',
              marginVertical: hp(20),
            }}
          />

          {/* EMAIL ADDRESS SECTION */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <Text
              style={{
                color: '#8E8E93',
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
              }}>
              Email Address
            </Text>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => openChangeContactSheet('email')}
              hitSlop={{top: 8, bottom: 8, left: 10, right: 10}}>
              <Text
                style={{
                  color: colors.pureBlack,
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins600,
                  letterSpacing: 0.3,
                }}>
                CHANGE
              </Text>
            </TouchableOpacity>
          </View>

          <Text
            style={{
              color: colors.pureBlack,
              fontSize: fontSize(15),
              fontFamily: fontFamily.poppins400,
              marginTop: hp(4),
            }}>
            {displayEmail || 'Not added'}
          </Text>

          {/* BOTTOM DIVIDER */}
          <View
            style={{
              height: 1,
              backgroundColor: '#EEEEEE',
              marginTop: hp(20),
            }}
          />
        </View>
      </ScrollView>

      {/* EDIT BASIC INFO SHEET */}
      <RBSheet
        ref={editBasicSheetRef}
        height={hp(410)}
        openDuration={250}
        closeOnDragDown={true}
        closeOnPressMask={true}
        customStyles={{
          wrapper: {backgroundColor: 'rgba(0,0,0,0.45)'},
          draggableIcon: {backgroundColor: '#D9D9D9', width: wp(45)},
          container: {
            borderTopLeftRadius: hp(24),
            borderTopRightRadius: hp(24),
          },
        }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{flex: 1}}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled">
            <Text
              style={{
                color: colors.pureBlack,
                fontSize: fontSize(17),
                fontFamily: fontFamily.poppins600,
                paddingHorizontal: wp(20),
                marginTop: hp(15),
                marginBottom: hp(15),
              }}>
              Edit Basic Details
            </Text>

            <View
              style={{
                width: '100%',
                height: hp(0.5),
                backgroundColor: 'gray',
                marginBottom: hp(10),
              }}
            />

            <BorderShowLabelTextInputComponent
              label="Your Name"
              value={editName}
              onChangeText={setEditName}
              multiline={false}
            />

            <BorderShowLabelTextInputComponent
              label="Business Name"
              value={editBusinessName}
              onChangeText={setEditBusinessName}
              editable={false}
              multiline={false}
            />

            <BorderShowLabelTextInputComponent
              label="GSTIN or Registration Number"
              value={editGstNumber}
              onChangeText={setEditGstNumber}
              editable={false}
              multiline={false}
            />

            <View style={{paddingHorizontal: wp(16), marginTop: hp(24)}}>
              <TouchableOpacity
                activeOpacity={0.85}
                disabled={isBasicSaveDisabled}
                onPress={handleSaveBasicInfo}
                style={{
                  height: hp(50),
                  borderRadius: hp(50),
                  backgroundColor: basicSaveBg,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                {savingBasic ? (
                  <ActivityIndicator color={colors.white} size="small" />
                ) : (
                  <Text
                    style={{
                      color: colors.white,
                      fontSize: fontSize(15),
                      fontFamily: fontFamily.poppins600,
                    }}>
                    Save Changes
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </RBSheet>

      {/* EDIT BUSINESS ADDRESS SHEET */}
      <RBSheet
        ref={editAddressSheetRef}
        height={hp(570)}
        openDuration={250}
        closeOnDragDown={true}
        closeOnPressMask={true}
        customStyles={{
          wrapper: {backgroundColor: 'rgba(0,0,0,0.45)'},
          draggableIcon: {backgroundColor: '#D9D9D9', width: wp(45)},
          container: {
            borderTopLeftRadius: hp(24),
            borderTopRightRadius: hp(24),
          },
        }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{flex: 1}}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled">
            <Text
              style={{
                color: colors.pureBlack,
                fontSize: fontSize(17),
                fontFamily: fontFamily.poppins600,
                paddingHorizontal: wp(20),
                marginTop: hp(15),
                marginBottom: hp(13),
              }}>
              Edit Business Address
            </Text>

            <View
              style={{
                width: '100%',
                height: hp(0.5),
                backgroundColor: 'gray',
                marginBottom: hp(10),
              }}
            />

            <BorderShowLabelTextInputComponent
              label="Address Line 1"
              value={addressLine1}
              onChangeText={setAddressLine1}
              multiline={false}
            />

            <BorderShowLabelTextInputComponent
              label="Address Line 2"
              value={addressLine2}
              onChangeText={setAddressLine2}
              optional
              multiline={false}
            />

            <BorderShowLabelTextInputComponent
              label="City"
              value={city}
              onChangeText={setCity}
              multiline={false}
            />

            <BorderShowLabelTextInputComponent
              label="State"
              value={stateName}
              onChangeText={setStateName}
              multiline={false}
            />

            <BorderShowLabelTextInputComponent
              label="Pin Code"
              value={pinCode}
              onChangeText={val =>
                setPinCode(val.replace(/[^0-9]/g, '').slice(0, 6))
              }
              keyboardType="number-pad"
              maxLength={6}
              multiline={false}
            />

            <View style={{paddingHorizontal: wp(16), marginTop: hp(24)}}>
              <TouchableOpacity
                activeOpacity={0.85}
                disabled={isAddressSaveDisabled}
                onPress={handleSaveAddress}
                style={{
                  height: hp(50),
                  borderRadius: hp(50),
                  backgroundColor: addressSaveBg,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                {savingAddress ? (
                  <ActivityIndicator color={colors.white} size="small" />
                ) : (
                  <Text
                    style={{
                      color: colors.white,
                      fontSize: fontSize(15),
                      fontFamily: fontFamily.poppins600,
                    }}>
                    Save Address
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </RBSheet>

      {/* CHANGE CONTACT NUMBER / EMAIL SHEET */}
      <RBSheet
        ref={changeContactSheetRef}
        height={hp(250)}
        openDuration={250}
        closeOnDragDown={true}
        closeOnPressMask={true}
        customStyles={{
          wrapper: {backgroundColor: 'rgba(0,0,0,0.45)'},
          draggableIcon: {backgroundColor: '#D9D9D9', width: wp(45)},
          container: {
            borderTopLeftRadius: hp(24),
            borderTopRightRadius: hp(24),
          },
        }}>
        {!otpStep ? (
          <View style={{flex: 1, paddingTop: hp(6), marginTop: hp(6)}}>
            <Text
              style={{
                color: colors.pureBlack,
                fontSize: fontSize(17),
                fontFamily: fontFamily.poppins600,
                paddingHorizontal: wp(20),
                marginBottom: hp(10),
              }}>
              {changeMode === 'mobile'
                ? 'Change Contact Number'
                : 'Change Email Address'}
            </Text>

            <View
              style={{
                width: '100%',
                height: hp(0.5),
                backgroundColor: 'gray',
                marginBottom: hp(6),
              }}
            />

            <BorderShowLabelTextInputComponent
              label={
                changeMode === 'mobile' ? 'Contact Number' : 'Email Address'
              }
              value={newContactValue}
              onChangeText={val =>
                setNewContactValue(
                  changeMode === 'mobile'
                    ? val.replace(/[^0-9]/g, '').slice(0, 10)
                    : val,
                )
              }
              keyboardType={
                changeMode === 'mobile' ? 'number-pad' : 'email-address'
              }
              maxLength={changeMode === 'mobile' ? 10 : undefined}
              multiline={false}
            />

            <View style={{paddingHorizontal: wp(16)}}>
              <TouchableOpacity
                activeOpacity={0.85}
                disabled={isSendOtpDisabled}
                onPress={handleSendContactOtp}
                style={{
                  marginTop: hp(20),
                  height: hp(50),
                  borderRadius: hp(50),
                  backgroundColor: sendOtpBg,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                {sendingOtp ? (
                  <ActivityIndicator color={colors.white} size="small" />
                ) : (
                  <Text
                    style={{
                      color: colors.white,
                      fontSize: fontSize(15),
                      fontFamily: fontFamily.poppins600,
                    }}>
                    Send OTP
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={{flex: 1, paddingTop: hp(6)}}>
            <Text
              style={{
                color: colors.pureBlack,
                fontSize: fontSize(17),
                fontFamily: fontFamily.poppins600,
                textAlign: 'center',
                paddingHorizontal: wp(20),
                marginBottom: hp(10),
              }}>
              {changeMode === 'mobile'
                ? 'Verify Contact Number'
                : 'Verify Email Address'}
            </Text>

            <View
              style={{
                width: '100%',
                height: hp(0.5),
                backgroundColor: 'gray',
                marginBottom: hp(10),
              }}
            />

            <Text
              style={{
                color: '#666666',
                fontSize: fontSize(13),
                fontFamily: fontFamily.poppins400,
                textAlign: 'center',
                paddingHorizontal: wp(20),
              }}>
              Enter the 4-digit OTP sent to
            </Text>
            <Text
              style={{
                color: colors.pureBlack,
                fontSize: fontSize(13),
                fontFamily: fontFamily.poppins600,
                textAlign: 'center',
                paddingHorizontal: wp(20),
                marginTop: hp(2),
              }}>
              {changeMode === 'mobile'
                ? `+91 ${newContactValue}`
                : newContactValue}
            </Text>

            <TouchableOpacity
              activeOpacity={1}
              onPress={() => otpInputRef.current?.focus()}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: wp(40),
                marginTop: hp(12),
              }}>
              {[0, 1, 2, 3].map(index => (
                <View
                  key={index}
                  style={{
                    width: wp(52),
                    height: hp(44),
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderBottomWidth: 2,
                    borderBottomColor:
                      otpValue.length === index
                        ? colors.primaryColor
                        : '#D9D9D9',
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(22),
                      fontFamily: fontFamily.poppins600,
                      color: colors.pureBlack,
                    }}>
                    {otpValue[index] || ''}
                  </Text>
                </View>
              ))}
            </TouchableOpacity>

            <TextInput
              ref={otpInputRef}
              value={otpValue}
              onChangeText={text =>
                setOtpValue(text.replace(/[^0-9]/g, '').slice(0, 4))
              }
              keyboardType="number-pad"
              maxLength={4}
              style={{
                position: 'absolute',
                opacity: 0,
                width: 1,
                height: 1,
              }}
            />

            <View style={{paddingHorizontal: wp(16)}}>
              <TouchableOpacity
                activeOpacity={0.85}
                disabled={otpValue.length !== 4 || verifyingOtp}
                onPress={handleVerifyContactOtp}
                style={{
                  marginTop: hp(18),
                  height: hp(50),
                  borderRadius: hp(50),
                  backgroundColor:
                    otpValue.length === 4 ? colors.primaryColor : '#D9D9D9',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                {verifyingOtp ? (
                  <ActivityIndicator color={colors.white} size="small" />
                ) : (
                  <Text
                    style={{
                      color: colors.white,
                      fontSize: fontSize(15),
                      fontFamily: fontFamily.poppins600,
                    }}>
                    Verify OTP
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        )}
      </RBSheet>
    </SafeAreaView>
  );
};

export default VendorBusinessProfileScreen;
