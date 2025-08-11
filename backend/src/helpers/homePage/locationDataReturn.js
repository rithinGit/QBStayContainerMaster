const trendingLocationModel = require('../../models/homeListing/TrendingLocationModel');
const logger = require('../../extraPackage/logger');
const SITE_CONSTANTS = require('../../constants/siteConstants');

const locationDataReturn = async () => {
    ////
    let theLocationDataForReturn = [];
    ////
    try {
        ////
        let locationDataSet = await trendingLocationModel();
        ////
        if(locationDataSet && locationDataSet.length > 0) {
            ////
            for (const singleLocation of locationDataSet) {
                ////
                let singleLocationItem = {};
                ////
                singleLocationItem['location_full_image'] = SITE_CONSTANTS?.IMAGE_URL + '/images/trending_location/locations/' + singleLocation?.location_image + '.jpg';
                singleLocationItem['location_name'] = singleLocation?.location_name;
                singleLocationItem['location_image'] = singleLocation?.location_image;
                singleLocationItem['location_features'] = singleLocation?.location_features;
                singleLocationItem['location_state_id'] = singleLocation?.location_state_id;
                singleLocationItem['location_state_name'] = singleLocation?.location_state_name;
                singleLocationItem['location_district_id'] = singleLocation?.location_district_id;
                singleLocationItem['location_district_name'] = singleLocation?.location_district_name;
                singleLocationItem['location_name_short'] = singleLocation?.location_name_short;
                singleLocationItem['location_lat_long'] = singleLocation?.location_lat_long;
                singleLocationItem['location_view_ad_model'] = singleLocation?.location_view_ad_model;
                singleLocationItem['location_type_id'] = singleLocation?.location_type_id;
                ////
                theLocationDataForReturn.push(singleLocationItem);
                ////
            }
            ////
        }
        ////
    } catch (error) {
        logger.error("Error in locationDataReturn: ", error);
    }
    ////
    return theLocationDataForReturn;
    ////
}

module.exports = locationDataReturn;