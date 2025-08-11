
const distanceFromSqlFunction = (coordinateString) => {
    ////
    let returnSqlForDistanceFrom = '';
    ////
    if(coordinateString && coordinateString?.location_coordinates){
        ////
        coordinateString = coordinateString?.location_coordinates;
        ////
        if(coordinateString && coordinateString?.length > 4){
            ////
            if (!coordinateString || typeof coordinateString !== "string") {
                return null;
            }
            ////
            const [latitude, longitude] = coordinateString.split(',').map(coord => coord.trim());
            ////
            if (latitude && latitude.length > 1 && longitude && longitude.length > 1) {
                ////
                //global.the_distance_from_selected_loca = 1; 
                returnSqlForDistanceFrom = `, (6371 * ACOS(LEAST(GREATEST(
                    COS(RADIANS(${latitude})) * COS(RADIANS(SUBSTRING_INDEX(ad_master_location_hold.ad_master_location_lat_long, ',', 1))) *
                    COS(RADIANS(SUBSTRING_INDEX(ad_master_location_hold.ad_master_location_lat_long, ',', -1)) - RADIANS(${longitude})) +
                    SIN(RADIANS(${latitude})) * SIN(RADIANS(SUBSTRING_INDEX(ad_master_location_hold.ad_master_location_lat_long, ',', 1)))
                    , -1), 1))) AS distance_from_location`;
                ////
            }
            ////
        }
        ////
    }
    ////
    return returnSqlForDistanceFrom;
    ////
};

module.exports = distanceFromSqlFunction;