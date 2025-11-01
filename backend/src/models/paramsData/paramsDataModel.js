const checkMySqlInjectionCode = require('../../utils/checkForMySqlInjection');
const logger = require('../../extraPackage/logger');
const db = require('../../config/database');



const theParamsModelCategory = async (searchWord) => {
    ////Check for SQL injection
    if (checkMySqlInjectionCode(searchWord)) {
        logger.error("SQL Injection detected in theParamsModelLocation"+" - "+searchWord);
        return null;
    }
    ////
    try {
        ////
        searchWord = decodeURIComponent(searchWord).replace(/-/g, ' ');
        ////
        const query = "SELECT * FROM sub_category_items WHERE sub_cat_items_name = ? LIMIT 1";
        const [results] = await db.query(query, [searchWord.trim()]);
        if (!results || results.length === 0) {
            ////No results found
            return null;
        }else{
            return {
                sub_category : results[0].sub_cat_items_id,
                sub_category_name : results[0].sub_cat_items_name,
                selectedAttributes : []
            };
        }
        ////
    } catch (error) {
        logger.error("Error in theParamsModelLocation: " + error);
        return null;
    }
    ////
};
    

const theParamsModelLocation = async (searchWord) => {
    ////Check for SQL injection
    if (checkMySqlInjectionCode(searchWord)) {
        logger.error("SQL Injection detected in theParamsModelLocation"+" - "+searchWord);
        return null;
    }
    ////
    try {
        ////
        searchWord = decodeURIComponent(searchWord).replace(/-/g, ' ');
        ////
        const query = "SELECT * FROM location_main_states WHERE location_main_states_name = ? LIMIT 1";
        const [results] = await db.query(query, [searchWord.trim()]);
        if (!results || results.length === 0) {
            ////Not found in state go for district
            const districtQuery = "SELECT location_main_districts.location_main_districts_id,location_main_districts.location_main_districts_name,location_main_states.location_main_states_id,location_main_states.location_main_states_name FROM location_main_districts INNER JOIN location_main_states ON location_main_districts.location_main_districts_state_id = location_main_states.location_main_states_id WHERE location_main_districts_name = ? LIMIT 1";
            const [districtResults] = await db.query(districtQuery, [searchWord.trim()]);
            if (!districtResults || districtResults.length === 0) {
                ////Not found in district go for place
                const placeQuery = "SELECT ad_master_location_hold.ad_master_location_place_name,ad_master_location_hold.ad_master_location_lat_long,location_main_districts.location_main_districts_id,location_main_districts.location_main_districts_name,location_main_states.location_main_states_id,location_main_states.location_main_states_name FROM ad_master_location_hold INNER JOIN location_main_districts ON ad_master_location_hold.ad_master_location_district_code = location_main_districts.location_main_districts_id INNER JOIN location_main_states ON location_main_districts.location_main_districts_state_id = location_main_states.location_main_states_id WHERE ad_master_location_hold.ad_master_location_place_name = ? LIMIT 1";
                const [placeResults] = await db.query(placeQuery, [searchWord.trim()]);
                if (!placeResults || placeResults.length === 0) {
                    ////No results found
                    return null;
                }else{
                    return {
                            locationState : {
                                stateId: placeResults[0].location_main_states_id,
                                stateName: placeResults[0].location_main_states_name
                            },
                            locationDistrict : [
                                {
                                    districtId: placeResults[0].location_main_districts_id,
                                    districtName: placeResults[0].location_main_districts_name
                                }
                            ],
                            locationPlace : placeResults[0].ad_master_location_place_name,
                            locationCords : placeResults[0].ad_master_location_lat_long
                        };
                }
            }else{
                return {
                    locationState : {
                        stateId: districtResults[0].location_main_states_id,
                        stateName: districtResults[0].location_main_states_name
                    },
                    locationDistrict : [
                        {
                            districtId: districtResults[0].location_main_districts_id,
                            districtName: districtResults[0].location_main_districts_name
                        }
                    ]
                };
            }
            ////
        }else{
            return {
                locationState : {
                    stateId: results[0].location_main_states_id,
                    stateName: results[0].location_main_states_name
                }
            };
        }
        ////
    } catch (error) {
        logger.error("Error in theParamsModelLocation: " + error);
        return null;
    }
    ////
};

module.exports = {
    theParamsModelLocation,
    theParamsModelCategory
};