const iconicPlaceDataForward = require('../services/iconicPlaceService');
const logger = require('../extraPackage/logger');

exports.iconicPlaceListingData = async (req, res, next) => {
    ////
    try {
        ////Get data
        let iconicPlaceDataSet = await iconicPlaceDataForward.iconicPlaceDataForward(req);
        if(iconicPlaceDataSet != null){
            ////Send response
            res.status(200).json({
                success: true,
                message: "Iconic place data received successfully",
                data: iconicPlaceDataSet
            });
            ////
        }else{
            ////
            logger.warn('No data found detail controller - ',req?.body);
            ////Send response
            res.status(200).json({
                success: true,
                message: "Iconic place data received nothing",
                data: null
            });
            ////
        }
        ////
    } catch (error) {
        ////
        res.status(500).json({
            success: false,
            message: "Iconic place data received error",
            error: error.message || error
        });
        // Pass error to middleware (Optional)
        next(error);
    }
    ////
};