const formatToJsonFromTheStringBody   = require('../utils/requestBodyJsonFormat');
const logger = require('../extraPackage/logger');
const getBookingsListManageer = require('../helpers/bookingItem/bookingGetBookingManager');


////Booking listing master function
const bookingListingDataForward = async (requestData) => {
    ////
    let theDataForReturn = null;
    ////
    try {
        ////The string object comes
        const requestObject = formatToJsonFromTheStringBody(requestData);
        if(requestObject == null){}
        ////Data alignment here
        if(requestData?.user && requestData?.user?.id > 0){
            ////Valid session user
            requestObject.userId = requestData?.user?.id;
            ////
        }else{
            return null;
        }
        return await getBookingsListManageer(null,requestObject);
        ////
    } catch (error) {
        ////    
        logger.warn('Server error main booking service - ', error);
        ////
        theDataForReturn = null;
    }
    ////
    return theDataForReturn;
    ////
};

module.exports = {
    bookingListingDataForward
};