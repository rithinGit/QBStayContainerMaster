const locationSearchDataService = require('../services/locationSearchDataService');
const logger = require('../extraPackage/logger');

exports.locationSerchDataForward = async (req, res, next) => {
    ////
    try {
        ////Get data
        let locationDataSet = await locationSearchDataService.theLocationSeachDataForward(req);
        if(locationDataSet != null){
            ////Send response
            res.status(200).json({
                success: true,
                message: "Location search data received successfully",
                data: locationDataSet
            });
            ////
        }else{
            ////
            logger.warn('No data found location search controller - ',req?.body);
            ////Send response
            res.status(200).json({
                success: true,
                message: "Location search data received nothing",
                data: null
            });
            ////
        }
        ////
    } catch (error) {
        ////
        res.status(500).json({
            success: false,
            message: "Location search data received error",
            error: error.message || error
        });
        // Pass error to middleware (Optional)
        next(error);
    }
    ////
};