const theBookingService = require('../services/theBookingService');
const logger = require('../extraPackage/logger');

exports.bookingPriceInfo = async (req, res, next) => {
    ////
    try {
        ////Get data
        let thePriceInfoData = await theBookingService.thePriceInfoDataForward(req);
        if(thePriceInfoData != null){
            ////Send response
            res.status(200).json({
                success: true,
                message: "Price info data received successfully",
                data: thePriceInfoData
            });
            ////
        }else{
            ////
            logger.warn('No data found booking price info controller - ',req?.body);
            ////Send response
            res.status(200).json({
                success: true,
                message: "Price info data received successfully",
                data: null
            });
            ////
        }
        ////
    } catch (error) {
        ////
        logger.warn('Server error booking price info controller - ', error);
        // Send error response
        res.status(500).json({
            success: false,
            message: "Price info data received error",
            error: error.message || error
        });
        // Pass error to middleware (Optional)
        next(error);
    }
    ////
};

exports.createBooking = async (req, res, next) => {
    ////
    try {
        ////Get data
        let theBookingData = await theBookingService.createUserBookingHere(req);
        if(theBookingData != null){
            ////Send response
            res.status(200).json({
                success: true,
                message: "Booking data received successfully",
                data: theBookingData
            });
            ////
        }else{
            ////
            logger.warn('No data found booking Booking controller - ',req?.body);
            ////Send response
            res.status(200).json({
                success: true,
                message: "Booking info data received successfully",
                data: null
            });
            ////
        }
        ////
    } catch (error) {
        ////
        logger.warn('Server error booking Booking controller - ', error);
        // Send error response
        res.status(500).json({
            success: false,
            message: "Booking info data received error",
            error: error.message || error
        });
        // Pass error to middleware (Optional)
        next(error);
    }
    ////
};