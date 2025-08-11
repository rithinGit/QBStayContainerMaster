const checkMySqlInjectionCode = require('../../utils/checkForMySqlInjection');
const logger = require('../../extraPackage/logger');

const textBoxMasterSqlFunction = (textBoxDataArray) => {
    //// Initialize SQL data string
    let textBoxMasterSqlData = [];
    //// Check if input is an array
    if (textBoxDataArray && textBoxDataArray?.texts_box_data_array) {
        //// Extract the actual textbox array
        textBoxDataArray = textBoxDataArray.texts_box_data_array;
        ////Sql
        let textBoxSqlString = '';
        let superWhereSql    = '';
        //// Loop through the array
        textBoxDataArray.forEach((repeatTextBoxData, keyMain) => {
            //// Check if attribute_id exists
            if (repeatTextBoxData?.attribute_id && (repeatTextBoxData?.attribute_v_mn || repeatTextBoxData?.attribute_v_mx)) {
                //// Get min and max values
                let minimumValue = Number(repeatTextBoxData?.attribute_v_mn);
                let maximumValue = Number(repeatTextBoxData?.attribute_v_mx);
                let attributeId  = Number(repeatTextBoxData?.attribute_id);
                ////Check for SQL injection
                let injectionFailed = true;
                if (checkMySqlInjectionCode(attributeId) || checkMySqlInjectionCode(minimumValue) || checkMySqlInjectionCode(maximumValue)) {
                    injectionFailed = false;
                    logger.error("SQL Injection detected in textBoxMasterSqlFunction+"+attributeId+" - "+minimumValue+" - "+maximumValue);
                }
                ////
                if(injectionFailed == true){
                    //// Create table alias
                    const repeatTableName = `form_3_${keyMain}`;
                    //// Initialize sub SQL string
                    let subSqlStringForText = '';
                    //// Build SQL condition based on value presence
                    if (minimumValue > 0 && maximumValue > 0) {
                        if (minimumValue <= maximumValue) {
                            subSqlStringForText = `(${repeatTableName}.ad_master_custom_form_three_number_value <= ${maximumValue} AND ${repeatTableName}.ad_master_custom_form_three_number_value >= ${minimumValue})`;
                        }
                    } else if (minimumValue > 0 && maximumValue < 1) {
                        subSqlStringForText = `(${repeatTableName}.ad_master_custom_form_three_number_value >= ${minimumValue})`;
                    } else if (minimumValue < 1 && maximumValue > 0) {
                        subSqlStringForText = `(${repeatTableName}.ad_master_custom_form_three_number_value <= ${maximumValue})`;
                    }
                    //// If valid sub condition exists
                    if (subSqlStringForText.length > 4) {
                        //// Build LEFT OUTER JOIN SQL string
                        const uniqueEnablerSqlString = `
                            LEFT OUTER JOIN ad_master_custom_form_three AS ${repeatTableName} 
                            ON ${repeatTableName}.ad_master_custom_form_three_ad_id = ad_master_main_hold.ad_master_main_id
                            AND (
                                ${repeatTableName}.ad_master_custom_form_three_attribute_id = ${attributeId}
                                AND ${subSqlStringForText}
                            )`;
                        //// Append to main SQL string
                        textBoxSqlString += ` ${uniqueEnablerSqlString}`;
                        //// Super where optimizer (you may want to handle this externally)
                        superWhereSql += ` AND ${repeatTableName}.ad_master_custom_form_three_ad_id > 0`;
                        ////
                    }
                    ////
                }
                ////
            }
        });
        ////
        textBoxMasterSqlData = {
            textsListSql  : textBoxSqlString,
            superWhereSql : superWhereSql
        };
        ////
    }
    //// Return SQL string
    return textBoxMasterSqlData;
    ////
};

module.exports = textBoxMasterSqlFunction;















// ////Main listing radio list arrange sql
// const radioListMasterSqlData = (radioListDataArray) => {
//     let radioListMasterSqlData = '';

//     if (Array.isArray(radioListDataArray)) {
//         radioListDataArray.forEach((repeatRadioListData, keyMain) => {
//             if (repeatRadioListData.attribute_id > 0 && repeatRadioListData.attribute_v_dt > 0) {
//                 const repeatTableName = `form_2_${keyMain}`;
//                 const uniqueEnablerSqlString = `LEFT OUTER JOIN ad_master_custom_form_one AS ${repeatTableName} ON ${repeatTableName}.ad_master_custom_form_one_ad_id = ad_master_main_hold.ad_master_main_id
//                 AND (
//                     ${repeatTableName}.ad_master_custom_form_one_attribute_id = ${repeatRadioListData.attribute_id}
//                     AND ${repeatTableName}.ad_master_custom_form_one_value_id = ${repeatRadioListData.attribute_v_dt}
//                 )`;
//                 radioListMasterSqlData += ` ${uniqueEnablerSqlString}`;
//                 super_where_class_for_optimizer += ` AND ${repeatTableName}.ad_master_custom_form_one_ad_id > 0`;
//             }
//         });
//     }

//     return radioListMasterSqlData;
// };

// ////Main listing slider list arrange sql
// const sliderListMasterSqlData = (slideListDataArray) => {
//     let sliderListMasterSqlData = '';

//     if (Array.isArray(slideListDataArray)) {
//         slideListDataArray.forEach((repeatSlidersData, keyMain) => {
//             if (repeatSlidersData.attribute_id) {
//                 const minimumValue = repeatSlidersData.attribute_st_p;
//                 const maximumValue = repeatSlidersData.attribute_ed_p;
//                 let sqlMagicChecker = '';

//                 if (minimumValue >= 0 && maximumValue > 0 && maximumValue >= minimumValue) {
//                     sqlMagicChecker = `.ad_master_custom_form_three_number_value BETWEEN ${minimumValue} AND ${maximumValue}`;
//                 }

//                 if (sqlMagicChecker.length > 10 && repeatSlidersData.attribute_id > 0) {
//                     const repeatTableName = `form_4_${keyMain}`;
//                     const uniqueEnablerSqlString = `LEFT OUTER JOIN ad_master_custom_form_three AS ${repeatTableName} ON ${repeatTableName}.ad_master_custom_form_three_ad_id = ad_master_main_hold.ad_master_main_id
//                     AND (
//                         ${repeatTableName}.ad_master_custom_form_three_attribute_id = ${repeatSlidersData.attribute_id}
//                         AND ${repeatTableName}${sqlMagicChecker}
//                     )`;
//                     sliderListMasterSqlData += ` ${uniqueEnablerSqlString}`;
//                     super_where_class_for_optimizer += ` AND ${repeatTableName}.ad_master_custom_form_three_ad_id > 0`;
//                 }
//             }
//         });
//     }

//     return sliderListMasterSqlData;
// };
// ////Radio list arrange sql
// if(requestObject?.radio_list_data_array){
//     returner_sql_string_radio_list = radioListMasterSqlData(requestObject?.radio_list_data_array);
// }
// ////Slider list arrange sql
// if(requestObject?.slide_list_data_array){
//     returner_sql_string_sliders = sliderListMasterSqlData(requestObject?.slide_list_data_array);
// }