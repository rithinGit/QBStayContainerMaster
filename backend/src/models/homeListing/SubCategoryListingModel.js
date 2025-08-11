const logger = require('../../extraPackage/logger');
const db = require('../../config/database');

const subCategoryListingModel = async (theMainCategory) => {
    ////
    try {
        ////Get keywords first
        const sqlQuery = `
           SELECT
                sub_category_items.sub_cat_items_id,
                sub_category_items.sub_cat_items_name,
                sub_category_items.sub_cat_items_staus,
                master_counter_sub_cat_wise.master_counter_sub_cat_wise_count
            FROM
                sub_category_items
            LEFT JOIN 
                master_counter_sub_cat_wise 
                ON 
                master_counter_sub_cat_wise.master_counter_sub_cat_wise_sub_cat_id = sub_category_items.sub_cat_items_id
            WHERE 
                    sub_category_items.sub_cat_items_main_cat_id = ${theMainCategory}
                AND 
                    sub_category_items.sub_cat_items_staus = 1 
            ORDER BY
                master_counter_sub_cat_wise.master_counter_sub_cat_wise_count DESC 
        `;
        const [dataFetcherSql] = await db.query(sqlQuery);
        if(dataFetcherSql && dataFetcherSql.length > 0){
            return dataFetcherSql;
        }else{
            return null;
        }
        ////
    } catch (error) {
        logger.error("Error in subCategoryListingModel: " + error);
        return null;
    }
    ////
};

module.exports = subCategoryListingModel;