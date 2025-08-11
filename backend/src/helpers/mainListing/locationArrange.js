const checkMySqlInjectionCode = require('../../utils/checkForMySqlInjection');
const logger = require('../../extraPackage/logger');

function locationArrangeSqlFunction(locationObject) {
    ////
    let returnerSqlStringLocation = '';
    if (locationObject && locationObject?.location_data_object) {
        ////
        locationObject = locationObject?.location_data_object;
        ////
        if(
            locationObject?.type_of_items_active && 
            locationObject?.type_of_items_values
        ){
            ////
            const typeOfCategoryLevel = locationObject.type_of_items_active;
            const actualValueSelected = locationObject.type_of_items_values;
            ////When anything with injection
            if (checkMySqlInjectionCode(typeOfCategoryLevel) || checkMySqlInjectionCode(typeOfCategoryLevel)) {
                logger.error("SQL Injection detected in locationArrangeSqlFunction"+" - "+typeOfCategoryLevel+" - "+actualValueSelected);
                return "";
            }
            ////
            switch (typeOfCategoryLevel) {
                case 1: // All location
                    break;
                case 2: // Split location
                    returnerSqlStringLocation = `AND ad_master_location_hold.ad_master_location_state_code IN (
                        SELECT location_main_states.location_main_states_id
                        FROM location_main_states
                        INNER JOIN location_main_split_up 
                        ON location_main_states.location_main_states_loca_split_id = location_main_split_up.location_main_split_id 
                        AND location_main_split_up.location_main_split_id = ${actualValueSelected}
                    )`;
                    break;
                case 3: // States Location
                    returnerSqlStringLocation = `AND ad_master_location_hold.ad_master_location_state_code = ${actualValueSelected}`;
                    break;
                default:
                    break;
            }
            ////
        }
        ////
    }
    return returnerSqlStringLocation;
    ////
}

module.exports = locationArrangeSqlFunction;