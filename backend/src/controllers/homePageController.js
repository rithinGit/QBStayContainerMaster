const homeListingDataForward = require('../services/homePageListingService');
const logger = require('../extraPackage/logger');

exports.homePageListingEntries = async (req, res, next) => {
    ////
    try {
        ////Get data
        let homeListingDataSet = await homeListingDataForward.homeListingDataForward(req);
        if(homeListingDataSet != null){
            ////Send response
            res.status(200).json({
                success: true,
                message: "Home page listing received successfully",
                data: homeListingDataSet
            });
            ////
        }else{
            ////
            logger.warn('No data found listing controller - ',req?.body);
            ////Send response
            res.status(200).json({
                success: true,
                message: "Home page listing data received nothing",
                data: null
            });
            ////
        }
        ////
    } catch (error) {
        ////
        res.status(500).json({
            success: false,
            message: "Home page listing data received error",
            error: error.message || error
        });
        // Pass error to middleware (Optional)
        next(error);
    }
    ////
};