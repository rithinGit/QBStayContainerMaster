const logger = require('../../extraPackage/logger');
const db = require('../../config/database');

const detailPageImageModel = async (theAdUniqueId) => {
    ////
    try {
        ////Get keywords first
        const sqlQuery = `
            SELECT
				user_upload_images_resized.sr_upld_imgs_rzed_image_location,
				user_upload_images_resized.sr_upld_imgs_rzed_image_name
			FROM
				ad_master_image_hold
			INNER JOIN 
				user_upload_images_resized 
			ON 
				ad_master_image_hold.ad_master_image_hold_image_id = user_upload_images_resized.sr_upld_imgs_rzed_id 
			WHERE 
					ad_master_image_hold.ad_master_image_hold_ad_id = ${theAdUniqueId}
				AND
					ad_master_image_hold.ad_master_image_hold_status = 1 
			ORDER BY ad_master_image_hold.ad_master_image_hold_cover_state DESC 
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
        logger.error("Error in detailPageImageModel: " + error);
        return null;
    }
    ////
};

module.exports = detailPageImageModel;