const logger = require('../extraPackage/logger');
const locationDataReturn = require('../helpers/homePage/locationDataReturn');
const formatToJsonFromTheStringBody   = require('../utils/requestBodyJsonFormat');
const locationSerchDataReturn = require('../helpers/locationItem/locationSerchDataReturn');


////Location search data service
const theLocationSeachDataForward = async (requestData) => {
    ////The string object comes
    const requestObject = formatToJsonFromTheStringBody(requestData);
    if(requestObject == null){}
    ////Search word
    let searchWord = "";
    if(requestObject?.theSearchQuery && requestObject?.theSearchQuery.length > 0){
        searchWord = requestObject?.theSearchQuery;
    }
    ////
    try {
        ////Location search data
        if(searchWord && searchWord.length > 0){
            ////When a proper search word
            return await locationSerchDataReturn(searchWord);
            ////
        }else{
            ////Trending location data
            return await locationDataReturn();
            ////Iconic location data
            // let theIconicLocationData = await iconicLocationDataReturn();
            ////
        }
        ////
    } catch (error) {
        ////    
        logger.log("Error in theLocationSeachDataForward: ", error);
        ////
    }
    ////
    return theDataForReturn;
    ////
};

module.exports = {
    theLocationSeachDataForward
};