export const theFilterDataAligner = (theCurrentPageNumber, theCurrentFilterSetAssigned, currentSelectedLocation, getOnlyCountHere = 0) => {
    
    // Initialize requestData object
    const requestData = {
        current_page_loadings: theCurrentPageNumber,
        // other properties if needed
    };

    // Conditionally update sortable_sort_by_data based on currentSortingOrder
    if (
        theCurrentFilterSetAssigned?.currentSortingOrder && 
        theCurrentFilterSetAssigned.currentSortingOrder > 0 && 
        theCurrentFilterSetAssigned.currentSortingOrder < 6
    ) {
        requestData.sortable_sort_by_data = theCurrentFilterSetAssigned.currentSortingOrder;
    } else {
        requestData.sortable_sort_by_data = 1;  // Default value
    }

    // When count is needed not data
    if(getOnlyCountHere == 1){
        requestData.only_count_neeed = 1;
    }

    // Initialize category data
    const categoryDataObject = {
        type_of_items_active: 2,
        type_of_items_values: 18,
    };

    // Update categoryDataObject if sub_category exists
    if (theCurrentFilterSetAssigned?.sub_category && theCurrentFilterSetAssigned?.sub_category > 0) {
        categoryDataObject.type_of_items_values = theCurrentFilterSetAssigned?.sub_category;
        categoryDataObject.type_of_items_active = 3;
    }

    // Initialize check_list_data_array
    let check_list_data_array = [];
    // Initialize texts_box_data_array
    let texts_box_data_array = [];

    // Check if attributeFilterDataSet is an array and has elements
    if (
        theCurrentFilterSetAssigned?.selectedAttributes && 
        Array.isArray(theCurrentFilterSetAssigned?.selectedAttributes) && 
        theCurrentFilterSetAssigned?.selectedAttributes.length > 0
    ) {
        theCurrentFilterSetAssigned.selectedAttributes.forEach((item, index) => {
            if (item?.selectedFilterType === 1) {
                // Handle checkbox list item
                if(item?.isThisRoomFeature){
                    ////Ameneties
                    if(item?.selectedFilterId){
                        check_list_data_array.push({
                            attribute_id: item?.selectedFilterId,
                            attribute_type: item?.selectedFilterType,
                            attribute_v_ar: [210], // Assuming it's an array ////////######### need change here
                        });
                    }
                    ////
                }else{
                    ////
                    let selectedElements = [];
                    // Check if selectedFilterItems is a non-empty array
                    if (Array.isArray(item?.selectedFilterItems) && item.selectedFilterItems.length > 0) {
                        ////
                        item.selectedFilterItems.forEach(filterItem => {
                            if (typeof filterItem?.selectedFilterValues === 'number' && filterItem.selectedFilterValues > 0) {
                                selectedElements.push(filterItem.selectedFilterValues);
                            }
                        });
                        ////
                    }
                    // If selectedElements has any values, assign the object to check_list_data_array
                    if (selectedElements.length > 0) {
                        check_list_data_array.push({
                            attribute_id: item?.selectedFilterId,
                            attribute_type: item?.selectedFilterType,
                            attribute_v_ar: selectedElements, // Assuming it's an array
                        });
                    }
                    ////
                }
            }else if(item.selectedFilterType == 4){
                //Hnadle text box edit
                let minimumSelect = "";
                let maximumSelect = "";
                if (item?.selectedPriceRange && Array.isArray(item?.selectedPriceRange)) {
                    // Ensure attributeSelectionData exists and check both minimum and maximum values
                    const attributeSelectionData = item.selectedPriceRange;
                    // Set minimumSelect if it exists and is valid
                    if (attributeSelectionData[0] !== undefined && attributeSelectionData[0] >= 0) {
                        minimumSelect = attributeSelectionData[0];
                    }
                    // Set maximumSelect if it exists, is valid, and greater than minimumSelect
                    if (
                        attributeSelectionData[1] !== undefined &&
                        attributeSelectionData[1] >= 0 &&
                        attributeSelectionData[1] > attributeSelectionData[0]
                    ) {
                        maximumSelect = attributeSelectionData[1];
                    }
                }
                texts_box_data_array.push({
                    attribute_id: item?.selectedFilterId,
                    attribute_type: item?.selectedFilterType,
                    attribute_v_mn: minimumSelect,
                    attribute_v_mx: maximumSelect
                });
                ////
            }
        });
    }

    // Add check_list_data_array to requestData if it's not empty
    if (check_list_data_array.length > 0) {
        requestData.check_list_data_array = check_list_data_array;
    }
    // Add texts_box_data_array to requestData if it's not empty
    if (texts_box_data_array.length > 0) {
        requestData.texts_box_data_array = texts_box_data_array;
    }

    // Initialize location data
    const locationDataObject = {
        type_of_items_active: 1,
        type_of_items_values: 0,
    };
    ////Work with location
    if (currentSelectedLocation) {
        ////
        const { locationState, locationDistrict, locationPlace , locationCords } = currentSelectedLocation;
        // Check if state is valid
        if (locationState?.stateId > 0) {
            locationDataObject.type_of_items_active = 3;
            locationDataObject.type_of_items_values = locationState?.stateId;
            // Check if district data exists and is valid
            if (Array.isArray(locationDistrict) && locationDistrict.length > 0) {
                ////
                requestData.selected_main_places = [];
                ////
                locationDistrict.forEach((district) => {
                    if (district?.districtId) {
                        requestData.selected_main_places.push(district.districtId);
                    }
                });
            }
            // Check if place data is valid
            if (locationPlace?.length > 0) {
                requestData.locationValueString = locationPlace;
            }
            ////When cords are valid
            if(locationCords && locationCords.length > 4){
                requestData.location_coordinates = locationCords;
            }
            ////
        }
    }
    ////

    ////hen no cords
    if(!requestData?.location_coordinates || requestData?.location_coordinates.length < 4){
        ////When no cords with nearby sort then reset
        if(requestData.sortable_sort_by_data == 5){
            requestData.sortable_sort_by_data = 1;
        }
        ////
    }
    ////

    // Add locationDataObject and categoryDataObject to requestData
    requestData.location_data_object = locationDataObject;
    requestData.category_data_object = categoryDataObject;

    // Additional request parameters
    requestData.enable_qb_stay_lisiting = 1;
    // Return the constructed requestData
    return requestData;
};