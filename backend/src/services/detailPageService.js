const logger = require('../extraPackage/logger');
const detailPageDataReturn = require('../helpers/detailPage/detailPageDataReturn');
const formatToJsonFromTheStringBody   = require('../utils/requestBodyJsonFormat');

////Detail page data forward function
const detailPageDataForward = async (requestData) => {
    ////
    try {
        ////The string object comes
        const requestObject = formatToJsonFromTheStringBody(requestData);
        if(requestObject == null){}
        ////
        return await detailPageDataReturn(requestObject);
        ////
    }catch (error) {
        logger.error("Error in detailPageDataForward: ", error);
    }
    ////
};

module.exports = {
    detailPageDataForward
};