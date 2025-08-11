const logger = require('../../extraPackage/logger');
const db = require('../../config/database');

const detailPageLocationModel = async (theAdUniqueId) => {
    ////
    try {
        ////Get keywords first
        const sqlQuery = ` 
            SELECT 
                ad_master_location_hold.ad_master_location_lat_long,
                ad_master_location_hold.ad_master_location_district_code,
                ad_master_location_hold.ad_master_location_state_code 
            FROM 
                ad_master_location_hold 
            WHERE 
                ad_master_location_hold.ad_master_location_ad_id = ${theAdUniqueId}
            LIMIT 1
        `;
        ////
        const [dataFetcherSql] = await db.query(sqlQuery);
        if(dataFetcherSql && dataFetcherSql.length > 0){
            return dataFetcherSql[0];
        }else{
            return null;
        }
        ////
    } catch (error) {
        logger.error("Error in detailPageLocationModel: " + error);
        return null;
    }
    ////
};

module.exports = detailPageLocationModel;