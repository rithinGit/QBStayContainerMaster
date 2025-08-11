const logger = require('../../extraPackage/logger');
const adViewCounterModelAdCount = require('../../models/counterItems/adViewCounterModel');

const adViewCounterHelper = async (uniqueAdId) => {
    ////
    try {
        ////
        return await adViewCounterModelAdCount(uniqueAdId);
        ////
    } catch (error) {
        ////
        logger.error("Error in adViewCounterHelper: ", error);
    }
    ////
}

module.exports = {
    adViewCounterHelper
}