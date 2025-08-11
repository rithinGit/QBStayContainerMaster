const subCategoryDataService = require('../services/subCategoryDataService');
const logger = require('../extraPackage/logger');

exports.categoryBasedSubCategory = async (req, res, next) => {
    ////
    try {
        ////Get data
        let theSubCategoryData = await subCategoryDataService.theSubCategoryDataForward(req);
        if(theSubCategoryData != null){
            ////Send response
            res.status(200).json({
                success: true,
                message: "Sub category data received successfully",
                data: theSubCategoryData
            });
            ////
        }else{
            ////
            logger.warn('No data found sub category controller - ',req?.body);
            ////Send response
            res.status(200).json({
                success: true,
                message: "Sub category data received nothing",
                data: null
            });
            ////
        }
        ////
    } catch (error) {
        ////
        res.status(500).json({
            success: false,
            message: "Sub category data received error",
            error: error.message || error
        });
        // Pass error to middleware (Optional)
        next(error);
    }
    ////
};