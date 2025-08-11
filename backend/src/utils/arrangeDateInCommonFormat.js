const dayjs = require("dayjs");
const logger = require('../extraPackage/logger');

const arrangeDateInCommonFormat = (dateString) => {
    try {
        const date = dayjs(dateString);
        if (!date.isValid()) {
            logger.error("Invalid date string provided:", dateString);
            return null;
        }
        return date.format("D MMM YYYY");
    } catch (error) {
        logger.error("Error arranging date in common format:", error);
        return null;
    }
};

module.exports = arrangeDateInCommonFormat;