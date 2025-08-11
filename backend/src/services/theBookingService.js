const formatToJsonFromTheStringBody   = require('../utils/requestBodyJsonFormat');
const logger = require('../extraPackage/logger');
const createBookingEntryHere = require('../helpers/bookingItem/createBookingManager');
const bookingPriceManager = require('../helpers/bookingItem/bookingPriceManager');
const getBookingsDataManager = require('../helpers/bookingItem/bookingGetBookingManager');

////The booking service price info
const thePriceInfoDataForward = async (requestData) => {
    ////
    try {
        ////The string object comes
        const requestObject = formatToJsonFromTheStringBody(requestData);
        if(requestObject == null){}
        ////Data alignment here
        const pricingData = await bookingPriceManager(requestObject);
        if(
            pricingData && Object.keys(pricingData).length > 0 && 
            pricingData?.totalPriceAfterTax && 
            pricingData?.totalPriceAfterTax > 0
        ){
            return pricingData;
        }else{
            return null;
        }
        ////
    } catch (error) {
        ////    
        logger.warn('Server error thePriceInfoDataForward service - ', error);
        ////
        return null;
        ////
    }
    ////
};

////The booking service create booking
const createUserBookingHere = async (requestData) => {
    ////
    try {
        ////The string object comes
        const requestObject = formatToJsonFromTheStringBody(requestData);
        if(requestObject == null){}
        ////When user in context
        if(requestData?.user && requestData?.user?.id > 0){
            ////Valid session user
            requestObject.userId = requestData?.user?.id;
            ////
        }
        ////Data alignment here
        const bookingData = await createBookingEntryHere(requestObject);
        if (
            bookingData &&
            typeof bookingData === 'object' &&
            bookingData?.success &&
            bookingData?.bookingId > 0
        ) {
            ////Get booking info here and return
            const bookingsInfo = await getBookingsDataManager(bookingData?.bookingId);
            if(bookingsInfo && Object.keys(bookingsInfo).length > 0){
                return bookingsInfo;
            }else{
                return null;
            }
            ////
        } else {
            return null;
        }
        ////
    } catch (error) {
        ////    
        logger.warn('Server error createUserBookingHere service - ', error);
        ////
        return null;
        ////
    }
    ////
};

module.exports = {
    thePriceInfoDataForward,
    createUserBookingHere
};