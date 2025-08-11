const checkMySqlInjectionCode = require('../../utils/checkForMySqlInjection');
const logger = require('../../extraPackage/logger');

const checkListMasterSqlFunction = (checkListDataArray) => {
    //// Initialize the checklist SQL data
    let checkListMasterSqlData = [];
    //// Check if the checklist data array exists and is valid
    if (checkListDataArray && checkListDataArray?.check_list_data_array) {
        //// Extract the actual checklist array
        checkListDataArray = checkListDataArray.check_list_data_array;
        ////Sql
        let checkListSqlData = '';
        let superWhereSql    = '';
        //// Verify it's an array before processing
        if (Array.isArray(checkListDataArray)) {
            checkListDataArray.forEach((repeatCheckListData, keyMain) => {
                let valuesCompainedString = '';
                if(repeatCheckListData?.attribute_v_ar && repeatCheckListData?.attribute_v_ar){
                    //// Combine attribute values into a string
                    if (Array.isArray(repeatCheckListData.attribute_v_ar)) {
                        valuesCompainedString = repeatCheckListData.attribute_v_ar.join(',');
                    }
                    ////Check for SQL injection
                    let injectionFailed = true;
                    if (checkMySqlInjectionCode(valuesCompainedString) || checkMySqlInjectionCode(repeatCheckListData?.attribute_id)) {
                        injectionFailed = false;
                        logger.error("SQL Injection detected in checkListMasterSqlFunction"+" - "+valuesCompainedString+" - "+repeatCheckListData?.attribute_id);
                    }
                    //// Ensure attribute ID and values string are valid
                    if (repeatCheckListData?.attribute_id > 0 && valuesCompainedString.length > 0 && injectionFailed) {
                        const repeatTableName = `form_1_${keyMain}`;
                        //// Construct the SQL join condition
                        const uniqueEnablerSqlString = `LEFT OUTER JOIN ad_master_custom_form_one AS ${repeatTableName} ON ${repeatTableName}.ad_master_custom_form_one_ad_id = ad_master_main_hold.ad_master_main_id
                        AND (
                            ${repeatTableName}.ad_master_custom_form_one_attribute_id = ${repeatCheckListData?.attribute_id}
                            AND ${repeatTableName}.ad_master_custom_form_one_value_id IN (${valuesCompainedString})
                        )`;
                        //// Append the join to the main SQL string
                        checkListSqlData += ` ${uniqueEnablerSqlString}`;
                        //// Build the WHERE condition for this join
                        superWhereSql += ` AND ${repeatTableName}.ad_master_custom_form_one_ad_id > 0`;
                        ////
                    }
                }
            });
        }
        //// Update the final SQL structure
        checkListMasterSqlData = {
            checkListSql: checkListSqlData,
            superWhereSql: superWhereSql
        };
        ////
    }
    //// Return the final SQL data
    return checkListMasterSqlData;
    ////
};

module.exports = checkListMasterSqlFunction;