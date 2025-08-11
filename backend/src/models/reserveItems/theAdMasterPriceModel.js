const checkMySqlInjectionCode = require('../../utils/checkForMySqlInjection');
const logger = require('../../extraPackage/logger');
const db = require('../../config/database');

const theAdMasterPriceData = async (theAdIdHere) => {
    ////Check for SQL injection
    if (checkMySqlInjectionCode(theAdIdHere)) {
        logger.error("SQL Injection detected in theAdMasterPriceModel"+" - "+theAdIdHere);
        return null;
    }
    ////
    try {
        ////Get keywords first
        const sqlQuery = `
            SELECT 
                ad_master_custom_form_three.ad_master_custom_form_three_number_value 
            FROM 
                ad_master_custom_form_three 
            WHERE 
                ad_master_custom_form_three.ad_master_custom_form_three_attribute_id = 29 
                AND 
                ad_master_custom_form_three.ad_master_custom_form_three_ad_id = ${theAdIdHere} 
            ORDER BY 
                ad_master_custom_form_three.ad_master_custom_form_three_id DESC
            LIMIT 1
        `;
        const [dataFetcherSql] = await db.query(sqlQuery);
        if (dataFetcherSql && dataFetcherSql[0]) {
            ////
            if (
                dataFetcherSql[0].ad_master_custom_form_three_number_value && 
                dataFetcherSql[0].ad_master_custom_form_three_number_value > 0) {
                return dataFetcherSql[0].ad_master_custom_form_three_number_value;
            } else {
                return null;
            }
            ////
        }else{
            return null;
        }
        ////
    } catch (error) {
        logger.error("Error in theAdMasterPriceData: " + error);
        return null;
    }
    ////
};

module.exports = theAdMasterPriceData;