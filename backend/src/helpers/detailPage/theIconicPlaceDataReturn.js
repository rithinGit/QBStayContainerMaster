const logger = require('../../extraPackage/logger');
const detailPageLocationModel = require('../../models/detailPage/DetailPageAdLocationModel');
const iconicLocationDataReturn = require('../homePage/iconicLocationDataReturn');

const iconicPageDataReturn = async (requestObject) => {
    ////Get the request data
    let theAdIdComes = 0;
    if(requestObject?.adUniqueId){
        theAdIdComes = requestObject?.adUniqueId;
    }else{
        logger.error("Error in detailPageDataReturn: ", "Invalid request object");
        return null;
    }
    ////Make string first from number
    theAdIdComes = theAdIdComes.toString();
    ////Get everything after the 8th character (i.e., index 8 to the end)
    let theAdUniqueId = theAdIdComes.substr(8);
    ////Get the first 8 characters (i.e., index 0 to 8)
    let adUniqueDate = theAdIdComes.substr(0, 8);
    ////
    if(theAdUniqueId.length > 0){
        ////Valid ad id
        let theAdLocationData = await detailPageLocationModel(theAdUniqueId);
        ////
        if(
            theAdLocationData && theAdLocationData?.ad_master_location_lat_long && 
            theAdLocationData?.ad_master_location_lat_long.length > 4
        ){
            ////
            return await iconicLocationDataReturn(
                theAdLocationData?.ad_master_location_lat_long
            );
            ////
        }
        ////
    }else{
        return null;
    }
    ////
}

module.exports = iconicPageDataReturn;