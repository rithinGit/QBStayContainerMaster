'use client';
import { useRef, useState } from "react";
import { useAtom } from "jotai";
import '@/styles/ScrollBarStyleInclude.css';
import { currentUserSelectionFilterAtom } from "@/dataSets/currentUserSelectionFilterAtom";

export default function ListingFilterRoomFeatures({ theAttribute,lastItem }) {
    ////
    const masterHolderRef = useRef(null);
    ////
    const [showAllAttributeItemLists, setShowAllAttributeItemLists] = useState(false);
    ////
    const hasItems = Array.isArray(theAttribute?.filterListArray) && theAttribute?.filterListArray.length > 0;
    const hasMoreThanFour = hasItems && theAttribute?.filterListArray.length > 4;
    ////
    const [currentUserSelectedFilter, setCurrentUserSelectedFilter] = useAtom(currentUserSelectionFilterAtom);
    ////
    const userSelectedTheAmenity = (amenity) => {
        ////
        let currentSelectedFilter = currentUserSelectedFilter?.selectedAttributes;
        ////
        if (Array.isArray(currentSelectedFilter)) {
            const index = currentSelectedFilter.findIndex(
                (item) => item.selectedFilterId === amenity?.attribute_master_id
            );
            if (index !== -1) {
                // Amenity already selected — remove it
                currentSelectedFilter.splice(index, 1);
            } else {
                // Amenity not selected — add it
                currentSelectedFilter.push({
                    selectedFilterId: amenity?.attribute_master_id,
                    selectedFilterName: amenity?.attribute_master_name,
                    selectedFilterType: 1,
                    isThisRoomFeature: true,
                });
            }
            // Update state
            setCurrentUserSelectedFilter({
                ...currentUserSelectedFilter,
                selectedAttributes: [...currentSelectedFilter],
            });
        }
        ////
    }
    ////
    const checkTheSelectedAttributeItemInSelection = (amenity) => {
        ////
        let currentSelectedFilter = currentUserSelectedFilter?.selectedAttributes;
        ////
        if (Array.isArray(currentSelectedFilter)) {
            const index = currentSelectedFilter.findIndex(
                (item) => item.selectedFilterId === amenity?.attribute_master_id
            );
            return index !== -1;
        }else{
            return false;
        }
        ////
    }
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
        let theRoomFeature = theAttribute?.filterListArray;
        if (!Array.isArray(theRoomFeature)) return;
        // Step 1: Collect selected room feature IDs
        let selectedRoomFeatureIds = [];
        const selectedAttributes = currentUserSelectedFilter?.selectedAttributes;
        if (Array.isArray(selectedAttributes)) {
            selectedAttributes.forEach(attr => {
                // Only consider room features
                if (attr?.isThisRoomFeature === true) {
                    selectedRoomFeatureIds.push(attr.selectedFilterId);
                }
            });
        }
        // Step 2: Sort theRoomFeature so items with matching attribute_master_id are moved to the top
        const sortedRoomFeature = [...theRoomFeature].sort((a, b) => {
            const aSelected = selectedRoomFeatureIds.includes(a.attribute_master_id);
            const bSelected = selectedRoomFeatureIds.includes(b.attribute_master_id);
            if (aSelected && !bSelected) return -1;
            if (!aSelected && bSelected) return 1;
            return 0;
        });
        // Step 3: Assign the sorted array back
        theAttribute.filterListArray = sortedRoomFeature;
        ////
    };
    ////
    return (
        <>
            <div className={`pb-[30px] ${!lastItem ? 'border-b border-gray-100' : ''}`}>
                <div className="flex flex-row mt-[20px] justify-between">
                    <span className="text-[16px] font-medium md:text-gray-600 text-black">TOP FEATURES</span>
                </div>
                {hasItems && (
                    <div 
                        ref={masterHolderRef}
                        className="flex flex-wrap w-full overflow-hidden gap-y-[10px] gap-x-[10px] mt-[12px] transition-all duration-300 ease-in-out max-h-[248px] overflow-y-scroll custom-scrollbar"
                        style={{
                            height: showAllAttributeItemLists ? 'auto' : 90,
                            overflowY: showAllAttributeItemLists ? 'visible' : 'hidden',
                            paddingRight: showAllAttributeItemLists ? '4px' : '',
                        }}
                    >
                        {theAttribute?.filterListArray.map((amenity, index) => {
                            const name = amenity?.attribute_master_name?.trim().toLowerCase().replace(/\s+/g, '_');
                            const imageUrl = `https://quickbzar.com/images/attribute_images/${name}.png`;
                            return (
                                <div
                                    onClick={() => userSelectedTheAmenity(amenity)}
                                    key={index}
                                    className={`group flex flex-row items-center rounded-md border md:border-gray-200 border-gray-300 px-[8px] py-[5px] cursor-pointer
                                        ${
                                            checkTheSelectedAttributeItemInSelection(amenity)
                                            ? 'bg-[#f93f6c]'
                                            //: 'hover:bg-[#f93f6c]'
                                            : ''
                                        }
                                    `}
                                >
                                    <img
                                        src={imageUrl}
                                        alt={amenity?.attribute_master_name || 'Amenity'}
                                        className={`w-[26px] h-[26px]
                                            ${
                                                checkTheSelectedAttributeItemInSelection(amenity)
                                                ? 'filter brightness-0 invert'
                                                //: 'group-hover:invert group-hover:brightness-200'
                                                : ''
                                            }
                                        `}
                                    />
                                    <span 
                                        className={`text-[16px] font-light text-black mt-[4px] ml-[5px]
                                            ${
                                                checkTheSelectedAttributeItemInSelection(amenity)
                                                ? 'text-white'
                                                //: 'text-black group-hover:text-white'
                                                : ''
                                            }
                                        `}
                                    >
                                        {amenity?.attribute_master_name}
                                    </span>
                                </div>
                            );
                        })}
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