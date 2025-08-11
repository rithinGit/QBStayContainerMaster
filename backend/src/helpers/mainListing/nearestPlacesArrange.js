const {adMasterLocationLatLong,adMasterLocationDistance} = require('../../models/mainListing/AdMasterLocationModel');

const nearestLocationSqlFunction = async (dataForTheNearest) => {
    ////
    let returnerNearestLocation = [];
    ////Location value search
    let data_string_location_name  = "";
    let data_string_location_cords = "";
    ////
    if(dataForTheNearest?.locationValueString){
        data_string_location_name = dataForTheNearest?.locationValueString;
    }
    if(dataForTheNearest?.location_coordinates){
        data_string_location_cords = dataForTheNearest?.location_coordinates;
    }
    ////
    if (
        dataForTheNearest?.selected_main_places && 
        Array.isArray(dataForTheNearest?.selected_main_places) && 
        dataForTheNearest?.selected_main_places.length > 0
    ) {
        ////
        let enableEngageState    = 0;
        let locationCordsValue   = null;
        let mainPlacesArrayValue = dataForTheNearest?.selected_main_places;
        ////
        if (mainPlacesArrayValue.length === 1) {
            ////
            if (data_string_location_name.length > 1) {
                ////
                enableEngageState = 1;
                locationCordsValue = await adMasterLocationLatLong(data_string_location_name);
                ////
            } else if (data_string_location_cords.length > 4) {
                ////
                enableEngageState = 1;
                locationCordsValue = data_string_location_cords;
                ////
            }
            ////
            if(locationCordsValue){
                ////
                const validCoordinatesArray = locationCordsValue.split(',');
                let latitudeValue = "";
                let longitudeValue = "";
                ////
                if (validCoordinatesArray.length === 2) {
                    latitudeValue = validCoordinatesArray[0];
                    longitudeValue = validCoordinatesArray[1];
                }
                ////
                if (
                    mainPlacesArrayValue[0] && mainPlacesArrayValue[0] > 0 && 
                    latitudeValue.length > 3 && longitudeValue.length > 3
                ) {
                    ////
                    let getTheDistanceValue = await adMasterLocationDistance(
                        mainPlacesArrayValue[0],
                        latitudeValue,
                        longitudeValue
                    );
                    ////
                    if(
                        getTheDistanceValue && 
                        getTheDistanceValue?.mainQuery &&  
                        getTheDistanceValue?.mainQuery.length > 5
                    ){
                        ////
                        returnerNearestLocation = getTheDistanceValue;
                        ////
                    }
                    ////
                }
                ////
            }
            ////
            if(enableEngageState && !returnerNearestLocation?.mainQuery){
                ////
                returnerNearestLocation = `AND ad_master_location_hold.ad_master_location_place_name = 'xxxxxxxxxxxxx'`;
                ////
            }
            ////
        }
        ////
    }
    ////
    return returnerNearestLocation;
    ////
}

module.exports = nearestLocationSqlFunction;