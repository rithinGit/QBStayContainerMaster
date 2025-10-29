const logger = require('../extraPackage/logger');
const formatToJsonFromTheStringBody   = require('../utils/requestBodyJsonFormat');
const { theParamsModelLocation, theParamsModelCategory } = require('../models/paramsData/paramsDataModel');


////Location search data service
const theParamsAttachAndForwardHere = async (requestData) => {
    ////The string object comes
    const requestObject = formatToJsonFromTheStringBody(requestData);
    if(requestObject == null){}
    ////
    let theLocationDataSet = null;
    let theCategoryDataSet = null;
    ////From here get location data////////////
    if(requestObject?.location && requestObject?.location != ""){
        ////
        let theSearchWord = requestObject?.location;
        ////
        theLocationDataSet = await theParamsModelLocation(theSearchWord);
        ////
    }
    ////
    if(requestObject?.category && requestObject?.category != ""){
        ////
        let theSearchWord = requestObject?.category;
        ////
        theCategoryDataSet = await theParamsModelCategory(theSearchWord);
        ////
    }
    ////
    return {
        location_data: theLocationDataSet,
        category_data: theCategoryDataSet
    };
    ////
};

module.exports = {
    theParamsAttachAndForwardHere
};