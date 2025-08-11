const logger = require('../../extraPackage/logger');
const getBookingsDataModel = require('../../models/reserveItems/getBookingsDataModel');
const createUniqueAdId = require('../../utils/createAdUniqueId');
const imageFormatFromTheString = require('../../utils/imgeArrangeFromString');
const { dateFormatorCommon } = require('../../utils/dateFormatorCommon');
const { createUniqueBookingId } = require('../../utils/createUniqueBookindId');
const dayjs = require('dayjs');


const formatTheBookingDataForReturn = async (theBookingData) => {
    ////
    try {
        ////
        const hotelUniqueId = createUniqueAdId(
            theBookingData?.ad_master_main_id,
            theBookingData?.ad_master_main_created_date
        );
        ////
        let theProccessedImageList = [];
        if(
            theBookingData?.all_image_names && 
            theBookingData?.sr_upld_imgs_rzed_image_location && 
            theBookingData?.all_image_names.length > 0 &&
            theBookingData?.sr_upld_imgs_rzed_image_location.length > 4
        ){
            ////
            theProccessedImageList = await imageFormatFromTheString(
                theBookingData?.all_image_names,
                theBookingData?.sr_upld_imgs_rzed_image_location,
                ""
            );
            ////
        }
        ////
        const checkInDateFormated = dateFormatorCommon(theBookingData?.start_date,1);
        const checkOutDateFormated = dateFormatorCommon(theBookingData?.end_date,1);
        ////
        const bookingUniqueId = createUniqueBookingId(theBookingData?.id, theBookingData?.created_at);
        ////
        let breakfastNa = 0;
        if(theBookingData?.breakfast_na != null && theBookingData?.breakfast_na == 1){
            breakfastNa = 1;
        }
        ////
        let adOwnerEmail = theBookingData?.email || "";
        let adOwnerName = theBookingData?.name || "";
        let adOwnerCreatedAt = theBookingData?.user_created_at || "";
        let adOwnerAvatar = theBookingData?.use_avatar_image_master_url 
            ? theBookingData.use_avatar_image_master_url 
            : 'images/avatar_dummy.png';
        ////
        let bookingGoing = 0;
        if (theBookingData?.start_date && theBookingData?.end_date) {
            ////
            const startDate = dayjs(theBookingData.start_date);
            const endDate = dayjs(theBookingData.end_date);
            const today = dayjs();
            ////
            if (today.isBefore(startDate, 'day')) {
                bookingGoing = 1; // upcoming booking
            } else if (
                (today.isSame(startDate, 'day') || today.isAfter(startDate, 'day')) &&
                (today.isSame(endDate, 'day') || today.isBefore(endDate, 'day'))
            ) {
                bookingGoing = 2; // ongoing booking
            } else if (today.isAfter(endDate, 'day')) {
                bookingGoing = 3; // past booking
            }
            ////
        }
        ////
        const startDataFormatOne = theBookingData?.start_date
            ? dayjs(theBookingData.start_date).format('DD MMM').toUpperCase()
            : '';
        const endDataFormatOne = theBookingData?.end_date
            ? dayjs(theBookingData.end_date).format('DD MMM').toUpperCase()
            : '';
        ////seo link
        const seoUrl = theBookingData?.seo_entry_for_ad_data_seo_url || "";
        ////
        return theBookinInfo = {
            "hotelUniqueId" : hotelUniqueId,
            "bookingIdUnique" : bookingUniqueId,
            "hotelStarRating" : theBookingData?.star_rating ? theBookingData?.star_rating : 0,
            "hotelImages" : theProccessedImageList,
            "hotelBreakfastNa" : breakfastNa,
            "hotelOwnerEmail" : adOwnerEmail,
            "hotelOwnerName" : adOwnerName,
            "hotelOwnerCreatedAt" : adOwnerCreatedAt,
            "hotelOwnerAvatar" : adOwnerAvatar,
            "hotelSeoUrl" : seoUrl,
            ////Break fast seo url hosted by
            "hotelTitle" : theBookingData?.ad_master_title_description_title ? theBookingData?.ad_master_title_description_title : "",
            "hotelFullAddress" : theBookingData?.ad_master_location_full_address ? theBookingData?.ad_master_location_full_address : "",
            "bookingNoOfRooms" : theBookingData?.no_of_rooms ? theBookingData?.no_of_rooms : 0,
            "bookingNoOfAdults" : theBookingData?.adults ? theBookingData?.adults : 0,
            "bookingNumberOfNights" : theBookingData?.number_of_nights ? theBookingData?.number_of_nights : 0,
            "bookingFullPrice" : theBookingData?.price_after_tax ? theBookingData?.price_after_tax : 0,
            "bookingCheckIn" : checkInDateFormated ? checkInDateFormated : "",
            "bookingCheckOut" : checkOutDateFormated ? checkOutDateFormated : "",
            "bookingCurrentStatus" : theBookingData?.status,
            "bookingCurrentInfoText" : "BOOKING CONFIRMED",
            "bookingGoing" : bookingGoing,
            "bookingStartDateFormatOne" : startDataFormatOne,
            "bookingEndDateFormatOne" : endDataFormatOne
        };
        ////
    } catch (error) {
        ////
        logger.warn('Server error formatTheBookingDataForReturn - ', error);
        return null;
        ////
    }
    ////
}

const getBookingsDataManager = async (theBookingId = null,filterData = null) => {
    ////Single booking info
    if(theBookingId && theBookingId > 0){
        ////
        const bookingsInfo = await getBookingsDataModel(theBookingId);
        ////
        if(bookingsInfo && Object.keys(bookingsInfo).length > 0){
            ////
            return await formatTheBookingDataForReturn(bookingsInfo);
            ////
        }else{
            return null;
            ////
        }
        ////
    }else{
        ////Else multiple booking
        const bookingsInfo = await getBookingsDataModel(null, filterData);
        if(bookingsInfo && Array.isArray(bookingsInfo) && bookingsInfo.length > 0){
            ////
            const theBookingList = [];
            for(const bookingData of bookingsInfo){
                ////
                const theBookingData = await formatTheBookingDataForReturn(bookingData);
                if(theBookingData){
                    theBookingList.push(theBookingData);
                }
                ////
            }
            return theBookingList;
            ////
        }else{
            return null;
            ////
        }
        ////
    }
    ////
}

module.exports = getBookingsDataManager;