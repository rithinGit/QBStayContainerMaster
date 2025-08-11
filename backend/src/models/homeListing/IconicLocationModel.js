const logger = require('../../extraPackage/logger');
const db = require('../../config/database');

const iconicLocationModel = async (locationSql, customInnerJoin, whereSql, stateSql, districtSql, groupBySql, orderByString, limitRecord) => {
    ////
    try {
        ////Get keywords first
        const sqlQuery = `
            SELECT 
                location_main_districts.location_main_districts_name AS district_name,
                location_main_states.location_main_states_name AS states_name,
                location_main_states.location_main_states_id AS states_id,
                location_main_districts.location_main_districts_id AS district_id,
                popular_places_list.place_name,
                popular_places_list.place_info,
                popular_places_list.place_image_url,
                popular_places_list.place_lat_long
                ${locationSql}
            FROM 
                popular_places_list 
            INNER JOIN 
                location_main_districts ON location_main_districts.location_main_districts_id = popular_places_list.district_id 
            INNER JOIN 
                location_main_states ON location_main_states.location_main_states_id = location_main_districts.location_main_districts_state_id 
            ${customInnerJoin}
            ${whereSql}
            ${stateSql}
            ${districtSql}
            ${orderByString}
            ${limitRecord}
        `; //${groupBySql}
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

module.exports = iconicLocationModel;

// INNER JOIN (
//     SELECT MIN(id) AS min_id
//     FROM popular_places_list
//     WHERE place_status = 1
//     GROUP BY district_id
// ) AS one_place_per_district ON popular_places_list.id = one_place_per_district.min_id