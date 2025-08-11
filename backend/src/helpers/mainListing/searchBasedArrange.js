const checkMySqlInjectionCode = require('../../utils/checkForMySqlInjection');
const logger = require('../../extraPackage/logger');
const mainListingSearchKeyword = require('../../models/mainListing/SearchKeyWordModel');

const searchBasedSqlFunction = async (dataSearchStringPosted) => {
    ////
    let returnerStringSearch = "";
    ////
    if(dataSearchStringPosted && dataSearchStringPosted?.currentSearchBoxVal){
        ////
        let theSearchWord = dataSearchStringPosted?.currentSearchBoxVal;
        ////Check for SQL injection
        let injectionFailed = true;
        if (checkMySqlInjectionCode(theSearchWord)) {
            injectionFailed = false;
            logger.error("SQL Injection detected in searchBasedSqlFunction"+" - "+theSearchWord);
        }
        ////
        if(theSearchWord.length > 0 && injectionFailed){
            ////
            let keywordModelResult = await mainListingSearchKeyword(theSearchWord);
            if(
                keywordModelResult && keywordModelResult?.theCategory && 
                keywordModelResult?.subCategory && keywordModelResult?.assignTypes
            ){
                const { theCategory, subCategory, assignTypes } = keywordModelResult || {};
                ////
                if(assignTypes && (subCategory || theCategory)){
                    ////
                    switch (assignTypes) {
                        case 1:
                            returnerStringSearch = ` AND ad_master_main_hold.ad_master_main_main_category = ${theCategory} AND ad_master_main_hold.ad_master_main_sub_category = ${subCategory}`;
                            break;
                        case 2:
                            returnerStringSearch = ` AND ad_master_main_hold.ad_master_main_main_category = ${theCategory} AND ad_master_main_hold.ad_master_main_sub_category = ${subCategory} AND ad_master_title_description.ad_master_title_description_title LIKE '%${theSearchWord}%'`;
                            break;
                        case 3:
                            returnerStringSearch = ` AND ad_master_main_hold.ad_master_main_main_category = ${theCategory}`;
                            break;
                        case 4:
                            returnerStringSearch = ` AND ad_master_main_hold.ad_master_main_main_category = ${theCategory} AND ad_master_title_description.ad_master_title_description_title LIKE '%${theSearchWord}%'`;
                            break;
                    }
                    ////
                }
                ////
            }
            ////
            if(returnerStringSearch.length < 5){
                ////
                returnerStringSearch = ` AND (ad_master_title_description.ad_master_title_description_title LIKE '%${theSearchWord}%' OR ad_master_location_hold.ad_master_location_place_name LIKE '%${theSearchWord}%' OR ad_master_personal_info.ad_master_personal_info_full_name LIKE '%${theSearchWord}%')`;
                ////
            }
            ////
        }
        ////
    }
    ////
    return returnerStringSearch;
    ////
}

module.exports = searchBasedSqlFunction;