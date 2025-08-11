const checkMySqlInjectionCode = require('../../utils/checkForMySqlInjection');
const logger = require('../../extraPackage/logger');

const placeOrDistrictSqlFunction = (locationMainPlacesArray) => {
    ////
    let returnerSqlStringMainPlaces = '';
    ////
    if(locationMainPlacesArray && locationMainPlacesArray?.selected_main_places){
        ////
        locationMainPlacesArray = locationMainPlacesArray?.selected_main_places;
        ////
        let theCompainerValueString = '';
        if (Array.isArray(locationMainPlacesArray)) {
            locationMainPlacesArray.forEach((locationMainPlace) => {
                if (locationMainPlace > 0) {
                    theCompainerValueString += theCompainerValueString.length > 0 
                        ? `,${locationMainPlace}` 
                        : `${locationMainPlace}`;
                }
            });
        }
        ////Check for SQL injection
        let injectionFailed = true;
        if (checkMySqlInjectionCode(theCompainerValueString)) {
            injectionFailed = false;
            logger.error("SQL Injection detected in districPlacesSqlFunction"+" - "+theCompainerValueString);
        }
        ////
        if (theCompainerValueString.length > 0 && injectionFailed) {
            returnerSqlStringMainPlaces = `AND ad_master_location_hold.ad_master_location_district_code IN (${theCompainerValueString})`;
        }
        ////
    }
    ////
    return returnerSqlStringMainPlaces;
    ////
};

module.exports = placeOrDistrictSqlFunction;