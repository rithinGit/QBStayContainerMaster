const mainListingService = require('../services/mainListingService');
const logger = require('../extraPackage/logger');

exports.mainListingData = async (req, res, next) => {
    ////
    try {
        ////Get data
        let theMainListingData = await mainListingService.mainListingDataForward(req);
        if(theMainListingData != null){
            ////Send response
            res.status(200).json({
                success: true,
                message: "Main listing data received successfully",
                data: theMainListingData
            });
            ////
        }else{
            ////
            logger.warn('No data found listing controller - ',req?.body);
            ////Send response
            res.status(200).json({
                success: true,
                message: "Main listing data received successfully",
                data: null
            });
            ////
        }
        ////
    } catch (error) {
        ////
        logger.warn('Server error listing controller - ', error);
        // Send error response
        res.status(500).json({
            success: false,
            message: "Main listing data received error",
            error: error.message || error
        });
        // Pass error to middleware (Optional)
        next(error);
    }
    ////
};