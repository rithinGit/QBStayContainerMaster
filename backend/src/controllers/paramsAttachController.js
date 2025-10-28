const theParamsAttachAndForwardHere = require('../services/paramsAttachService');
const logger = require('../extraPackage/logger');

exports.paramsAttachForward = async (req, res, next) => {
    ////
    try {
        ////Get data
        let theParamsDataSet = await theParamsAttachAndForwardHere.theParamsAttachAndForwardHere(req);
        ////
    } catch (error) {
        ////
        
        // Pass error to middleware (Optional)
        next(error);
    }
    ////
};