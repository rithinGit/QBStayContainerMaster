const logger = require('../extraPackage/logger');
const iconicPageDataReturn = require('../helpers/detailPage/theIconicPlaceDataReturn');
const formatToJsonFromTheStringBody   = require('../utils/requestBodyJsonFormat');

////Detail page data forward function
const iconicPlaceDataForward = async (requestData) => {
    ////
    try {
        ////The string object comes
        const requestObject = formatToJsonFromTheStringBody(requestData);
        if(requestObject == null){}
        ////Iconic location data
        return await iconicPageDataReturn(requestObject);
        ////
    }catch (error) {
        logger.error("Error in iconicPlaceDataForward: ", error);
    }
    ////
};

module.exports = {
    iconicPlaceDataForward
};