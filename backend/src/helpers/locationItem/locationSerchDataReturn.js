const locationSearchModel = require('../../models/locationData/locationSearchModel');
const logger = require('../../extraPackage/logger');
const SITE_CONSTANTS = require('../../constants/siteConstants');

const locationSerchDataReturn = async (searchWord) => {
    ////
    let theLocationDataForReturn = {};
    ////
    try {
        ////
        let locationSearchData = await locationSearchModel(searchWord);
        ////
        if(locationSearchData && locationSearchData.length > 0) {
            ////
            let anyPlaceEnabled = 0;
            const result = [];
            ////
            locationSearchData.forEach((row) => {
                const stateID = row.location_main_states_id;
                const districtID = row.location_main_districts_id;
                const stateName = row.location_main_states_name;
                const districtName = row.location_main_districts_name;
                const placeName = row.ad_master_location_place_name;
                const placeLatLong = row.ad_master_location_lat_long;
                // Find or create state
                let stateIndex = result.findIndex(item => item.stateID === stateID);
                if (stateIndex === -1) {
                    stateIndex = result.length;
                    result.push({
                        stateID,
                        stateName,
                        districtData: []
                    });
                }
                // Find or create district
                let districtIndex = result[stateIndex].districtData.findIndex(
                    district => district.districtID === districtID
                );
                if (districtIndex === -1) {
                    districtIndex = result[stateIndex].districtData.length;
                    result[stateIndex].districtData.push({
                        districtID,
                        districtName,
                        placeData: []
                    });
                }
                // Add place if search word exists and place name is defined
                if (searchWord && placeName) {
                    const placeExists = result[stateIndex].districtData[districtIndex].placeData.some(
                        place => place.placeName === placeName
                    );
                    if (!placeExists) {
                        result[stateIndex].districtData[districtIndex].placeData.push({
                            placeName,
                            placeLatLong
                        });
                        anyPlaceEnabled = 1;
                    }
                }
            });
            ////
            theLocationDataForReturn = {
                'resultData' : result,
                'anyPlaceEnabled' : anyPlaceEnabled
            };
            ////
        }
        ////
    } catch (error) {
        logger.error("Error in locationSerchDataReturn: ", error);
    }
    ////
    return theLocationDataForReturn;
    ////
}

module.exports = locationSerchDataReturn;