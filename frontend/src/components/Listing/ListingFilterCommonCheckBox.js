'use client';
import { useRef, useState } from "react";
import { useAtom } from "jotai";
import '@/styles/ScrollBarStyleInclude.css';
import { currentUserSelectionFilterAtom } from "@/dataSets/currentUserSelectionFilterAtom";
import { useUserSelectedCheckFilterHelper } from "@/helpers/userSelectedCheckFilterHelper";

export default function ListingFilterCommonCheckBox({ theAttribute }) {
    ////
    const masterHolderRef = useRef(null);
    ////
    const [showAllAttributeItemLists, setShowAllAttributeItemLists] = useState(false);
    ////
    const hasItems = Array.isArray(theAttribute?.subCategoryBasedSubListFilterData) && theAttribute?.subCategoryBasedSubListFilterData.length > 0;
    const hasMoreThanFour = hasItems && theAttribute?.subCategoryBasedSubListFilterData.length > 4;
    ////
    const [currentUserSelectedFilter, setCurrentUserSelectedFilter] = useAtom(currentUserSelectionFilterAtom);
    ////
    const { userSelectedCommonCheckBox,checkTheSelectedAttributeItemInSelection} = useUserSelectedCheckFilterHelper({
        currentUserSelectedFilter,
        setCurrentUserSelectedFilter,
        theAttribute
    });
    ////
    const showMoreOrLessEngagedFromTheUser = () => {
        ////
        setShowAllAttributeItemLists(prev => !prev);
        ////
        if(showAllAttributeItemLists){
            ////
            if (masterHolderRef?.current) {
                masterHolderRef.current.scrollTo({
                    top: 0,
                    behavior: 'smooth', // for animation
                });
            }
            ////
            arrangeSelectedItemsOnTop();
            ////
        }
        ////
    }
    ////
    const arrangeSelectedItemsOnTop = () => {
        ////
        let theAttributeData = theAttribute?.subCategoryBasedSubListFilterData;
        if (!Array.isArray(theAttributeData)) return;
        ////
        let selectedFilterItems = [];
        const selectedAttributes = currentUserSelectedFilter?.selectedAttributes;
        if (!Array.isArray(selectedAttributes)) return;
        // Find selectedFilterItems for the matching attributeId
        selectedAttributes.forEach(attribute => {
            if (attribute?.selectedFilterId === theAttribute?.attribute_master_id && Array.isArray(attribute.selectedFilterItems)) {
                selectedFilterItems = attribute.selectedFilterItems;
            }
        });
        ////
        if (!Array.isArray(selectedFilterItems) || selectedFilterItems.length === 0) return;
        // Collect all selectedFilterValues into an array
        const selectedValues = selectedFilterItems.map(item => item.selectedFilterValues);
        // Rearrange the list based on selected values
        const matched = [];
        const unmatched = [];
        ////
        theAttributeData.forEach(item => {
            if (selectedValues.includes(item.sub_attribute_filter_id_vl)) {
                matched.push(item);
            } else {
                unmatched.push(item);
            }
        });
        // Final sorted array: selected items first
        theAttribute.subCategoryBasedSubListFilterData = [...matched, ...unmatched];
        ////
    };
    ////
    return (
        <>
            <div className="border-b border-gray-100 pb-[30px]">
                <div className="flex flex-row mt-[20px] justify-between">
                    <span className="text-[16px] font-medium md:text-gray-600 text-black">
                        {theAttribute?.attribute_master_name?.toUpperCase()}
                    </span>
                </div>
                {hasItems && (
                    <div 
                        ref={masterHolderRef}
                        className="flex flex-wrap w-full overflow-hidden gap-y-[10px] gap-x-[10px] mt-[12px] transition-all duration-300 ease-in-out max-h-[230px] overflow-y-scroll custom-scrollbar"
                        style={{
                            height: showAllAttributeItemLists ? 'auto' : 90,
                            overflowY: showAllAttributeItemLists ? 'visible' : 'hidden',
                        }}
                    >
                        {theAttribute?.subCategoryBasedSubListFilterData.map((attribute, index) => (
                            <div 
                                onClick={() => userSelectedCommonCheckBox(attribute)}
                                key={index}
                                className={`group flex flex-row items-center justify-center rounded-md border md:border-gray-200 border-gray-300 px-[13px] py-[5px] cursor-pointer
                                    ${
                                        checkTheSelectedAttributeItemInSelection(attribute)
                                        ? 'bg-[#f93f6c]'
                                        //: 'hover:bg-[#f93f6c]'
                                        : ''
                                    }
                                `}
                            >
                                <span 
                                    className={`text-[16px] font-light text-black
                                        ${
                                            checkTheSelectedAttributeItemInSelection(attribute)
                                            ? 'text-white'
                                            //: 'text-black group-hover:text-white'
                                            : ''
                                        }
                                    `}
                                >
                                    {attribute?.sub_attribute_filter_name}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
                {hasMoreThanFour && (
                    <div className="mt-[12px]">
                        <span
                            className="text-[13px] font-normal text-black underline cursor-pointer"
                            onClick={() => showMoreOrLessEngagedFromTheUser()}
                        >
                            {showAllAttributeItemLists ? 'Show Less' : 'Show More'}
                        </span>
                    </div>
                )}
            </div>
        </>
    );
}






















 // const moveThisAttributeToTopOffArray = (attribute) => {
    //     ////
    //     if (!attribute || !theAttribute?.subCategoryBasedSubListFilterData) return;
    //     ////
    //     const list = theAttribute?.subCategoryBasedSubListFilterData;
    //     // Find the index of the matching attribute
    //     const index = list.findIndex(
    //         item => item.sub_attribute_filter_id_vl === attribute.sub_attribute_filter_id_vl
    //     );
    //     // If found and not already at the top, move it to the top
    //     if (index > 0) {
    //         const [foundItem] = list.splice(index, 1);
    //         list.unshift(foundItem);
    //     }
    //     ////
    // };
    // ////
    // const userSelectedCommonCheckBox = (attribute) => {
    //     ////
    //     if (
    //         currentUserSelectedFilter &&
    //         currentUserSelectedFilter?.sub_category &&
    //         currentUserSelectedFilter.sub_category > 0
    //     ) {
    //         ////
    //         const theSelectedMasterId = attribute?.master_category_attribute_id;
    //         const theSelectedValueId = attribute?.sub_attribute_filter_id_vl;
    //         const theSelectedMasterName = attribute?.sub_attribute_filter_name;
    //         ////
    //         if (theSelectedMasterId > 0 && theSelectedValueId > 0) {
    //             ////
    //             let updatedAttributes = Array.isArray(currentUserSelectedFilter.selectedAttributes)
    //                 ? [...currentUserSelectedFilter.selectedAttributes]
    //                 : [];
    //             ////
    //             const existingIndex = updatedAttributes.findIndex(
    //                 attr => attr.selectedFilterId === theSelectedMasterId
    //             );
    //             ////
    //             if (existingIndex === -1) {
    //                 // First time this filter is added
    //                 updatedAttributes.push({
    //                     selectedFilterId: theSelectedMasterId,
    //                     selectedFilterItems: [
    //                         {
    //                             selectedFilterName: theSelectedMasterName,
    //                             selectedFilterValues: theSelectedValueId
    //                         }
    //                     ]
    //                 });
    //                 ////
    //                 moveThisAttributeToTopOffArray(attribute);
    //                 ////
    //             } else {
    //                 // Filter exists, check for the item
    //                 const selectedItems = [...updatedAttributes[existingIndex].selectedFilterItems];
    //                 const itemIndex = selectedItems.findIndex(
    //                     item => item.selectedFilterValues === theSelectedValueId
    //                 );
    //                 ////
    //                 if (itemIndex === -1) {
    //                     // Add new value
    //                     selectedItems.push({
    //                         selectedFilterName: theSelectedMasterName,
    //                         selectedFilterValues: theSelectedValueId
    //                     });
    //                     ////
    //                     moveThisAttributeToTopOffArray(attribute);
    //                     ////
    //                 } else {
    //                     // Remove value
    //                     selectedItems.splice(itemIndex, 1);
    //                 }
    //                 // Update or remove the group based on remaining items
    //                 if (selectedItems.length > 0) {
    //                     updatedAttributes[existingIndex].selectedFilterItems = selectedItems;
    //                 } else {
    //                     updatedAttributes.splice(existingIndex, 1);
    //                 }
    //             }
    //             ////
    //             setCurrentUserSelectedFilter({
    //                 ...currentUserSelectedFilter,
    //                 selectedAttributes: updatedAttributes
    //             });
    //             ////
    //         }
    //     }
    // };
    // ////
    // const checkTheSelectedAttributeItemInSelection = (attribute) => {
    //     ////
    //     if (
    //         attribute?.sub_attribute_filter_id_vl &&
    //         attribute?.sub_attribute_filter_id_vl > 0 &&
    //         currentUserSelectedFilter &&
    //         Array.isArray(currentUserSelectedFilter?.selectedAttributes)
    //     ) {
    //         ////
    //         const theSelectedMasterId = attribute?.master_category_attribute_id;
    //         const theSelectedValueId = attribute?.sub_attribute_filter_id_vl;
    //         ////
    //         const found = currentUserSelectedFilter.selectedAttributes.find(attr => {
    //             return (
    //                 attr?.selectedFilterId === theSelectedMasterId &&
    //                 Array.isArray(attr?.selectedFilterItems) &&
    //                 attr.selectedFilterItems.some(
    //                     item => item?.selectedFilterValues === theSelectedValueId
    //                 )
    //             );
    //         });
    //         ////
    //         return !!found;
    //     }
    //     return false;
    // };