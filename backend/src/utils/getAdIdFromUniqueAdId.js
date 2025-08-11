const logger = require('../extraPackage/logger');


const getAdIdFromUniqueAdIdFromRequest = (requestObject) => {
    ////
    try {
        ////
        let theAdIdComes = 0;
        if(requestObject?.adUniqueId){
            theAdIdComes = requestObject?.adUniqueId;
        }else{
            logger.error("Error in the ad id finder: ", "Invalid request object");
            return null;
        }
        ////Make string first from number
        theAdIdComes = theAdIdComes.toString();
        ////Get everything after the 8th character (i.e., index 8 to the end)
        let theAdUniqueId = theAdIdComes.substr(8);
        ////Get the first 8 characters (i.e., index 0 to 8)
        let adUniqueDate = theAdIdComes.substr(0, 8);
        ////
        if(theAdUniqueId && theAdUniqueId > 0){
            ////
            return theAdUniqueId;
            ////
        }else{
            return 0;
        }
        ////
    } catch (error) {
        ////
        logger.warn('Server error getAdIdFromUniqueAdIdFromRequest service - ', error);
        ////
        return 0;
        ////
    }
    ////
};

module.exports = getAdIdFromUniqueAdIdFromRequest;
