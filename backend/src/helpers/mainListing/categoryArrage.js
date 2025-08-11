const checkMySqlInjectionCode = require('../../utils/checkForMySqlInjection');
const logger = require('../../extraPackage/logger');

function categoryArrangeSqlFunction(categoryObject) {
    ////
    let returnerSqlStringCategory = '';
    if (categoryObject && categoryObject?.category_data_object) {
        ////
        categoryObject = categoryObject?.category_data_object;
        ////
        if(
            categoryObject?.type_of_items_active && 
            categoryObject?.type_of_items_values
        ){
            ////
            const typeOfCategoryLevel = categoryObject.type_of_items_active;
            const actualValueSelected = categoryObject.type_of_items_values;
            ////When anything with injection
            if (checkMySqlInjectionCode(typeOfCategoryLevel) || checkMySqlInjectionCode(typeOfCategoryLevel)) {
                logger.error("SQL Injection detected in categoryArrangeSqlFunction"+" - "+typeOfCategoryLevel+" - "+actualValueSelected);
                return "";
            }
            ////
            switch (typeOfCategoryLevel) {
                case 1: // All category
                    break;
                case 2: // Main category
                    returnerSqlStringCategory = `AND ad_master_main_hold.ad_master_main_main_category = ${actualValueSelected}`;
                    break;
                case 3: // Sub category
                    returnerSqlStringCategory = `AND ad_master_main_hold.ad_master_main_sub_category = ${actualValueSelected}`;
                    break;
                default:
                    break;
            }
            ////
        }
        ////
    }
    return returnerSqlStringCategory;
    ////
}

module.exports = categoryArrangeSqlFunction;