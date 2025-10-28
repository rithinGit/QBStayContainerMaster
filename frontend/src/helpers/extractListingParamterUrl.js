export const extractLocationCategory = (parameter) => {
    ////
    let filters = { location: null, category: null };
    ////
    if (Array.isArray(parameter)) {
        for (let i = 0; i < parameter.length; i += 2) {
            const key = parameter[i];
            const value = parameter[i + 1] || null;
            if (['location', 'category'].includes(key)) {
                filters[key] = value;
            }
        }
    }
    ////
    if(filters.location === null && filters.category === null){
        return null;
    }
    ////
    return filters;
    ////
};