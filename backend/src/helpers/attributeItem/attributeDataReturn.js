const logger = require('../../extraPackage/logger');
const AttributeDataModel = require('../../models/attributeItems/AttributeDataModel');

const attributeDataReturn = async (requestObject) => {
    ////Get the request data
    let subCategoryId = 0;
    if(requestObject?.subCategoryId){
        subCategoryId = requestObject?.subCategoryId;
    }else{
        logger.error("Error in attributeDataReturn: ", "Invalid request object");
        return null;
    }
    ////
    try {
        ////
        if(subCategoryId && subCategoryId > 0){
            ////
            let attributeData = await AttributeDataModel(subCategoryId);
            // Main data holder arrays
            let data_returner_array_model = [];
            let data_model_main_attributes = {};
            let data_model_sub_attributes = [];
            let data_model_sub_element_data = {};
            let mainpulator_array = [];
            // First loop: Process attributes
            for (let custom_ui_forms_repeat of attributeData) {
                ////
                if (!mainpulator_array.includes(custom_ui_forms_repeat.attributes_master_id)) {
                    mainpulator_array.push(custom_ui_forms_repeat.attributes_master_id);

                    data_model_main_attributes = {
                    attribute_master_id: custom_ui_forms_repeat.attributes_master_id,
                    attribute_master_name: custom_ui_forms_repeat.attributes_master_name.replace(/[^a-zA-Z ]+/g, ""),
                    attribute_master_filter_type: custom_ui_forms_repeat.attributes_master_ui_custom_type,
                    attribute_master_ui_close_state: custom_ui_forms_repeat.attributes_master_ui_op_close_state,
                    attribute_listing_ui_order: 0, // dummy
                    subCategoryBasedSubListFilterData: [],
                    };

                    data_returner_array_model.push({ ...data_model_main_attributes }); // clone object
                }
                ////
                data_model_sub_element_data = {
                    field_element_id: custom_ui_forms_repeat.attributes_master_id,
                    field_attribute_vl: custom_ui_forms_repeat.attributes_listing_name,
                    field_attribute_id: custom_ui_forms_repeat.attributes_listing_id,
                };
                data_model_sub_attributes.push({ ...data_model_sub_element_data }); // clone object
                ////
            }
            // Second loop: Attach sub-attributes to their main attributes
            for (let data_model_sub_attributes_repeat of data_model_sub_attributes) {
                let field_element_id_sub = data_model_sub_attributes_repeat.field_element_id;

                for (let i = 0; i < data_returner_array_model.length; i++) {
                    let field_element_id_main = data_returner_array_model[i].attribute_master_id;

                    if (field_element_id_sub === field_element_id_main) {
                    let sub_array_with_attribute_element = {
                        master_category_attribute_id: field_element_id_main,
                        sub_attribute_filter_name: data_model_sub_attributes_repeat.field_attribute_vl,
                        sub_attribute_filter_id_vl: data_model_sub_attributes_repeat.field_attribute_id,
                    };

                    data_returner_array_model[i].subCategoryBasedSubListFilterData.push(sub_array_with_attribute_element);
                    }
                }
            }
            // Final result in data_returner_array_model
            return data_returner_array_model;
            ////
        }else{
            ////
            logger.error("Error in attributeDataReturn");
            return null;
        }
        ////
    } catch (error) {
        logger.error("Error in attributeDataReturn: ", error);
        return null;
    }
    ////
}

module.exports = attributeDataReturn;