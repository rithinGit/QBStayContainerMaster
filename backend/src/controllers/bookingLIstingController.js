const bookingListingDataForward = require('../services/userBookingListingService');
const logger = require('../extraPackage/logger');

exports.bookingListingData = async (req, res, next) => {
    ////
    try {
        ////Get data
        let theBookingData = await bookingListingDataForward.bookingListingDataForward(req);
        if(theBookingData != null){
            ////Send response
            res.status(200).json({
                success: true,
                message: "Booking listing data received successfully",
                data: theBookingData
            });
            ////
        }else{
            ////
            logger.warn('No data found booking controller - ',req?.body);
            ////Send response
            res.status(200).json({
                success: true,
                message: "Booking listing data received successfully",
                data: null
            });
            ////
        }
        ////
    } catch (error) {
        ////
        logger.warn('Server error booking controller - ', error);
        // Send error response
        res.status(500).json({
            success: false,
            message: "Booking listing data received error",
            error: error.message || error
        });
        // Pass error to middleware (Optional)
        next(error);
    }
    ////
};