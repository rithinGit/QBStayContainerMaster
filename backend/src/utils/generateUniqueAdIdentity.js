const generateUniqueId = (createdDate, adUniqueId)  => {
    let uniqueIdCreated = "0";
    if (createdDate) {
        // Convert to string if it's a Date object
        const dateStr = typeof createdDate === 'string'
            ? createdDate
            : createdDate instanceof Date
                ? createdDate.toISOString()
                : null;

        if (dateStr) {
            uniqueIdCreated = dateStr.substring(0, 10).replace(/-/g, ""); // e.g. 20250815
            uniqueIdCreated += adUniqueId;
        }
    }
    return uniqueIdCreated;
}

module.exports = generateUniqueId;