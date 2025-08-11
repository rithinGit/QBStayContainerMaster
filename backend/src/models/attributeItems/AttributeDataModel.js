const logger = require('../../extraPackage/logger');
const db = require('../../config/database');

const AttributeDataModel = async (subCategoryId) => {
    ////
    ////
    try {
        ////Get keywords first
        const sqlQuery = `
            SELECT
                attributes_listing_items.attributes_listing_id,
                attributes_master.attributes_master_id,
                attributes_master.attributes_master_name,
                attributes_listing_items.attributes_listing_name,
                attributes_master.attributes_master_ui_op_close_state,
                attributes_master.attributes_master_ui_custom_type 
            FROM 
                master_template_relation
            INNER JOIN 
                attributes_listing_items 
            ON 
                master_template_relation.master_template_relation_atb_listing_id = attributes_listing_items.attributes_listing_id 
            INNER JOIN 
                attributes_master 
            ON 
                master_template_relation.master_template_relation_atb_master_id = attributes_master.attributes_master_id 
            INNER JOIN 
                sub_category_items 
            ON 
                master_template_relation.master_template_relation_sub_cat_id = sub_category_items.sub_cat_items_id 
            WHERE 
                master_template_relation.master_template_relation_sub_cat_id = ${subCategoryId}
            AND 
                attributes_master.attributes_master_status = 1 
            AND 
                attributes_master.attributes_master_ui_visibility = 1 
            ORDER BY 
                attributes_master.attributes_master_ui_view_order ASC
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
        logger.error("Error in attributeDataModel: " + error);
        return null;
    }
    ////
};

module.exports = AttributeDataModel;