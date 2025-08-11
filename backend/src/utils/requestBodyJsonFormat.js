const logger = require('../extraPackage/logger');

const formatToJsonFromTheStringBody = (bodyComes) => {
    ////
    let requestObject = null;
    ////
    try {
        ////bodyComes
        if(!bodyComes || !bodyComes.body) {
            logger.warn('Request body is empty or undefined');
            return null;
        }
        ////
        const requestBody = JSON.stringify(bodyComes?.body, null, 2);
        ////Parse to json
        requestObject = JSON.parse(requestBody);
        ////
    } catch (error) {
        ////
        logger.warn('Error parsing request body - ', error);
        ////
    }
    ////
    return requestObject;
    ////
};

module.exports = formatToJsonFromTheStringBody;