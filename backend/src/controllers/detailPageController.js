const detailPageDataForward = require('../services/detailPageService');
const logger = require('../extraPackage/logger');

exports.detilPageListingData = async (req, res, next) => {
    ////
    try {
        ////Get data
        let detailPageDataSet = await detailPageDataForward.detailPageDataForward(req);
        if(detailPageDataSet != null){
            ////Send response
            res.status(200).json({
                success: true,
                message: "Datail page data received successfully",
                data: detailPageDataSet
            });
            ////
        }else{
            ////
            logger.warn('No data found detail controller - ',req?.body);
            ////Send response
            res.status(200).json({
                success: true,
                message: "Datail page data received nothing",
                data: null
            });
            ////
        }
        ////
    } catch (error) {
        ////
        res.status(500).json({
            success: false,
            message: "Datail page data received error",
            error: error.message || error
        });
        // Pass error to middleware (Optional)
        next(error);
    }
    ////
};