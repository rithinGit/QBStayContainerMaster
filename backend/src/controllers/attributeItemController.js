const attributeDataForward = require('../services/attributeListingeService');
const logger = require('../extraPackage/logger');

exports.attributeItmeDataSets = async (req, res, next) => {
    ////
    try {
        ////Get data
        let attributeDataSet = await attributeDataForward.attributeDataForward(req);
        if(attributeDataSet != null){
            ////Send response
            res.status(200).json({
                success: true,
                message: "Attribute data received successfully",
                data: attributeDataSet
            });
            ////
        }else{
            ////
            logger.warn('No data found attribute controller - ',req?.body);
            ////Send response
            res.status(200).json({
                success: true,
                message: "Attribute data received nothing",
                data: null
            });
            ////
        }
        ////
    } catch (error) {
        ////
        res.status(500).json({
            success: false,
            message: "Attribute data received error",
            error: error.message || error
        });
        // Pass error to middleware (Optional)
        next(error);
    }
    ////
};