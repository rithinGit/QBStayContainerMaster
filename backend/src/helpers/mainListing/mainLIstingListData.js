const adMasterMainListingData = require('../../models/mainListing/AdMasterMainListModel');
const numberFormat = require('../../utils/forNumberFormatPricing');
const generateUniqueId = require('../../utils/generateUniqueAdIdentity');
const formatDateDifference = require('../../utils/commonDateFormater');
const imageFormatFromTheString = require('../../utils/imgeArrangeFromString');
const createUniqueAdId = require('../../utils/createAdUniqueId');
const logger = require('../../extraPackage/logger');

const mainListingDataReturn = async (
    categoryFilter,locationFilter,checkList,radioList,textBoxList,sliderList,
    dropDownSorter,pageLimiter,districtFilter,searchStringSql,locationSqlValueString,
    qbStayListingExtraQuery,distanceSqlDataString,enableCountOnlyForFilter,superWhereOptizeSql,
    relatedAdsWhere
) => {
    ////int data items
    let superOptimizerWhere = superWhereOptizeSql;
    let groupBySql = "";
    let selectOrCountQuery = "";
    ////
    if (enableCountOnlyForFilter === 1) {
        qbStayListingExtraQuery = ""; // No extra query
        dropDownSorter = ""; // No sorting
        pageLimiter = ""; // No limit
        distanceSqlDataString = ""; // No distance calculation
        selectOrCountQuery = "COUNT(DISTINCT ad_master_main_hold.ad_master_main_id) AS total_records";
    } else {
        selectOrCountQuery = `
            ad_master_title_description.ad_master_title_description_title,
            ad_master_personal_info.ad_master_personal_info_full_name,
            ad_master_main_hold.ad_master_main_id,
            ad_master_main_hold.ad_master_main_main_category,
            ad_master_main_hold.ad_master_main_created_date,
            ad_master_location_hold.ad_master_location_place_name,
            user_upload_images_resized.sr_upld_imgs_rzed_image_location,
            user_upload_images_resized.sr_upld_imgs_rzed_image_name,
            ad_master_custom_form_three.ad_master_custom_form_three_number_value,
            ad_master_last_price_saver.last_price,
            seo_entry_for_ad_data.seo_entry_for_ad_data_seo_url,
            no_breakfast_included_list.included AS breakfast_na
        `;
        groupBySql = `
            GROUP BY 
            ad_master_main_hold.ad_master_main_id, 
            ad_master_title_description.ad_master_title_description_title,
            ad_master_personal_info.ad_master_personal_info_full_name,
            ad_master_main_hold.ad_master_main_main_category,
            ad_master_main_hold.ad_master_main_created_date,
            ad_master_location_hold.ad_master_location_place_name,
            user_upload_images_resized.sr_upld_imgs_rzed_image_location,
            user_upload_images_resized.sr_upld_imgs_rzed_image_name,
            ad_master_custom_form_three.ad_master_custom_form_three_number_value,
            ad_master_last_price_saver.last_price,
            no_breakfast_included_list.included,
            seo_entry_for_ad_data.seo_entry_for_ad_data_seo_url,
            ad_master_location_hold.ad_master_location_lat_long
        `;
    }
    ////Call model get data
    try {
        ////
        let adMasterMainList = await adMasterMainListingData(
            selectOrCountQuery,
            qbStayListingExtraQuery,
            distanceSqlDataString,
            checkList,
            radioList,
            sliderList,
            textBoxList,
            categoryFilter,
            locationFilter,
            districtFilter,
            locationSqlValueString,
            superOptimizerWhere,
            searchStringSql,
            relatedAdsWhere,
            groupBySql,
            dropDownSorter,
            pageLimiter
        );
        ////
        let returnFullListData = [];
        /////When count is on return from here////
        if (enableCountOnlyForFilter === 1 && adMasterMainList) {
            ////
            if(adMasterMainList[0]?.total_records && adMasterMainList[0]?.total_records > 0){
                returnFullListData.push({
                    total_records: adMasterMainList[0]?.total_records,
                });
            }
            ////
            return returnFullListData;
            ////
        }
        ////
        if(adMasterMainList && Array.isArray(adMasterMainList) && adMasterMainList.length > 0){
            ////
            for (const adDataSingle of adMasterMainList) {
                ////
                let singleAdDataItem = {};
                ////Ad category id
                singleAdDataItem['add_master_category_id'] = adDataSingle?.ad_master_main_main_category;
                ////Ad unique id
                //singleAdDataItem['add_master_unique_id'] = adDataSingle?.ad_master_main_id;
                singleAdDataItem['add_master_unique_id'] = createUniqueAdId(
                    adDataSingle?.ad_master_main_id,
                    adDataSingle?.ad_master_main_created_date
                );
                ////Ad title
                singleAdDataItem['add_master_main_title'] = 'No title';
                if(
                    adDataSingle?.ad_master_title_description_title && 
                    adDataSingle?.ad_master_title_description_title.length > 0
                ){
                    singleAdDataItem['add_master_main_title'] = adDataSingle?.ad_master_title_description_title.charAt(0).toUpperCase() + 
                    adDataSingle?.ad_master_title_description_title.slice(1);
                }
                ////Ad cover image
                singleAdDataItem['add_master_cover_image']  = 'images/background_home.jpg';
                if(
                    adDataSingle?.sr_upld_imgs_rzed_image_location && 
                    adDataSingle?.sr_upld_imgs_rzed_image_location.length > 6 && 
                    adDataSingle?.sr_upld_imgs_rzed_image_name &&
                    adDataSingle?.sr_upld_imgs_rzed_image_name.length > 6
                ){
                    ////
                    singleAdDataItem['add_master_cover_image'] = adDataSingle?.sr_upld_imgs_rzed_image_location+'/'+adDataSingle?.sr_upld_imgs_rzed_image_name;
                    ////
                }
                ////Price
                singleAdDataItem['add_master_main_price_vl'] = '0';
                singleAdDataItem['add_master_main_price_vl_format'] = '1';
                if(
                    adDataSingle?.ad_master_custom_form_three_number_value && 
                    adDataSingle?.ad_master_custom_form_three_number_value > 0
                ){
                    singleAdDataItem['add_master_main_price_vl'] = adDataSingle?.ad_master_custom_form_three_number_value;
                    singleAdDataItem['add_master_main_price_vl_format'] = numberFormat(adDataSingle?.ad_master_custom_form_three_number_value, 0);
                }
                ////Last price
                singleAdDataItem['last_price_vl'] = 0;
                singleAdDataItem['last_price_vl_format'] = '1';
                if(
                    adDataSingle?.last_price && 
                    adDataSingle?.last_price > 0
                ){
                    singleAdDataItem['last_price_vl'] = adDataSingle?.last_price;
                    singleAdDataItem['last_price_vl_format'] = numberFormat(adDataSingle?.last_price, 0);
                }
                ////
                singleAdDataItem['add_master_main_location'] = 'No Location';
                if(
                    adDataSingle?.ad_master_location_place_name && 
                    adDataSingle?.ad_master_location_place_name.length > 0
                ){
                    singleAdDataItem['add_master_main_location'] = adDataSingle?.ad_master_location_place_name.replace(/^([^,]*).*$/, "$1");
                }
                ////
                singleAdDataItem['add_master_main_unique_identifier'] = "";
                if(
                    adDataSingle?.ad_master_main_id && 
                    adDataSingle?.ad_master_main_id > 0 && 
                    adDataSingle?.ad_master_main_created_date
                ){
                    singleAdDataItem['add_master_main_unique_identifier'] = generateUniqueId(
                        adDataSingle?.ad_master_main_created_date,
                        adDataSingle?.ad_master_main_id
                    );
                }
                ////
                singleAdDataItem['ad_master_main_created_date'] = 'No Date';
                if(adDataSingle?.ad_master_main_created_date ){
                    singleAdDataItem['ad_master_main_created_date'] = formatDateDifference(adDataSingle?.ad_master_main_created_date);
                }
                ////
                singleAdDataItem['ad_master_main_category_state'] = 0;
                ////
                if(categoryFilter && categoryFilter.length > 4){
                    ////
                    singleAdDataItem['ad_master_main_category_state'] = 1;
                    ////
                }
                ////No breakfast
                singleAdDataItem['breakfast_na'] = 0;
                if(adDataSingle?.breakfast_na != null && adDataSingle?.breakfast_na == 1){
                    singleAdDataItem['breakfast_na'] = 1;
                }
                //// Extra qb stay rating
                singleAdDataItem['ad_master_hotel_star_rating'] = 0;
                //// 193 maps to 1 and 197 maps to 5
                if (adDataSingle?.star_rating !== undefined) {
                    const starRating = adDataSingle.star_rating;
                    const starMap = { 193: 1, 194: 2, 195: 3, 196: 4, 197: 5 };
                    if (starMap.hasOwnProperty(starRating)) {
                        singleAdDataItem['ad_master_hotel_star_rating'] = starMap[starRating];
                    }
                }
                ////From distance
                singleAdDataItem['distance_from_location'] = null;
                if (
                    adDataSingle?.distance_from_location && 
                    adDataSingle?.distance_from_location >= 0
                ) {
                    singleAdDataItem['distance_from_location'] = adDataSingle?.distance_from_location ? parseFloat(adDataSingle.distance_from_location.toFixed(1)) : 0;
                }
                ////Seo url
                singleAdDataItem['ad_master_seo_url'] = '';
                if(
                    adDataSingle?.seo_entry_for_ad_data_seo_url && 
                    adDataSingle?.seo_entry_for_ad_data_seo_url.length > 0
                ){
                    singleAdDataItem['ad_master_seo_url'] = adDataSingle?.seo_entry_for_ad_data_seo_url;
                }
                ////Image list
                singleAdDataItem['ad_image_list_array'] = [];
                if(
                    adDataSingle?.all_image_names && 
                    adDataSingle?.sr_upld_imgs_rzed_image_location && 
                    adDataSingle?.all_image_names.length > 0 &&
                    adDataSingle?.sr_upld_imgs_rzed_image_location.length > 4
                ){
                    ////
                    let currentCoverImage = adDataSingle?.sr_upld_imgs_rzed_image_name;
                    let theProccessedImageList = await imageFormatFromTheString(
                        adDataSingle?.all_image_names,
                        adDataSingle?.sr_upld_imgs_rzed_image_location,
                        currentCoverImage
                    );
                    ////
                    singleAdDataItem['ad_image_list_array'] = theProccessedImageList;
                }
                ////
                returnFullListData.push(singleAdDataItem);
                ////
            }
            ////
        }
        ////
        return returnFullListData;
        ////
    } catch (error) {
        ////
        logger.warn('Server error main listing data - ', error);
        return null;
        ////
    }
    ////
}

module.exports = mainListingDataReturn;


