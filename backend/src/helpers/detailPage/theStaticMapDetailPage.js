const logger = require('../../extraPackage/logger');

const staticDetailPageMapData = (staticImageLocal, latLong, location) => {
    const returnArray = {
        staticApiMapUrlValue: "",
        staticApiMapUrlHrefs: ""
    };
    try {
        if (staticImageLocal && staticImageLocal.length > 5) {
            // Image in local
            returnArray.staticApiMapUrlValue = `storage/public_storage/google_static_images/${staticImageLocal}`;
            //logger.info('Static API map URL value set successfully.');
            if (latLong && latLong.length > 5) {
                // Use latLong for href
                returnArray.staticApiMapUrlHrefs = `https://www.google.com/maps/place/${latLong}`;
                //logger.info('Static API map URL href set using latLong.');
            } else if (location) {
                // Use location for href
                returnArray.staticApiMapUrlHrefs = `https://www.google.com/maps/place/${location}`;
                //logger.info('Static API map URL href set using location.');
            } else {
                logger.warn('Neither latLong nor location provided for href.');
            }
        } else {
            logger.warn('Static image local is invalid or too short.');
        }
    } catch (error) {
        logger.error('Error occurred while generating static detail page map data:', error);
    }
    return returnArray;
};

module.exports = staticDetailPageMapData;