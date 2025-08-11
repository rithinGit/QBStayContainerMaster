const logger = require('../../extraPackage/logger');
const db = require('../../config/database');

const detailPageFormsOneModel = async (theAdUniqueId) => {
    ////
    try {
        ////Get keywords first
        const sqlQuery = `
            SELECT
				attributes_master.attributes_master_name,
				attributes_listing_items.attributes_listing_name
			FROM
				ad_master_custom_form_one
			INNER JOIN 
				attributes_master 
			ON 
				ad_master_custom_form_one.ad_master_custom_form_one_attribute_id = attributes_master.attributes_master_id
			INNER JOIN 
				attributes_listing_items 
			ON 
				ad_master_custom_form_one.ad_master_custom_form_one_value_id = attributes_listing_items.attributes_listing_id 
			WHERE 
				ad_master_custom_form_one.ad_master_custom_form_one_ad_id = ${theAdUniqueId}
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
        logger.error("Error in detailPageFormsOneModel: " + error);
        return null;
    }
    ////
};

const detailPageFormsTwoModel = async (theAdUniqueId) => {
    ////
    try {
        ////Get keywords first
        const sqlQuery = `
            SELECT
				ad_master_custom_form_two.ad_master_custom_form_two_value,
				attributes_master.attributes_master_name
			FROM
				ad_master_custom_form_two
			INNER JOIN 
				attributes_master 
			ON 
				ad_master_custom_form_two.ad_master_custom_form_two_attribute_id = attributes_master.attributes_master_id 
			WHERE 
				ad_master_custom_form_two.ad_master_custom_form_two_ad_id = ${theAdUniqueId}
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
        logger.error("Error in detailPageFormsTwoModel: " + error);
        return null;
    }
    ////
};

const detailPageFormsThreeModel = async (theAdUniqueId) => {
    ////
    try {
        ////Get keywords first
        const sqlQuery = `
            SELECT
    			ad_master_custom_form_three.ad_master_custom_form_three_attribute_id,
				ad_master_custom_form_three.ad_master_custom_form_three_number_value,
				attributes_master.attributes_master_name
			FROM
				ad_master_custom_form_three
			INNER JOIN 
				attributes_master 
			ON 
				ad_master_custom_form_three.ad_master_custom_form_three_attribute_id = attributes_master.attributes_master_id 
			WHERE 
				ad_master_custom_form_three.ad_master_custom_form_three_ad_id = ${theAdUniqueId}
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
        logger.error("Error in detailPageFormsThreeModel: " + error);
        return null;
    }
    ////
};

module.exports = {
    detailPageFormsOneModel,
    detailPageFormsTwoModel,
    detailPageFormsThreeModel
};