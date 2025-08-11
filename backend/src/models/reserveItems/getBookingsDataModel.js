const logger = require('../../extraPackage/logger');
const db = require('../../config/database');
const pageLimiterSqlFunction = require('../../helpers/mainListing/pageManipulation');

const getBookingsDataModel = async (theBookingId , filterData) => {
    ////Global condition
    const bookingPageLimit = 9; ////Global page limiter for list
    let theLimitQuery = "";
    ////For single booking info
    let singleBookingSql = "";
    if(theBookingId && theBookingId > 0){
        singleBookingSql = ` WHERE qb_stay_booking_master.id = ${theBookingId}`;
        theLimitQuery = ` LIMIT 1`;
    }
    ////For multiple booking info
    let sortableBookingSql = "";
    let theWhereCondition = "";
    let loginUserCondition = "";
    if(filterData){
        ////
        if(filterData?.userId && filterData?.userId > 0){
            ////
            loginUserCondition = ` qb_stay_booking_master.user_id = ${filterData?.userId}`;
            ////
        }else{
            logger.error("Without user this not worked.");
            return null;
        }
        ////
        singleBookingSql = "";
        theLimitQuery = pageLimiterSqlFunction(filterData, bookingPageLimit);
        ////
        if(filterData?.the_status_of_booking && filterData?.the_status_of_booking > 0){
            ////
            switch(filterData?.the_status_of_booking){
                case 1:
                    theWhereCondition = ` qb_stay_booking_date.start_date > CURDATE()`;
                    break;
                case 2:
                    theWhereCondition = ` CURDATE() BETWEEN qb_stay_booking_date.start_date AND qb_stay_booking_date.end_date`;
                    break;
                case 3:
                    theWhereCondition = ` qb_stay_booking_date.end_date < CURDATE()`;
                    break;
                default:
                    theWhereCondition = "";
                    break;
            }
            ////
        }
        ////
        if(loginUserCondition && loginUserCondition.length > 0 && theWhereCondition && theWhereCondition.length > 0){
            ////
            theWhereCondition = ` WHERE `+loginUserCondition+` AND `+theWhereCondition;
            ////
        }else{
            ////
            logger.error("The where condition not found.");
            return null;
            ////
        }
        ////
        if(filterData?.sortable_sort_by_data && filterData?.sortable_sort_by_data > 0){
            ////
            switch(filterData?.sortable_sort_by_data){
                case 1:
                    sortableBookingSql = ` ORDER BY qb_stay_booking_date.start_date ASC`;
                    break;
                case 2:
                    sortableBookingSql = ` ORDER BY qb_stay_booking_master.created_at ASC`;
                    break;
                case 3:
                    sortableBookingSql = ` ORDER BY qb_stay_booking_main_pricing.price_after_tax ASC`;
                    break;
                case 4:
                    sortableBookingSql = ` ORDER BY qb_stay_booking_main_pricing.price_after_tax DESC`;
                    break;
                default:
                    sortableBookingSql = "";
                    break;
            }
            ////
        }
        ////
    }
    ////
    try {
        ////Get keywords first
        const sqlQuery = `
           SELECT
                ad_master_main_hold.ad_master_main_id,
                ad_master_main_hold.ad_master_main_created_date,
                qb_stay_booking_master.id,
                qb_stay_booking_master.created_at,
                (
                    SELECT
                        ad_master_custom_form_one_value_id
                    FROM
                        ad_master_custom_form_one
                    WHERE
                        ad_master_custom_form_one_attribute_id = 47
                        AND ad_master_custom_form_one_ad_id = ad_master_main_hold.ad_master_main_id
                ) AS star_rating,
                (
                    SELECT
                        JSON_ARRAYAGG(user_upload_images_resized.sr_upld_imgs_rzed_image_name)
                    FROM
                        ad_master_image_hold
                        LEFT OUTER JOIN user_upload_images_resized ON ad_master_image_hold.ad_master_image_hold_image_id = user_upload_images_resized.sr_upld_imgs_rzed_id
                    WHERE
                        ad_master_image_hold.ad_master_image_hold_ad_id = ad_master_main_hold.ad_master_main_id
                        AND ad_master_image_hold.ad_master_image_hold_status = 1
                ) AS all_image_names,
                user_upload_images_resized.sr_upld_imgs_rzed_image_location,
                user_upload_images_resized.sr_upld_imgs_rzed_image_name,
                ad_master_title_description.ad_master_title_description_title,
                ad_master_location_hold.ad_master_location_full_address,
                qb_stay_booking_guests.no_of_rooms,
                qb_stay_booking_guests.adults,
                qb_stay_booking_main_pricing.number_of_nights,
                qb_stay_booking_main_pricing.price_after_tax,
                qb_stay_booking_date.start_date,
                qb_stay_booking_date.end_date,
                qb_stay_booking_master.status,
                no_breakfast_included_list.included AS breakfast_na,
                users.id AS user_id,
                users.email,
                users.name,
                users.created_at AS user_created_at,
                use_avatar_image_master.use_avatar_image_master_url,
                seo_entry_for_ad_data.seo_entry_for_ad_data_seo_url
            FROM
                qb_stay_booking_master
                INNER JOIN ad_master_main_hold ON ad_master_main_hold.ad_master_main_id = qb_stay_booking_master.hotel_id
                LEFT JOIN ad_master_location_hold ON ad_master_location_hold.ad_master_location_ad_id = ad_master_main_hold.ad_master_main_id
                LEFT JOIN qb_stay_booking_guests ON qb_stay_booking_guests.booking_master_id = qb_stay_booking_master.id
                LEFT JOIN qb_stay_booking_main_pricing ON qb_stay_booking_main_pricing.booking_master_id = qb_stay_booking_master.id
                LEFT JOIN qb_stay_booking_date ON qb_stay_booking_date.booking_master_id = qb_stay_booking_master.id 
                LEFT JOIN ad_master_image_hold ON ad_master_image_hold.ad_master_image_hold_ad_id = ad_master_main_hold.ad_master_main_id AND ad_master_image_hold.ad_master_image_hold_cover_state = 1
                LEFT JOIN user_upload_images_resized ON ad_master_image_hold.ad_master_image_hold_image_id = user_upload_images_resized.sr_upld_imgs_rzed_id 
                LEFT OUTER JOIN ad_master_title_description ON ad_master_title_description.ad_master_title_description_ad_id = ad_master_main_hold.ad_master_main_id 
                LEFT JOIN no_breakfast_included_list ON no_breakfast_included_list.ads_id = ad_master_main_hold.ad_master_main_id 
                LEFT JOIN users ON ad_master_main_hold.ad_master_main_user_id = users.id 
                LEFT JOIN use_avatar_image_master ON use_avatar_image_master.use_avatar_image_master_user_id = users.id 
                LEFT JOIN seo_entry_for_ad_data ON seo_entry_for_ad_data.seo_entry_for_ad_data_ad_id = ad_master_main_hold.ad_master_main_id
            ${singleBookingSql} 
            ${theWhereCondition}
            ${sortableBookingSql}
            ${theLimitQuery}
        `;
        const [dataFetcherSql] = await db.query(sqlQuery);
        if(singleBookingSql && singleBookingSql.length > 3){
            if(dataFetcherSql && dataFetcherSql[0] && dataFetcherSql[0].id){
                return dataFetcherSql[0];
            }else{
                return null;
            }
        }else{
            if(dataFetcherSql && dataFetcherSql.length > 0){
                return dataFetcherSql;
            }else{
                return null;
            }
        }
        ////
    } catch (error) {
        logger.error("Error in getBookingsDataModel: " + error);
        return null;
    }
    ////
};

module.exports = getBookingsDataModel;