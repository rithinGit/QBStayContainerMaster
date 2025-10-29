const theParamsAttachAndForwardHere = require('../services/paramsAttachService');
const logger = require('../extraPackage/logger');

exports.paramsAttachForward = async (req, res, next) => {
    ////
    try {
        ////Get data
        let theParamsDataSet = await theParamsAttachAndForwardHere.theParamsAttachAndForwardHere(req);
        if(theParamsDataSet != null){
            ////Send response
            res.status(200).json({
                success: true,
                message: "Params data received successfully",
                data: theParamsDataSet
            });
            ////
        }else{
            ////
            logger.warn('No data found params controller - ',req?.body);
            ////Send response
            res.status(200).json({
                success: true,
                message: "Params data received nothing",
                data: null
            });
            ////
        }
        ////
    } catch (error) {
        ////
        logger.error('Error in paramsAttachForward:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while attaching and forwarding parameters',
            error: error.message
        });
        // Pass error to middleware (Optional)
        next(error);
    }
    ////
};