const logger = require('../extraPackage/logger');
const attributeDataReturn = require('../helpers/attributeItem/attributeDataReturn');
const formatToJsonFromTheStringBody   = require('../utils/requestBodyJsonFormat');

////Detail page data forward function
const attributeDataForward = async (requestData) => {
    ////
    try {
        ////The string object comes
        const requestObject = formatToJsonFromTheStringBody(requestData);
        if(requestObject == null){}
        ////
        return await attributeDataReturn(requestObject);
        ////
    }catch (error) {
        logger.error("Error in attributeDataForward: ", error);
    }
    ////
};

module.exports = {
    attributeDataForward
};