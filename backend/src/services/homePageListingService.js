const sliderDataReturn = require('../helpers/homePage/sliderDataReturn');
const subCategoryDataReturn = require('../helpers/homePage/subCategoryDataReturn');
const locationDataReturn = require('../helpers/homePage/locationDataReturn');
const iconicLocationDataReturn = require('../helpers/homePage/iconicLocationDataReturn');
const trendindAdsDataReturn = require('../helpers/homePage/trendingAdsDataReturn');
const formatToJsonFromTheStringBody   = require('../utils/requestBodyJsonFormat');


////Home listing master function
const homeListingDataForward = async (requestData) => {
    ////The string object comes
    const requestObject = formatToJsonFromTheStringBody(requestData);
    if(requestObject == null){}
    ////
    let theDataForReturn = {};
    theDataForReturn['slider_data']       = [];
    theDataForReturn['sub_category']      = [];
    theDataForReturn['trending_location'] = [];
    theDataForReturn['iconic_location']   = [];
    theDataForReturn['qb_stay_ads']       = [];
    ////
    try {
        ////Slider data first //Make sure for device
        let deviceType = 2; //Mobile by default
        if(requestObject?.deviceType && requestObject?.deviceType > 0){
            deviceType = requestObject?.deviceType;
        }
        let theSliderData = await sliderDataReturn(deviceType);
        theDataForReturn['slider_data'] = theSliderData;
        ////Sub category data
        let theSubCategoryData = await subCategoryDataReturn(18);
        theDataForReturn['sub_category'] = theSubCategoryData;
        ////Trending location data
        let theTrendingLocationData = await locationDataReturn();
        theDataForReturn['trending_location'] = theTrendingLocationData;
        ////Iconic location data
        let theIconicLocationData = await iconicLocationDataReturn(null);
        theDataForReturn['iconic_location'] = theIconicLocationData;
        ////Trending ads
        let theTrendingAdsData = await trendindAdsDataReturn();
        theDataForReturn['qb_stay_ads'] = theTrendingAdsData;
        ////
    } catch (error) {
        ////    
        console.log("Error in homeListingDataForward: ", error);
        ////
    }
    ////
    return theDataForReturn;
    ////
};

module.exports = {
    homeListingDataForward
};