
const enableQbStaySqlFunction = (enableQbStayExtra) => {
    ////
    let returnSqlForQbStayExtra = '';
    ////
    if(enableQbStayExtra && enableQbStayExtra?.enable_qb_stay_lisiting){
        ////
        enableQbStayExtra = enableQbStayExtra?.enable_qb_stay_lisiting;
        ////
        if(enableQbStayExtra == 1){
            ////
            returnSqlForQbStayExtra = `, 
            (
                SELECT 
                    ad_master_custom_form_one_value_id 
                FROM 
                    ad_master_custom_form_one 
                WHERE 
                    ad_master_custom_form_one_attribute_id = 47 
                AND 
                    ad_master_custom_form_one_ad_id = ad_master_main_hold.ad_master_main_id
                )   AS star_rating,
                (
                    SELECT 
                        JSON_ARRAYAGG(
                            user_upload_images_resized.sr_upld_imgs_rzed_image_name
                        ) 
                    FROM 
                        ad_master_image_hold 
                    LEFT OUTER JOIN 
                        user_upload_images_resized 
                        ON ad_master_image_hold.ad_master_image_hold_image_id = user_upload_images_resized.sr_upld_imgs_rzed_id
                    WHERE 
                        ad_master_image_hold.ad_master_image_hold_ad_id = ad_master_main_hold.ad_master_main_id 
                    AND 
                        ad_master_image_hold.ad_master_image_hold_status = 1
                )   AS all_image_names
            `;
            ////
        }
        ////
    }
    ////
    return returnSqlForQbStayExtra;
    ////
};

module.exports = enableQbStaySqlFunction;