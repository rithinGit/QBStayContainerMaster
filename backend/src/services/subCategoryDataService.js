const subCategoryDataReturn = require('../helpers/homePage/subCategoryDataReturn');
const formatToJsonFromTheStringBody   = require('../utils/requestBodyJsonFormat');


////Sub category data forward
const theSubCategoryDataForward = async (requestData) => {
    ////The string object comes
    const requestObject = formatToJsonFromTheStringBody(requestData);
    if(requestObject == null){}
    ////
    try {
        ////Sub category data
        return await subCategoryDataReturn(18);
        ////
    } catch (error) {
        ////    
        console.log("Error in subCategoryDataForward: ", error);
        ////
    }
    ////
    return theDataForReturn;
    ////
};

module.exports = {
    theSubCategoryDataForward
};