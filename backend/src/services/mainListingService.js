////Utilits items
const formatToJsonFromTheStringBody   = require('../utils/requestBodyJsonFormat');
////Helpers items
const categoryArrangeSqlFunction = require('../helpers/mainListing/categoryArrage');
const locationArrangeSqlFunction = require('../helpers/mainListing/locationArrange');
const checkListMasterSqlFunction = require('../helpers/mainListing/checkListArrange');
const textBoxMasterSqlFunction   = require('../helpers/mainListing/textBoxArrange');
const pageLimiterSqlFunction     = require('../helpers/mainListing/pageManipulation');
const placeOrDistrictSqlFunction = require('../helpers/mainListing/districPlacesArrange');
const searchBasedSqlFunction     = require('../helpers/mainListing/searchBasedArrange');
const nearestPlacesArrange       = require('../helpers/mainListing/nearestPlacesArrange');
const distanceFromSqlFunction    = require('../helpers/mainListing/distanceFromArrange');
const sortableDataSqlFunction    = require('../helpers/mainListing/sortableArrange');
const enableQbStaySqlFunction    = require('../helpers/mainListing/enableQbStayArrange');
////Dataforwarder
const mainListingDataReturn      = require('../helpers/mainListing/mainLIstingListData');
////
const logger = require('../extraPackage/logger');
const relatedAdsArrange = require('../helpers/mainListing/relatedAdsArrange');
////


////Main listing master function
const mainListingDataForward = async (requestData) => {
    ////Global constants
    const mainListingPageLimit = 12; ////Global page limiter for list
    let superWhereOptizeSql    = ""; ////Super where optimizer
    let nearestLocationSort    = "";
    let distanceFromSortState  = 0;
    ////
    let theDataForReturn = null;
    ////
    try {
        ////The string object comes
        const requestObject = formatToJsonFromTheStringBody(requestData);
        if(requestObject == null){}
        ////Data alignment here
        let returner_sql_string_category   = '';
        let returner_sql_string_location   = '';
        let returner_sql_string_check_list = '';
        let returner_sql_string_radio_list = '';
        let returner_sql_string_sliders    = '';
        let returner_sql_string_text_box   = '';
        let page_limiter_sql_data_string   = '';
        let returner_sql_string_districts  = '';
        let returner_sql_string_search_box = '';
        let location_sql_value_string      = '';
        let distance_sql_data_string       = '';
        let sortable_dropdown_sorters      = '';
        let qb_stay_listing_extra_query    = '';
        let related_ads_sql_data_string    = '';
        let enable_count_only_for_filter   = 0;
        ////Category arrange sql
        returner_sql_string_category = categoryArrangeSqlFunction(requestObject);
        ///Location arrange sql
        returner_sql_string_location = locationArrangeSqlFunction(requestObject);
        ////Check list arrange sql
        returner_sql_string_check_list = checkListMasterSqlFunction(requestObject);
        if(returner_sql_string_check_list?.checkListSql && returner_sql_string_check_list?.checkListSql.length > 0){
            ////Super where here
            if(returner_sql_string_check_list?.superWhereSql && returner_sql_string_check_list?.superWhereSql.length > 0){
                superWhereOptizeSql += returner_sql_string_check_list?.superWhereSql;
            }
            ////
            returner_sql_string_check_list = returner_sql_string_check_list?.checkListSql;
        }else{
            returner_sql_string_check_list = '';
        }
        ////Text box arrange sql
        returner_sql_string_text_box = textBoxMasterSqlFunction(requestObject);
        if(returner_sql_string_text_box?.textsListSql && returner_sql_string_text_box?.textsListSql.length > 0){
            ////Super where here
            if(returner_sql_string_text_box?.superWhereSql && returner_sql_string_text_box?.superWhereSql.length > 0){
                superWhereOptizeSql += returner_sql_string_text_box?.superWhereSql;
            }
            ////
            returner_sql_string_text_box = returner_sql_string_text_box?.textsListSql;
        }else{
            returner_sql_string_text_box = '';
        }
        ////Page limiter
        page_limiter_sql_data_string = pageLimiterSqlFunction(requestObject,mainListingPageLimit);
        ////Selected main places
        returner_sql_string_districts = placeOrDistrictSqlFunction(requestObject);
        ////Text search
        returner_sql_string_search_box = await searchBasedSqlFunction(requestObject);
        ////Nearest places
        location_sql_value_string = await nearestPlacesArrange(requestObject); //Sort condition
        if(location_sql_value_string?.mainQuery && location_sql_value_string?.mainQuery.length > 0){
            ////Super where here
            if(location_sql_value_string?.sortingSql && location_sql_value_string?.sortingSql.length > 0){
                nearestLocationSort = location_sql_value_string?.sortingSql;
            }
            ////
            location_sql_value_string = location_sql_value_string?.mainQuery;
        }else{
            location_sql_value_string = '';
        }
        ////Distance from selected location
        distance_sql_data_string = distanceFromSqlFunction(requestObject);
        if(distance_sql_data_string.length > 5){
            distanceFromSortState = 1;
        } 
        ////Sortable sort by data
        sortable_dropdown_sorters = sortableDataSqlFunction(requestObject,nearestLocationSort,distanceFromSortState);
        ////Enable related ad only
        related_ads_sql_data_string = relatedAdsArrange(requestObject);
        ////Enable qb stay extra
        qb_stay_listing_extra_query = enableQbStaySqlFunction(requestObject);
        ////When count only
        if(requestObject?.only_count_neeed && requestObject?.only_count_neeed === 1){
            enable_count_only_for_filter = requestObject?.only_count_neeed;
        }
        ////Go for the main listing call
        try {
            ////
            let getTheResultData = await mainListingDataReturn(
                returner_sql_string_category,
                returner_sql_string_location,
                returner_sql_string_check_list,
                returner_sql_string_radio_list,
                returner_sql_string_text_box,
                returner_sql_string_sliders,
                sortable_dropdown_sorters,
                page_limiter_sql_data_string,
                returner_sql_string_districts,
                returner_sql_string_search_box,
                location_sql_value_string,
                qb_stay_listing_extra_query,
                distance_sql_data_string,
                enable_count_only_for_filter,
                superWhereOptizeSql,
                related_ads_sql_data_string
            );
            ////
            theDataForReturn = getTheResultData;
            ////
        } catch (error) {
            ////
            logger.warn('Server error main listing service - ', error);
            ////
            theDataForReturn = null;
            ////
        }
        ////
    } catch (error) {
        ////    
        logger.warn('Server error main listing service - ', error);
        ////
        theDataForReturn = null;
    }
    ////
    return theDataForReturn;
    ////
};

module.exports = {
    mainListingDataForward
};