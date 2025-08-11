const db = require('../../config/database');
const logger = require('../../extraPackage/logger');

const adMasterMainListingData = async (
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
    locationValueFiter,
    superOptimizerWhere,
    searchStringSql,
    relatedAdsWhere,
    groupBySql,
    dropDownSorter,
    pageLimiter
) => {
    ////
    try {
        const sqlQuery = `
            SELECT
                ${selectOrCountQuery}
                ${qbStayListingExtraQuery}
                ${distanceSqlDataString}
            FROM ad_master_main_hold
            LEFT OUTER JOIN ad_master_location_hold 
                ON ad_master_location_hold.ad_master_location_ad_id = ad_master_main_hold.ad_master_main_id
            LEFT OUTER JOIN ad_master_personal_info 
                ON ad_master_personal_info.ad_master_personal_info_ad_id = ad_master_main_hold.ad_master_main_id
            LEFT OUTER JOIN ad_master_title_description 
                ON ad_master_title_description.ad_master_title_description_ad_id = ad_master_main_hold.ad_master_main_id
            LEFT OUTER JOIN ad_master_image_hold 
                ON ad_master_image_hold.ad_master_image_hold_ad_id = ad_master_main_hold.ad_master_main_id 
                AND ad_master_image_hold.ad_master_image_hold_cover_state = 1
            LEFT OUTER JOIN user_upload_images_resized 
                ON ad_master_image_hold.ad_master_image_hold_image_id = user_upload_images_resized.sr_upld_imgs_rzed_id
            LEFT OUTER JOIN ad_master_custom_form_three 
                ON ad_master_custom_form_three.ad_master_custom_form_three_ad_id = ad_master_main_hold.ad_master_main_id 
                AND ad_master_custom_form_three.ad_master_custom_form_three_attribute_id IN (29 , 28)
            LEFT OUTER JOIN ad_master_last_price_saver
                ON ad_master_last_price_saver.ads_id = ad_master_main_hold.ad_master_main_id
            LEFT JOIN no_breakfast_included_list 
                ON no_breakfast_included_list.ads_id = ad_master_main_hold.ad_master_main_id 
            LEFT JOIN seo_entry_for_ad_data 
                ON seo_entry_for_ad_data.seo_entry_for_ad_data_ad_id = ad_master_main_hold.ad_master_main_id 
            ${checkList} ${radioList} ${sliderList} ${textBoxList}
            WHERE ad_master_main_hold.ad_master_main_status = 1
                AND ad_master_main_hold.ad_master_main_admin_verified = 1
                AND ad_master_main_hold.ad_master_main_sold_state = 0
                ${categoryFilter} ${locationFilter} ${districtFilter} ${locationValueFiter}
                ${superOptimizerWhere} ${searchStringSql} ${relatedAdsWhere} 
            ${groupBySql}
            ${dropDownSorter}
            ${pageLimiter};
        `;
        ////
        const [dataFetcherSql] = await db.query(sqlQuery);
        ////
        return dataFetcherSql;
        ////
    } catch (error) {
        logger.warn('Server error main listing model - ', error);
        return null;
    }
    ////
}

module.exports = adMasterMainListingData;