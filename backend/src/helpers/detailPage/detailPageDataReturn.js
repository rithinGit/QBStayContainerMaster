
const logger = require('../../extraPackage/logger');
const detailPageMainModel = require('../../models/detailPage/DetailPageMainModel');
const numberFormat = require('../../utils/forNumberFormatPricing');
const arrangeDateInCommonFormat = require('../../utils/arrangeDateInCommonFormat');
const createUniqueUserId = require('../../utils/createUniqueUserId');
const createUniqueAdId = require('../../utils/createAdUniqueId');
const staticDetailPageMapData = require('./theStaticMapDetailPage');
const {
    detailPageFormsOneModel,
    detailPageFormsTwoModel,
    detailPageFormsThreeModel
} = require('../../models/detailPage/DetailPageFormsModel');
const detailPageImageModel = require('../../models/detailPage/DetailPageImageModel');
const hostUserDetailModel = require('../../models/detailPage/DetailPageHostDataModel');
const bookingPriceManager = require('../bookingItem/bookingPriceManager');
const { adViewCounterHelper } = require('../counterItems/adViewCounterHelper');


const detailPageDataReturn = async (requestObject) => {
    ////Get the request data
    let theAdIdComes = 0;
    if(requestObject?.adUniqueId){
        theAdIdComes = requestObject?.adUniqueId;
    }else{
        logger.error("Error in detailPageDataReturn: ", "Invalid request object");
        return null;
    }
    ////If reserve on
    let reserveOn = null;
    if(requestObject?.reserve && Object.keys(requestObject?.reserve).length > 0){
        reserveOn = requestObject?.reserve;
    }
    ////Make string first from number
    theAdIdComes = theAdIdComes.toString();
    ////Get everything after the 8th character (i.e., index 8 to the end)
    let theAdUniqueId = theAdIdComes.substr(8);
    ////Update countere here
    try {
        const counterUpdate = adViewCounterHelper(theAdUniqueId);
    } catch (error) {
        ////
        logger.error("Error in detailPageDataReturn counter update: ", error);
        return null;
    }
    ////Get the first 8 characters (i.e., index 0 to 8)
    let adUniqueDate = theAdIdComes.substr(0, 8);
    ////
    try {
        ////
        if(theAdUniqueId.length > 0 && adUniqueDate.length > 4){
            ////
            const theMainDataSet = await detailPageMainModel(theAdUniqueId, adUniqueDate);
            ////
            if (!theMainDataSet || theMainDataSet.length === 0) return null;
            ////
            const ad = theMainDataSet[0];
            const current_ad_status = ad?.ad_master_main_status;
            if (current_ad_status !== 1) return null;
            ////Form 1 2 3 items here
            let formOneItems   = await detailPageFormsOneModel(theAdUniqueId);
            let formTwoItems   = await detailPageFormsTwoModel(theAdUniqueId);
            let formThreeItems = await detailPageFormsThreeModel(theAdUniqueId);
            let imgaeForAdData = await detailPageImageModel(theAdUniqueId);
            let hostUserData   = await hostUserDetailModel(theAdUniqueId);
            ////Need only qb stay items
            if(!ad?.ad_master_main_main_category || ad?.ad_master_main_main_category != 18){
                return null;
            }
            ////
            const theDataHolderMainData = {
                ad_details_page_ad_id: createUniqueAdId(ad?.ad_master_main_id, ad?.ad_master_main_created_date),
                ad_current_status_here: current_ad_status,
                ad_details_page_ad_unique_id: ad?.ad_master_main_id,
                ad_details_page_ad_category_id: ad?.ad_master_main_main_category,
                ad_details_page_ad_date_created: arrangeDateInCommonFormat(ad?.ad_master_main_created_date),
                ad_details_page_ad_solded_state: ad?.ad_master_main_sold_state,
                ad_details_page_ad_user_name: ad?.ad_master_personal_info_full_name,
                ad_details_page_ad_user_phone: 'na',
                ad_details_page_ad_views_count: ad?.ad_master_ad_total_v_count_counter > 0 ? ad?.ad_master_ad_total_v_count_counter : 'NA',
                ad_owner_verification_state: [1, 2].includes(ad?.users_account_verified_state_current_state) ? ad?.users_account_verified_state_current_state : 0,
                ad_main_category_name: ad?.main_cat_items_name?.length > 0 ? ad?.main_cat_items_name : '',
                ad_sub_category_name: ad?.sub_cat_items_name?.length > 0 ? ad?.sub_cat_items_name : '',
                ad_details_page_ad_phno_vsblty: ad?.ad_master_personal_info_phone_public,
                ad_details_page_ad_product_place: ad?.ad_master_location_place_name?.length > 0
                ? ad?.ad_master_location_place_name.split(',')[0].substring(0, 14)
                : 'No Location',
                ad_details_page_ad_ad_description: ad?.ad_master_title_description_description,
                ad_details_page_ad_ad_title: ad?.ad_master_title_description_title,
                ad_details_page_ad_product_address: (ad?.ad_master_location_full_address?.length > 0 && ad?.ad_master_location_full_address !== 'na')
                ? ad?.ad_master_location_full_address
                : ad?.ad_master_location_place_name,
                ad_details_page_ad_user_created: arrangeDateInCommonFormat(ad?.created_at),
                ad_details_page_product_price_v: 0,
                add_master_main_price_vl_format: '1',
                last_price_vl: ad?.last_price > 0 ? ad?.last_price : 0,
                last_price_vl_format: ad?.last_price > 0 ? numberFormat(ad?.last_price) : 0,
                add_master_main_breakfast_na: ad?.breakfast_na === 1 ? 1 : 0,
                ad_details_user_avatar: ad?.use_avatar_image_master_url?.length > 4 ? ad?.use_avatar_image_master_url : 'images/avatar_dummy.png',
                ad_details_page_user_id_std: ad?.id,
                ad_details_page_user_unique_id: createUniqueUserId(ad?.id, ad?.created_at),
                ad_details_page_lat_long: ad?.ad_master_location_lat_long,
                seo_data_url: '',
                seo_data_title: '',
                seo_data_meta_title: '',
                seo_data_meta_descr: ''
            };
            // Set phone number if public
            if(ad?.ad_master_personal_info_phone_number.length > 8){
                theDataHolderMainData.ad_details_page_ad_user_phone = '+91 ' + ad?.ad_master_personal_info_phone_number;
            }
            ////Google Static Image URLs
            const staticMap = staticDetailPageMapData(
                ad?.ad_master_google_static_image_name,
                ad?.ad_master_location_lat_long,
                ad?.ad_master_location_place_name
            );
            // Ensure staticMap is valid and contains the required properties
            if (staticMap && staticMap.staticApiMapUrlValue?.length > 4 && staticMap.staticApiMapUrlHrefs?.length > 4) {
                theDataHolderMainData.static_api_map_url_value = staticMap.staticApiMapUrlValue;
                theDataHolderMainData.static_api_map_url_hrefs = staticMap.staticApiMapUrlHrefs;
            } else {
                theDataHolderMainData.static_api_map_url_value = "";
                theDataHolderMainData.static_api_map_url_hrefs = "";
            }
            //SEO Data
            theDataHolderMainData.seo_data_title = theDataHolderMainData.ad_details_page_ad_ad_title;
            theDataHolderMainData.seo_data_meta_title = theDataHolderMainData.ad_details_page_ad_ad_title;
            theDataHolderMainData.seo_data_meta_descr = theDataHolderMainData.ad_details_page_ad_ad_description;
            if (ad?.seo_entry_for_ad_data_seo_url?.length > 5) {
                theDataHolderMainData.seo_data_url = ad?.seo_entry_for_ad_data_seo_url;
                if (ad?.seo_entry_for_ad_data_custom_title?.length > 4) {
                    theDataHolderMainData.seo_data_title = ad?.seo_entry_for_ad_data_custom_title;
                }
                if (ad?.seo_entry_for_ad_data_seo_title?.length > 4) {
                    theDataHolderMainData.seo_data_meta_title = ad?.seo_entry_for_ad_data_seo_title;
                }
                if (ad?.seo_entry_for_ad_data_seo_description?.length > 4) {
                    theDataHolderMainData.seo_data_meta_descr = ad?.seo_entry_for_ad_data_seo_description;
                }
            }
            ////Start building the final return object
            let returnArrayAdModel = {
                ad_details_hold_main_data: theDataHolderMainData,
                ad_details_hold_form_buffer: [],
                ad_details_hold_image_data: [],
                ad_details_hold_host_information: {}
            };
            // Handle formOneItems
            if (Array.isArray(formOneItems) && formOneItems.length > 0) {
                formOneItems.forEach(item => {
                    returnArrayAdModel.ad_details_hold_form_buffer.push({
                        the_attribute_name: item.attributes_master_name,
                        the_attribute_value: item.attributes_listing_name
                    });
                });
            }
            // Handle formTwoItems
            if (Array.isArray(formTwoItems) && formTwoItems.length > 0) {
                formTwoItems.forEach(item => {
                    returnArrayAdModel.ad_details_hold_form_buffer.push({
                        the_attribute_name: item.attributes_master_name,
                        the_attribute_value: item.ad_master_custom_form_two_value
                    });
                });
            }
            // Handle formThreeItems
            if (Array.isArray(formThreeItems) && formThreeItems.length > 0) {
                formThreeItems.forEach(item => {
                    const attrName = item.attributes_master_name;
                    const attrValue = item.ad_master_custom_form_three_number_value;
                    // If the attribute is price (attribute ID 28 or 29)
                    if ([28, 29].includes(item.ad_master_custom_form_three_attribute_id)) {
                        returnArrayAdModel.ad_details_hold_main_data.ad_details_page_product_price_v = attrValue;
                        if (attrValue > 0) {
                            returnArrayAdModel.ad_details_hold_main_data.add_master_main_price_vl_format = numberFormat(attrValue);
                        }
                    } else {
                        returnArrayAdModel.ad_details_hold_form_buffer.push({
                            the_attribute_name: attrName,
                            the_attribute_value: attrValue
                        });
                    }
                });
            }
            // Handle image data
            if (Array.isArray(imgaeForAdData) && imgaeForAdData.length > 0) {
                imgaeForAdData.forEach(arrayRepeatData => {
                    let customArrayHold = {
                        image_full_location: arrayRepeatData.sr_upld_imgs_rzed_image_location + '/' + arrayRepeatData.sr_upld_imgs_rzed_image_name,
                        image_full_name_opt: arrayRepeatData.sr_upld_imgs_rzed_image_name
                    };
                    returnArrayAdModel.ad_details_hold_image_data.push(customArrayHold);
                });
            }
            // Handle host data
            if(ad){
                ////Extract basic host info from ad
                const ad_master_host_name = ad?.ad_master_personal_info_full_name || "";
                const ad_master_host_email = ad?.email || "";
                const ad_master_host_phone = ad?.ad_master_personal_info_phone_number || "";
                const ad_master_host_user_created = arrangeDateInCommonFormat(ad?.created_at) || "";
                const ad_master_host_avatar = ad?.use_avatar_image_master_url || "";
                // Default values
                let ad_master_host_facebook = "";
                let ad_master_host_instagram = "";
                let ad_master_host_total_vote = 0;
                let ad_master_host_number_vote = 0;
                let ad_master_host_current_rating = 0;
                // Check if host user data is available
                if (hostUserData?.ad_master_main_id) {
                    ad_master_host_facebook = hostUserData?.user_social_account_data_fb_facebook_id || "";
                    ad_master_host_instagram = hostUserData?.user_social_account_data_insta_instagram_id || "";
                    ////
                    ad_master_host_total_vote = parseInt(hostUserData?.user_profile_voting_master_total_vote) || 0;
                    ad_master_host_number_vote = parseInt(hostUserData?.user_profile_voting_master_number_of_votes) || 0;

                    if (ad_master_host_total_vote > 0 && ad_master_host_number_vote > 0) {
                        ad_master_host_current_rating = ad_master_host_total_vote / ad_master_host_number_vote;
                    }
                }
                // Assign all data to return object
                returnArrayAdModel.ad_details_hold_host_information = {
                    ad_master_host_name,
                    ad_master_host_email,
                    ad_master_host_phone,
                    ad_master_host_user_created,
                    ad_master_host_avatar,
                    ad_master_host_facebook,
                    ad_master_host_instagram,
                    ad_master_host_total_vote,
                    ad_master_host_number_vote,
                    ad_master_host_current_rating
                };
                ////
            }
            ////When reserve on
            if(reserveOn){
                ////
                reserveOn.adUniqueId = theAdIdComes;
                returnArrayAdModel.ad_details_reserve_data = await bookingPriceManager(reserveOn);
                ////
            }
            ////
            return returnArrayAdModel;
            ////
        }else{
            ////
            logger.error("Error in detailPageDataReturn: ", "Ad ID is not valid");
            return null;
        }
        ////
    } catch (error) {
        logger.error("Error in iconicLocationDataReturn: ", error);
        return null;
    }
    ////
}

module.exports = detailPageDataReturn;