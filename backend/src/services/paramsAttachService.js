const logger = require('../extraPackage/logger');
const formatToJsonFromTheStringBody   = require('../utils/requestBodyJsonFormat');
const theParamsModelLocation = require('../models/paramsData/paramsDataModel');

////Location search data service
const theParamsAttachAndForwardHere = async (requestData) => {
    ////The string object comes
    const requestObject = formatToJsonFromTheStringBody(requestData);
    if(requestObject == null){}
    ////
    let theLocationDataSet = {};
    ////From here get location data////////////
    if(requestObject?.location_string && requestObject?.location_string != ""){
        ////
        let theSearchWord = requestObject?.location_string;
        ////
        let theLocationResults = await theParamsModelLocation(theSearchWord);
        console.log(theLocationResults);
        ////
    }
    ////
};

module.exports = {
    theParamsAttachAndForwardHere
};

// {
//   "locationState": {
//     "stateId": 1,
//     "stateName": "Kerala"
//   },
//   "locationDistrict": [
//     {
//       "districtId": 4,
//       "districtName": "Kannur"
//     }
//   ],
//   "locationPlace": "Thottada",
//   "locationCords": "11.842445,75.42136219999999",
//   "userTypedText": "kannu"
// }