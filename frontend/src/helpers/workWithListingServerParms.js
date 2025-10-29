export const workWithServerParamsHereListing = (paramsData) => {
    ////
    let theDataSet = {};
    theDataSet.categoryData = null;
    theDataSet.locationData = null;
    ////
    if(
        paramsData && typeof paramsData === 'object' && 
        paramsData?.data && typeof paramsData?.data === 'object' && 
        paramsData?.data?.data && typeof paramsData?.data?.data === 'object'
    ){
        ////
        let theDataSetParam = paramsData?.data?.data;
        ////
        if(
            theDataSetParam?.category_data && 
            typeof theDataSetParam?.category_data === 'object' && 
            theDataSetParam?.category_data?.sub_category && 
            theDataSetParam?.category_data?.sub_category > 0
        ){
            ////Valid category with sub-category
            theDataSet.categoryData = theDataSetParam?.category_data; 
            ////
        }
        ////
        if(
            theDataSetParam?.location_data && 
            typeof theDataSetParam?.location_data === 'object' && 
            theDataSetParam?.location_data?.locationState && 
            theDataSetParam?.location_data?.locationState?.stateId > 0
        ){
            ////Valid location with state
            theDataSet.locationData = theDataSetParam?.location_data;
            ////
        }
        ////
    }
    ////
    return theDataSet;
    ////
};