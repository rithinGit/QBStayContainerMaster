const iconicLocationModel = require('../../models/homeListing/IconicLocationModel');
const logger = require('../../extraPackage/logger');

const iconicLocationDataReturn = async (latlong) => {
    ////
    let theIconicLocationDataForReturn = [];
    ////
    try {
        ////
        let whereSql = ` WHERE popular_places_list.place_status = 1`;
        let stateSql = "";
        let districtSql = "";
        let groupBySql = "";
        let customInnerJoin = "";
        let orderByString = ` ORDER BY popular_places_list.district_id ASC`;
        let limitRecord = ` LIMIT 10`;
        let locationSql = "";
        ////From distance when lat long
        if (latlong && latlong.length > 5) {
            // Split latitude and longitude from the string
            const [latitude, longitude] = latlong.split(',').map(Number);
            // Add Haversine formula to SQL
            if(latitude && longitude){
                ////
                locationSql = `, (
                    6371 * ACOS(
                        COS(RADIANS(${latitude})) * COS(RADIANS(SUBSTRING_INDEX(place_lat_long, ',', 1))) *
                        COS(RADIANS(SUBSTRING_INDEX(place_lat_long, ',', -1)) - RADIANS(${longitude})) +
                        SIN(RADIANS(${latitude})) * SIN(RADIANS(SUBSTRING_INDEX(place_lat_long, ',', 1)))
                    )
                ) AS distance`;
                // Change order by to distance
                orderByString = ` ORDER BY distance ASC`;
                ////
            }
            ////
        }else{
            ////
            // customInnerJoin = ` INNER JOIN (
            //     SELECT sub.id
            //     FROM (
            //         SELECT id, district_id,
            //             ROW_NUMBER() OVER (PARTITION BY district_id ORDER BY RAND()) as rn
            //         FROM popular_places_list
            //         WHERE place_status = 1
            //     ) AS sub
            //     WHERE sub.rn = 1
            // ) AS one_per_district ON one_per_district.id = popular_places_list.id`;
             customInnerJoin = `
                INNER JOIN (
                    SELECT id
                    FROM (
                        SELECT
                            id,
                            district_id,
                            @row_number := IF(@prev_district = district_id, @row_number + 1, 1) AS rn,
                            @prev_district := district_id
                        FROM (
                            SELECT id, district_id
                            FROM popular_places_list
                            WHERE place_status = 1
                            ORDER BY district_id, RAND()
                        ) AS sorted_random
                        JOIN (SELECT @row_number := 0, @prev_district := NULL) AS vars
                    ) AS ranked
                    WHERE rn = 1
                ) AS one_per_district ON one_per_district.id = popular_places_list.id
            `;
            ////When open selection
            limitRecord = ` LIMIT 14`; //14 districts now
            ////
        }
        ////
        let iconicLocationDataSet = await iconicLocationModel(
            locationSql,customInnerJoin, whereSql, stateSql, districtSql, 
            groupBySql, orderByString, limitRecord
        );
        ////
        if(iconicLocationDataSet && iconicLocationDataSet.length > 0) {
            ////
            for (const singleLocation of iconicLocationDataSet) {
                ////
                let singleLocationItem = {};
                ////
                singleLocationItem['place_name']  = singleLocation?.place_name;
                singleLocationItem['place_info']  = singleLocation?.place_info;
                singleLocationItem['place_image'] = singleLocation?.place_image_url;
                singleLocationItem['place_latlg'] = singleLocation?.place_lat_long;
                singleLocationItem['place_state'] = singleLocation?.states_name;
                singleLocationItem['place_distr'] = singleLocation?.district_name;
                singleLocationItem['location_name'] = singleLocation?.place_name;
                singleLocationItem['location_state_id'] = singleLocation?.states_id;
                singleLocationItem['location_state_name'] = singleLocation?.states_name;
                singleLocationItem['location_district_id'] = singleLocation?.district_id;
                singleLocationItem['location_district_name'] = singleLocation?.district_name;
                singleLocationItem['location_type_id'] = 1;
                ////
                singleLocationItem['place_distance'] = null;
                if(singleLocation?.distance && singleLocation?.distance > 0){
                    singleLocationItem['place_distance'] = singleLocation?.distance ? parseFloat(singleLocation?.distance.toFixed(1)) : 0;
                }
                ////
                theIconicLocationDataForReturn.push(singleLocationItem);
                ////
            }
            ////
        }
        ////
    } catch (error) {
        logger.error("Error in iconicLocationDataReturn: ", error);
    }
    ////
    return theIconicLocationDataForReturn;
    ////
}

module.exports = iconicLocationDataReturn;