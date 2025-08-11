const dayjs = require("dayjs");

/**
 * Creates a unique booking ID in the format: QBSTAY-YYYYMMDD-ID
 * @param {number|string} bookingId - The numeric or string booking ID.
 * @param {string|Date} createdDate - The date the booking was created.
 * @returns {string|null} - The formatted unique booking ID or null if input is invalid.
 */
const createUniqueBookingId = (bookingId, createdDate) => {
    try {
        const date = dayjs(createdDate);
        if (!date.isValid() || !bookingId) {
            console.error("Invalid input for creating unique booking ID:", { bookingId, createdDate });
            return null;
        }

        const formattedDate = date.format("YYYYMMDD");
        return `QBSTAY-${formattedDate}-${bookingId}`;
    } catch (error) {
        console.error("Error generating unique booking ID:", error);
        return null;
    }
};

module.exports = {
    createUniqueBookingId
};
