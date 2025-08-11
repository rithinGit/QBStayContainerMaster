export const extractAdIdFromUrl = (seoUrl) => {
    ////
    if (!seoUrl) return null;
    // If seoUrl is entirely numeric, return as is
    if (/^\d+$/.test(seoUrl)) {
        return seoUrl;
    }
    // Otherwise, extract the last part after the last occurrence of 'qb-'
    const match = seoUrl.match(/qb-(\d+)$/);
    if (match && match[1]) {
        return match[1]; // the numeric ad ID
    }
    // Fallback: return null or original input if no match
    return null;
    ////
};