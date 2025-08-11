const logger = require('../../extraPackage/logger');
const db = require('../../config/database');

const sliderListingModel = async (typeOfDevice) => {
    ////
    try {
        ////Get keywords first
        const sqlQuery = `
           SELECT
                gallery_list_home_page.gallery_list_home_page_link_type,
                gallery_list_home_page.gallery_list_home_page_link,
                gallery_list_home_page.gallery_list_home_page_external_url,
                gallery_list_home_page.gallery_list_home_page_image_name,
                gallery_list_home_page.gallery_list_home_page_category
            FROM 
                gallery_list_home_page
            WHERE 
                    gallery_list_home_page.gallery_list_home_page_type = ${typeOfDevice}
                AND 
                    gallery_list_home_page.gallery_list_home_page_status = 1 
            ORDER BY gallery_list_home_page.gallery_list_home_page_serial ASC  
            LIMIT 10
        `;
        const [dataFetcherSql] = await db.query(sqlQuery);
        if(dataFetcherSql && dataFetcherSql.length > 0){
            return dataFetcherSql;
        }else{
            return null;
        }
        ////
    } catch (error) {
        logger.error("Error in sliderListingModel: " + error);
        return null;
    }
    ////
};

module.exports = sliderListingModel;