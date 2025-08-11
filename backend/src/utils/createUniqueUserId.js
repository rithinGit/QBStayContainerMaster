const logger = require('../extraPackage/logger');

const createUniqueUserId = (userUniqueId , createdDate) => {
    if (userUniqueId && userUniqueId > 0 && createdDate) {
        if (typeof createdDate === 'string') {
            createdDate = new Date(createdDate);
        }
    } else {
        logger.warn('Invalid input for createUniqueUserId ' + createdDate + ' ' + userUniqueId);
        return null;
    }
    try {
        const year = createdDate.getFullYear();
        const month = (createdDate.getMonth() + 1).toString().padStart(2, '0');
        const day = createdDate.getDate().toString().padStart(2, '0');
        const uniqueIdCreated = `${year}${month}${day}${userUniqueId}`;
        return uniqueIdCreated;
    } catch (error) {
        logger.error('Error creating unique user ID', error);
        return null;
    }
};

module.exports = createUniqueUserId;
