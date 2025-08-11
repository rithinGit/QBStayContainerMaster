const dayjs = require("dayjs");
const logger = require('../extraPackage/logger');

const dateFormatorCommon = (dateString, format) => {
    try {
        const date = dayjs(dateString);
        if (!date.isValid()) {
            logger.error("Invalid date string provided:", dateString);
            return null;
        }
        if (format === 1) {
            return date.format("ddd, DD MMM YYYY");
        } else {
            return date.format("YYYY-MM-DD");
        }
    } catch (error) {
        logger.error("Error arranging date in custom format:", error);
        return null;
    }
};

// Export both functions
module.exports = {
    dateFormatorCommon
};
