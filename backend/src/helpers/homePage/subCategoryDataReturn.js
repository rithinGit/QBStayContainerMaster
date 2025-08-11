const subCategoryListingModel = require('../../models/homeListing/SubCategoryListingModel');
const logger = require('../../extraPackage/logger');
const SITE_CONSTANTS = require('../../constants/siteConstants');


const subCategoryDataReturn = async (theMainCategory) => {
    ////
    let theSubCategoryDataForReturn = [];
    ////
    try {
        ////
        let subCategoryDataSet = await subCategoryListingModel(theMainCategory);
        ////
        if(subCategoryDataSet && subCategoryDataSet.length > 0) {
            ////
            for (const singleSubCategory of subCategoryDataSet) {
                ////
                let singelSubCategoryItem = {};
                ////
                singelSubCategoryItem['sub_category_id'] 	 = singleSubCategory?.sub_cat_items_id;
                singelSubCategoryItem['main_category_id']    = theMainCategory;
                singelSubCategoryItem['sub_category_name']   = singleSubCategory?.sub_cat_items_name;
                singelSubCategoryItem['sub_category_image']  = SITE_CONSTANTS?.IMAGE_URL + '/images/sub_category_icons/png_set_two/' + (singleSubCategory?.sub_cat_items_name || '').trim().replace(/ /g, '_').toLowerCase() + '.png';
                ////
                theSubCategoryDataForReturn.push(singelSubCategoryItem);
                ////
            }
            ////
        }
        ////
    } catch (error) {
        logger.error("Error in sliderDataReturn: ", error);
    }
    ////
    return theSubCategoryDataForReturn;
    ////
}

module.exports = subCategoryDataReturn;