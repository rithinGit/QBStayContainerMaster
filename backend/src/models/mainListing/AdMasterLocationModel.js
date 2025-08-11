const checkMySqlInjectionCode = require('../../utils/checkForMySqlInjection');
const logger = require('../../extraPackage/logger');
const db = require('../../config/database');

const adMasterLocationLatLong = async (locationWord) => {
    ////Check for SQL injection
    if (checkMySqlInjectionCode(locationWord)) {
        logger.error("SQL Injection detected in adMasterLocationModel"+" - "+locationWord);
        return null;
    }
    ////
    try {
        ////Get keywords first
        const sqlQuery = `
            SELECT 
                ad_master_location_lat_long 
            FROM 
                ad_master_location_hold 
            WHERE 
                ad_master_location_place_name = '${locationWord}' 
            LIMIT 1
        `;
        const [dataFetcherSql] = await db.query(sqlQuery);
        if (!dataFetcherSql || dataFetcherSql.length === 0) {
            return null; // Return null if no matching record is found
        }else{
            ////
            if(
                dataFetcherSql[0] && 
                dataFetcherSql[0]?.ad_master_location_lat_long && 
                dataFetcherSql[0]?.ad_master_location_lat_long.length > 4
            ){
                return dataFetcherSql[0].ad_master_location_lat_long;
            }else{
                return null;
            }
            ////
        }
        ////
    } catch (error) {
        logger.error("Error in adMasterLocationModel: " + error);
        return null;
    }
    ////
};

const adMasterLocationDistance = async (districtCode , latitude , longitude) => {
    ////Check for SQL injection
    if (checkMySqlInjectionCode(districtCode) || checkMySqlInjectionCode(latitude) || checkMySqlInjectionCode(longitude)) {
        logger.error("SQL Injection detected in adMasterLocationModel"+" - "+districtCode+" - "+latitude+" - "+longitude);
        return null;
    }
    ////
    try {
        ////Get keywords first
        const sqlQuery = `
            SELECT DISTINCT
                ad_master_location_hold.ad_master_location_place_name,
                ad_master_location_hold.distance
            FROM (
                SELECT
                    *,
                    ROUND(
                        (
                            6373 * ACOS(
                                LEAST(
                                    1.0,
                                    COS(RADIANS(${latitude})) * COS(RADIANS(SUBSTRING_INDEX(ad_master_location_hold.ad_master_location_lat_long, ',', 1))) * 
                                    COS(RADIANS(SUBSTRING_INDEX(SUBSTRING_INDEX(ad_master_location_hold.ad_master_location_lat_long, ',', 2), ',', -1)) - RADIANS(${longitude})) + 
                                    SIN(RADIANS(${latitude})) * SIN(RADIANS(SUBSTRING_INDEX(ad_master_location_hold.ad_master_location_lat_long, ',', 1)))
                                )
                            )
                        ),
                        1
                    ) AS distance
                FROM ad_master_location_hold
            ) ad_master_location_hold
            WHERE 
                ad_master_location_hold.ad_master_location_district_code = ${districtCode} 
            AND 
                distance <= 20
            ORDER BY 
                distance ASC
            LIMIT 
                15
        `;
        const [dataFetcherSql] = await db.query(sqlQuery);
        if (!dataFetcherSql || dataFetcherSql.length === 0) {
            return null; // Return null if no matching record is found
        }else{
            ////
            if (dataFetcherSql.length > 0) {
                ////
                let placeString = dataFetcherSql.map(row => `'${row.ad_master_location_place_name}'`).join(',');
                ////
                if (placeString.length > 2) {
                    ////
                    let mainQuery  = ` AND ad_master_location_hold.ad_master_location_place_name IN (${placeString})`;
                    let sortingSql = `ORDER BY FIELD(ad_master_location_hold.ad_master_location_place_name, ${placeString})`;
                    ////
                    return {
                        mainQuery  : mainQuery,
                        sortingSql : sortingSql
                    };
                    //
                }else{
                    return null;
                }
                ////
            }else{
                return null;
            }
            ////
        }
        ////
    } catch (error) {
        logger.error("Error in adMasterLocationModel: " + error);
        return null;
    }
    ////
};

module.exports = {
    adMasterLocationLatLong,
    adMasterLocationDistance
};