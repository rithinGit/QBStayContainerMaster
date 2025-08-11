const mainListingService = require('../../services/mainListingService');
const logger = require('../../extraPackage/logger');


const trendindAdsDataReturn = async () => {
    ////
    let theTrendingAdsDataForReturn = [];
    ////
    try {
        ////Mock request
        let bodyComes = {};
        bodyComes.body = {
            "current_page_loadings": 0,
            "sortable_sort_by_data": 1,
            "category_data_object": {
                "type_of_items_active": 2,
                "type_of_items_values": 18
            },
            "enable_qb_stay_lisiting": 1
        }
        ////
        let theMainListingAd = await mainListingService.mainListingDataForward(bodyComes);
        if(theMainListingAd != null && theMainListingAd.length > 0){
            theTrendingAdsDataForReturn = theMainListingAd;
        }
        ////
    } catch (error) {
        logger.error("Error in trendindAdsDataReturn: ", error);
    }
    ////
    return theTrendingAdsDataForReturn;
    ////
}

module.exports = trendindAdsDataReturn;