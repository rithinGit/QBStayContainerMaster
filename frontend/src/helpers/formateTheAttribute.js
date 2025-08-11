export const arrangeMasterFilterListOrdering = (filterDataSet) => {
    ////Price roomm type star rating
    const defaultOrder = [48, 29, 47];
    const theRoomType  = 48;
    const thePriceType = 29;
    const amenitieList = [];
    ////
    const filterAlignedArray = [];
    // First, push items that match the default order
    defaultOrder.forEach(orderId => {
        filterDataSet.forEach(responseItem => {
            if (responseItem.attribute_master_id === orderId) {
                ////
                if(responseItem.attribute_master_id === theRoomType){
                    ////
                    filterAlignedArray.push(arrangRoomTypeForTheFilterAlignment(responseItem));
                    ////
                }else if(responseItem.attribute_master_id === thePriceType){
                    ////
                    filterAlignedArray.push(arrangePriceForTheFilterAlignment(responseItem));
                    ////
                }else{
                    ////
                    filterAlignedArray.push(responseItem);
                    ////
                }
                ////
            }
        });
    });
    // Then, push items that do not match any default order
    filterDataSet.forEach(responseItem => {
        if (!defaultOrder.includes(responseItem.attribute_master_id)) {
            // Amenities check
            let isAmenities = checkFilterItemIsFromAmenities(responseItem);
            // If it's an amenities item or doesn't need to be checked, add it to the array
            if (!isAmenities) {
                filterAlignedArray.push(responseItem);
            }else{
                amenitieList.push(responseItem);
            }
            ////
        }
    });
    ////Work with amenties list
    let formatedAmenities = formatedAmenitiesListReturn(amenitieList);
    if(formatedAmenities){
        filterAlignedArray.push(formatedAmenities);
    }
    ////
    return filterAlignedArray;
    ////
};
//Function to arrange price
function arrangePriceForTheFilterAlignment(filterItem) {
    ////
    let dataSetAmount = [
        { id: 1, amount: 0, value: 0 },
    ];
    let step = 4000;
    let maxAmount = 100000; // Maximum amount before resetting to 0
    for (let id = 2; id <= maxAmount / step + 1; id++) {
        let amount = (id - 1) * step;
        let value = Math.floor(Math.random() * 100) + 1; // Random value between 1 and 100
        // If it's the last item, reset amount and value to 0
        if (amount === maxAmount) {
            dataSetAmount.push({ id: id, amount: 0, value: 0 });
        } else {
            dataSetAmount.push({ id: id, amount: amount, value: value });
        }
    }
    ////
    filterItem.dataSetAmount = dataSetAmount;
    return filterItem;
    ////
}
//Function to arrange room typ
function arrangRoomTypeForTheFilterAlignment(filterItem) {
    // Sorting the array by the length of sub_attribute_filter_name
    if (
        Array.isArray(filterItem?.subCategoryBasedSubListFilterData) && 
        filterItem?.subCategoryBasedSubListFilterData.length > 0
    ) {
        ////
        const sortedData = filterItem.subCategoryBasedSubListFilterData.sort((a, b) => {
            if (a?.sub_attribute_filter_name === "Other") return 1;
            if (b?.sub_attribute_filter_name === "Other") return -1;
            return a?.sub_attribute_filter_name.length - b?.sub_attribute_filter_name.length;
        });
        ////
        filterItem.subCategoryBasedSubListFilterData = sortedData;
        ////
    }
    ////
    return filterItem;
    ////
}
//Function to check if the item is from amenities
function checkFilterItemIsFromAmenities(filterItem) {
    // Check if the subCategoryBasedSubListFilterData exists and is an array with at least one item
    if (
        Array.isArray(filterItem?.subCategoryBasedSubListFilterData) && 
        filterItem?.subCategoryBasedSubListFilterData.length > 0
    ) {
        // Check if the first item has the required attribute and matches the specified IDs
        let subItem = filterItem.subCategoryBasedSubListFilterData[0];
        if (subItem?.sub_attribute_filter_id_vl === 210 || subItem?.sub_attribute_filter_id_vl === 211) {
            return true;
        }
    }
    return false;
}
////
function formatedAmenitiesListReturn(amenitieListComes) {
    ////
    if (Array.isArray(amenitieListComes) && amenitieListComes.length > 0) {
        // Sort the array based on sub_attribute_filter_name, pushing "Other" to the end
        const sortedData = amenitieListComes.sort((a, b) => {
            return a?.attribute_master_name.length - b?.attribute_master_name.length;
        });
        //Return the formatted object
        return {
            attribute_master_id: 9999,
            filterListArray: sortedData
        };
        ////
    } else {
        return null;
    }
}
////