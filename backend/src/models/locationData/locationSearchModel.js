const checkMySqlInjectionCode = require('../../utils/checkForMySqlInjection');
const logger = require('../../extraPackage/logger');
const db = require('../../config/database');

const locationSearchModel = async (searchWord) => {
    ////Check for SQL injection
    if (checkMySqlInjectionCode(searchWord)) {
        logger.error("SQL Injection detected in searchKeywordModel"+" - "+searchWord);
        return null;
    }
    ////
    try {
        ////Work with keyword
        let hasSearch = searchWord && searchWord.trim().length > 0;
        const keyword = `%${searchWord}%`;
        // Check if searchWord is a state name and override hasSearch if needed
        if (searchWord && searchWord.trim().length > 2) {
            const [rows] = await db.execute(
                `SELECT * FROM location_main_states WHERE location_main_states_name = ? LIMIT 1`,
                [searchWord.trim()]
            );
            if (rows.length > 0) {
                hasSearch = false;
            }
        }
        ////Get keywords first
        let baseQuery = `
            SELECT DISTINCT 
                location_main_states.location_main_states_id,
                location_main_districts.location_main_districts_id,
                location_main_states.location_main_states_name,
                location_main_districts.location_main_districts_name
                ${hasSearch ? `,
                ad_master_location_hold.ad_master_location_place_name,
                ad_master_location_hold.ad_master_location_lat_long` : ``}
            FROM location_main_districts
            JOIN location_main_states 
                ON location_main_states.location_main_states_id = location_main_districts.location_main_districts_state_id
            JOIN ad_master_location_hold 
                ON ad_master_location_hold.ad_master_location_district_code = location_main_districts.location_main_districts_id
            JOIN ad_master_main_hold 
                ON ad_master_main_hold.ad_master_main_id = ad_master_location_hold.ad_master_location_ad_id
            WHERE ad_master_main_hold.ad_master_main_main_category = 18
        `;
        if (hasSearch) {
            baseQuery += `
                AND (
                    location_main_districts.location_main_districts_name LIKE ?
                    OR location_main_states.location_main_states_name LIKE ?
                    OR ad_master_location_hold.ad_master_location_place_name LIKE ?
                )
            `;
        }
        baseQuery += `
            LIMIT ${hasSearch ? 20 : 60};
        `;
        ////
        const replacements = hasSearch ? [keyword, keyword, keyword] : [];
        ////
        const [results] = await db.query(baseQuery, replacements);
        if (!results || results.length === 0) {
            return null;
        }
        ////
        return results; // Return all matched records
        ////
    } catch (error) {
        logger.error("Error in locationSearchModel: " + error);
        return null;
    }
    ////
};

module.exports = locationSearchModel;