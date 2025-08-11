const logger = require('../../extraPackage/logger');
const db = require('../../config/database');

const detailPageMainModel = async (theAdUniqueId, adUniqueDate) => {
    ////
    try {
        ////Get keywords first
        const sqlQuery = `
            SELECT
                ad_master_main_hold.ad_master_main_created_date,
                ad_master_main_hold.ad_master_main_id,
                ad_master_main_hold.ad_master_main_sold_state,
                ad_master_main_hold.ad_master_main_main_category,
                ad_master_personal_info.ad_master_personal_info_full_name,
                ad_master_personal_info.ad_master_personal_info_phone_number,
                ad_master_personal_info.ad_master_personal_info_phone_public,
                ad_master_location_hold.ad_master_location_place_name,
                ad_master_location_hold.ad_master_location_lat_long,
                ad_master_title_description.ad_master_title_description_description,
                ad_master_title_description.ad_master_title_description_title,
                ad_master_location_hold.ad_master_location_full_address,
                users.id,
                users.email,
                users.created_at,
                use_avatar_image_master.use_avatar_image_master_url,
                ad_master_main_hold.ad_master_main_status,
                ad_master_google_static_image.ad_master_google_static_image_name,
                users_account_verified_state.users_account_verified_state_current_state,
                ad_master_ad_total_view_counter.ad_master_ad_total_v_count_counter,
                main_category_items.main_cat_items_name,
                sub_category_items.sub_cat_items_name,
                seo_entry_for_ad_data.seo_entry_for_ad_data_seo_url,
                seo_entry_for_ad_data.seo_entry_for_ad_data_custom_title,
                seo_entry_for_ad_data.seo_entry_for_ad_data_seo_title,
                seo_entry_for_ad_data.seo_entry_for_ad_data_seo_description,
                ad_master_last_price_saver.last_price,
                no_breakfast_included_list.included AS breakfast_na      
            FROM
                ad_master_main_hold
            INNER JOIN 
                ad_master_personal_info 
            ON 
                ad_master_personal_info.ad_master_personal_info_ad_id = ad_master_main_hold.ad_master_main_id
            INNER JOIN 
                ad_master_location_hold 
            ON 
                ad_master_location_hold.ad_master_location_ad_id = ad_master_main_hold.ad_master_main_id
            INNER JOIN 
                ad_master_title_description 
            ON 
                ad_master_title_description.ad_master_title_description_ad_id = ad_master_main_hold.ad_master_main_id
            INNER JOIN 
                users 
            ON 
                ad_master_main_hold.ad_master_main_user_id = users.id 
            LEFT JOIN 
                use_avatar_image_master
            ON 
                use_avatar_image_master.use_avatar_image_master_user_id = users.id 
            LEFT JOIN 
                ad_master_google_static_image 
            ON 
                ad_master_google_static_image.ad_master_google_static_ad_id = ad_master_main_hold.ad_master_main_id 
            LEFT JOIN
                users_account_verified_state 
            ON
                users_account_verified_state.users_account_verified_state_user_id = users.id 
            LEFT JOIN 
                ad_master_ad_total_view_counter 
            ON 
                ad_master_ad_total_view_counter.ad_master_ad_total_v_count_ad_id = ad_master_main_hold.ad_master_main_id  
            LEFT JOIN 
                sub_category_items 
            ON 
                sub_category_items.sub_cat_items_id = ad_master_main_hold.ad_master_main_sub_category   
            LEFT JOIN 
                main_category_items 
            ON 
                main_category_items.main_cat_items_id = ad_master_main_hold.ad_master_main_main_category 
            LEFT JOIN 
                seo_entry_for_ad_data 
            ON 
                seo_entry_for_ad_data.seo_entry_for_ad_data_ad_id = ad_master_main_hold.ad_master_main_id 
            LEFT OUTER JOIN
                ad_master_last_price_saver 
            ON 
                ad_master_last_price_saver.ads_id = ad_master_main_hold.ad_master_main_id 
            LEFT JOIN 
                no_breakfast_included_list 
            ON 
                no_breakfast_included_list.ads_id = ad_master_main_hold.ad_master_main_id    
            WHERE 
                ad_master_main_hold.ad_master_main_id = ${theAdUniqueId}
                AND 
                date(ad_master_main_hold.ad_master_main_created_date) = ${adUniqueDate}
            LIMIT 1
        `;
        ////
        const [dataFetcherSql] = await db.query(sqlQuery);
        if(dataFetcherSql && dataFetcherSql.length > 0){
            return dataFetcherSql;
        }else{
            return null;
        }
        ////
    } catch (error) {
        logger.error("Error in detailPageMainModel: " + error);
        return null;
    }
    ////
};

module.exports = detailPageMainModel;