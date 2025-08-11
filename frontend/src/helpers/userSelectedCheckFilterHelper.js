import { useCallback } from 'react';

export const useUserSelectedCheckFilterHelper = ({currentUserSelectedFilter,setCurrentUserSelectedFilter,theAttribute}) => {
    ////
    const moveThisAttributeToTopOffArray = useCallback((attribute) => {
        ////
        if (!attribute || !theAttribute?.subCategoryBasedSubListFilterData) return;
        /////
        const list = theAttribute.subCategoryBasedSubListFilterData;
        ////
        const index = list.findIndex(
            item => item.sub_attribute_filter_id_vl === attribute.sub_attribute_filter_id_vl
        );
        ////
        if (index > 0) {
            const [foundItem] = list.splice(index, 1);
            list.unshift(foundItem);
        }
        ////
    }, [theAttribute]);
    ////
    const userSelectedCommonCheckBox = useCallback((attribute) => {
        ////
        if (
            currentUserSelectedFilter &&
            currentUserSelectedFilter?.sub_category &&
            currentUserSelectedFilter.sub_category > 0
        ) {
            ////
            const theSelectedMasterId   = theAttribute?.attribute_master_id;
            const theSelectedMasterName = theAttribute?.attribute_master_name;
            const theSelectedValueId    = attribute?.sub_attribute_filter_id_vl;
            const theSelectedValueName  = attribute?.sub_attribute_filter_name;
            ////
            if (theSelectedMasterId > 0 && theSelectedValueId > 0) {
                ////
                let updatedAttributes = Array.isArray(currentUserSelectedFilter.selectedAttributes)
                ? [...currentUserSelectedFilter.selectedAttributes]
                : [];
                ////
                const existingIndex = updatedAttributes.findIndex(
                    attr => attr.selectedFilterId === theSelectedMasterId
                );
                ////
                if (existingIndex === -1) {
                    ////
                    updatedAttributes.push({
                        selectedFilterId: theSelectedMasterId,
                        selectedFilterName: theSelectedMasterName,
                        selectedFilterType: 1,
                        selectedFilterItems: [
                            {
                                selectedFilterName: theSelectedValueName,
                                selectedFilterValues: theSelectedValueId
                            }
                        ]
                    });
                    ////
                    //moveThisAttributeToTopOffArray(attribute);
                    ////
                } else {
                    ////
                    const selectedItems = [...updatedAttributes[existingIndex].selectedFilterItems];
                    ////
                    const itemIndex = selectedItems.findIndex(
                        item => item.selectedFilterValues === theSelectedValueId
                    );
                    ////
                    if (itemIndex === -1) {
                        ////
                        selectedItems.push({
                            selectedFilterName: theSelectedValueName,
                            selectedFilterValues: theSelectedValueId
                        });
                        ////
                        //moveThisAttributeToTopOffArray(attribute);
                        ////
                    } else {
                        selectedItems.splice(itemIndex, 1);
                    }
                    ////
                    if (selectedItems.length > 0) {
                        updatedAttributes[existingIndex].selectedFilterItems = selectedItems;
                    } else {
                        updatedAttributes.splice(existingIndex, 1);
                    }
                    ////
                }
                ////
                setCurrentUserSelectedFilter({
                    ...currentUserSelectedFilter,
                    selectedAttributes: updatedAttributes
                });
                ////
            }
        }
        ////
    }, [currentUserSelectedFilter, setCurrentUserSelectedFilter, moveThisAttributeToTopOffArray]);
    ////
    const checkTheSelectedAttributeItemInSelection = useCallback((attribute) => {
        ////
        if (
            attribute?.sub_attribute_filter_id_vl &&
            attribute?.sub_attribute_filter_id_vl > 0 &&
            currentUserSelectedFilter &&
            Array.isArray(currentUserSelectedFilter?.selectedAttributes)
        ) {
            ////
            const theSelectedMasterId = attribute?.master_category_attribute_id;
            const theSelectedValueId = attribute?.sub_attribute_filter_id_vl;
            ////
            const found = currentUserSelectedFilter.selectedAttributes.find(attr => {
                return (
                    attr?.selectedFilterId === theSelectedMasterId &&
                    Array.isArray(attr?.selectedFilterItems) &&
                    attr.selectedFilterItems.some(
                        item => item?.selectedFilterValues === theSelectedValueId
                    )
                );
            });
            ////
            return !!found;
        }
        return false;
    }, [currentUserSelectedFilter]);
    ////
    return {
        userSelectedCommonCheckBox,
        moveThisAttributeToTopOffArray,
        checkTheSelectedAttributeItemInSelection
    };
    ////
};
