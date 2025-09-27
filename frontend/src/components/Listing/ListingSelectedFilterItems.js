'use client';

import { useEffect, useRef, useState } from "react";
import { useAtom } from "jotai";
import { currentUserSelectionFilterAtom } from "@/dataSets/currentUserSelectionFilterAtom";
import { locationFilterAtom } from "@/dataSets/currentUserSelectionLocationFiltorAtom";
import { 
    ChevronLeftIcon, ChevronRightIcon, CurrencyRupeeIcon, FireIcon,
    HomeIcon,MapPinIcon, StarIcon,
    XMarkIcon
} from '@heroicons/react/24/outline';
import '@/styles/NoScrollBarHereInclude.css';
import ListingTheMainSortWindow from "./ListingTheMainSortWindow";

export default function ListingSelectedFilterItems() {
    ////For the Scrolling
    const theScrollingRef = useRef(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(false);
    const [hovered, setHovered] = useState(false);
    ////
    const [currentUserSelectedFilter, setCurrentUserSelectedFilter] = useAtom(currentUserSelectionFilterAtom);
    const [currentSelectedLocation, setCurrentSelectedLocation] = useAtom(locationFilterAtom);
    ////
    const [currentSelectedItems, setCurrentSelectedItems] = useState([]);
    ////
    useEffect(() => {
        const timeout = setTimeout(() => {
            updateArrows();
        }, 50); // slight delay allows DOM layout to update
        return () => clearTimeout(timeout);
    }, [currentSelectedItems]);
    ////
    const updateArrows = () => {
        if (theScrollingRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = theScrollingRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 1);
        }
    };
    ////
    const scrollByAmount = (amount) => {
        if (theScrollingRef.current) {
            theScrollingRef.current.scrollBy({ left: amount, behavior: "smooth" });
        }
    };
    ////
    useEffect(() => {
        updateArrows();
        const ref = theScrollingRef.current;
        if (ref) {
            ref.addEventListener("scroll", updateArrows);
            window.addEventListener("resize", updateArrows);
        }
        return () => {
            if (ref) ref.removeEventListener("scroll", updateArrows);
            window.removeEventListener("resize", updateArrows);
        };
    }, []);
    ////
    const arrnageSubCategoryItemHere = () => {
        ////
        let subCategoryItem = {
            type_selected: 5,
            type_id: 0,
            type_name: "Trending",
        };
        ////
        if(
            currentUserSelectedFilter?.sub_category > 0 &&
            currentUserSelectedFilter?.sub_category_name &&
            currentUserSelectedFilter?.sub_category_name.length > 0
        ){
            ////
            subCategoryItem.type_selected = 6;
            subCategoryItem.type_id = currentUserSelectedFilter?.sub_category;
            subCategoryItem.type_name = currentUserSelectedFilter?.sub_category_name;
            subCategoryItem.type_icon = 
                "https://quickbzar.com/images/sub_category_icons/png_set_two/" + 
                currentUserSelectedFilter?.sub_category_name
                    .trim()
                    .toLowerCase()
                    .replace(/\s+/g, "_") + 
                ".png";
            ////
        }
        ////
        return subCategoryItem;
        ////
    };
    ////
    const arrangeTheSelectedLocationItem = () => {
        ////
        let locationItem = [{
            type_selected: 1,
            type_id: 0,
            type_name: "India"
        }];
        ////
        if(
            currentSelectedLocation?.locationState &&
            currentSelectedLocation?.locationState?.stateId &&
            currentSelectedLocation?.locationState?.stateId > 0
        ){
            ////Valid
            if(
                currentSelectedLocation?.locationState?.stateName && 
                currentSelectedLocation?.locationState?.stateName.length > 0
            ){
                ////
                locationItem = [];
                locationItem.push({
                    type_selected: 2,
                    type_id: currentSelectedLocation?.locationState?.stateId,
                    type_name: currentSelectedLocation?.locationState?.stateName,
                });
                ////
            }
            ////
            if(
                currentSelectedLocation?.locationDistrict && 
                Array.isArray(currentSelectedLocation?.locationDistrict) &&
                currentSelectedLocation?.locationDistrict?.length > 0
            ){
                ////
                locationItem = [];
                currentSelectedLocation?.locationDistrict.forEach((district, index) => {
                    ////
                    locationItem.push({
                        type_selected: 3,
                        type_id: district?.districtId,
                        type_name: district?.districtName
                    });
                    ////
                });
                ////
            }
            ////
            if(
                currentSelectedLocation?.locationPlace && 
                currentSelectedLocation?.locationPlace?.length > 0
            ){
                ////
                locationItem = [];
                locationItem.push({
                    type_selected: 4,
                    type_id: 0,
                    type_name: currentSelectedLocation?.locationPlace
                });
                ////
            }
            ////
        }
        ////
        return locationItem;
        ////
    }
    ////
    const arrangeOtherFilterItemsAndReturn = () => {
        ////
        let otherFilterItems = [];
        ////
        if(
            currentUserSelectedFilter?.selectedAttributes && 
            Array.isArray(currentUserSelectedFilter?.selectedAttributes) &&
            currentUserSelectedFilter?.selectedAttributes.length > 0
        ){
            ////
            currentUserSelectedFilter?.selectedAttributes.forEach((item) => {
                ////
                if(item?.selectedFilterId){
                    ////
                    if(item?.selectedFilterId == 48){
                        ////
                        if(
                            item?.selectedFilterItems && 
                            Array.isArray(item?.selectedFilterItems) &&
                            item?.selectedFilterItems?.length > 0
                        ){
                            ////
                            item?.selectedFilterItems.forEach((filter, index) => {
                                ////
                                otherFilterItems.push({
                                    type_selected: 7,
                                    type_id: filter?.selectedFilterValues,
                                    type_name: filter?.selectedFilterName
                                });
                                ////
                            });
                            ////
                        }
                        ////
                    }
                    ////
                    if(item?.selectedFilterId == 29){
                        ////
                        otherFilterItems.push({
                            type_selected: 8,
                            type_id: 29,
                            type_name: item?.selectedPriceRange[0] + " - " + item?.selectedPriceRange[1],
                        });
                        ////
                    }
                    ////
                    if(item?.selectedFilterId == 47){
                        ////
                        if(
                            item?.selectedFilterItems && 
                            Array.isArray(item?.selectedFilterItems) &&
                            item?.selectedFilterItems?.length > 0
                        ){
                            ////
                            item?.selectedFilterItems.forEach((filter, index) => {
                                ////
                                otherFilterItems.push({
                                    type_selected: 9,
                                    type_id: filter?.selectedFilterValues,
                                    type_name: filter?.selectedFilterName
                                });
                                ////
                            });
                            ////
                        }
                        ////
                    }
                    ////
                }
                ////
            });
            ////
        }
        ////
        return otherFilterItems;
        ////
    };
    ////
    const arrangeRoomAmenetiesItemReturn = () => {
        ////
        let selectedFeatures = [];
        ////
        if(
            currentUserSelectedFilter?.selectedAttributes && 
            Array.isArray(currentUserSelectedFilter?.selectedAttributes) && 
            currentUserSelectedFilter?.selectedAttributes.length > 0
        ){
            ////
            currentUserSelectedFilter?.selectedAttributes.forEach((item) => {
                ////
                if(item?.isThisRoomFeature){
                    ////
                    selectedFeatures.push({
                        type_selected: 10,
                        type_id: item?.selectedFilterId,
                        type_name: item?.selectedFilterName,
                        type_icon: "https://quickbzar.com/images/attribute_images/" + 
                            item?.selectedFilterName
                                .trim()
                                .toLowerCase()
                                .replace(/\s+/g, "_") + 
                            ".png"
                    });
                    ////
                }
                ////
            });
            ////
        }
        ////
        return selectedFeatures;
        ////
    };
    ////
    const arrangeTheSelectedFilterItems = () => {
        ////
        let selectedItems = [];
        ////
        let subCategoryItem = arrnageSubCategoryItemHere();
        selectedItems.push(subCategoryItem);
        ////
        let locationItem = arrangeTheSelectedLocationItem();
        if(locationItem && Array.isArray(locationItem) && locationItem.length > 0){
            //
            selectedItems = selectedItems.concat(locationItem);
            ////
        }
        ////
        let addOtherFilterItems = arrangeOtherFilterItemsAndReturn();
        if(addOtherFilterItems && Array.isArray(addOtherFilterItems) && addOtherFilterItems.length > 0){
            ////
            selectedItems = selectedItems.concat(addOtherFilterItems);
            ////
        }
        ////
        let theRoomFeatures = arrangeRoomAmenetiesItemReturn();
        if(theRoomFeatures && Array.isArray(theRoomFeatures) && theRoomFeatures.length > 0){
            ////
            selectedItems = selectedItems.concat(theRoomFeatures);
            ////
        }
        ////
        setCurrentSelectedItems(selectedItems);
        ////
    };
    ////
    const removeTheSelectedFilterItem = (item) => {
        ////
        if([2,3,4].includes(item?.type_selected)){
            ////
            setCurrentSelectedLocation({});
            ////
            return;
            ////
        }
        ////
        if(item?.type_selected && ![1, 5].includes(item?.type_selected)){
            ////
            if(item?.type_selected == 6){
                ////
                setCurrentUserSelectedFilter({});
                ////
            }else{
                ////
                if(currentUserSelectedFilter?.selectedAttributes){
                    ////Room feature Price selected
                    if(item?.type_selected == 10 || item?.type_selected == 8){
                        let selectedAttributes = currentUserSelectedFilter?.selectedAttributes;
                        const index = selectedAttributes.findIndex((selectedItem) => selectedItem?.selectedFilterId == item?.type_id);
                        if(index !== -1){
                            ////
                            selectedAttributes.splice(index, 1);
                            setCurrentUserSelectedFilter({
                                ...currentUserSelectedFilter,
                                selectedAttributes: [...selectedAttributes]
                            });
                            ////
                        }
                    }
                    ////Star rating Room type
                    if (item?.type_selected === 9 || item?.type_selected === 7) {
                        let selectedAttributes = currentUserSelectedFilter?.selectedAttributes;
                        ////
                        let index = -1;
                        if(item?.type_selected === 9){
                            index = selectedAttributes.findIndex(
                                (selectedItem) => selectedItem?.selectedFilterId === 47
                            );   
                        }
                        if(item?.type_selected === 7){
                            index = selectedAttributes.findIndex(
                                (selectedItem) => selectedItem?.selectedFilterId === 48
                            );   
                        }
                        ////
                        if (index !== -1) {
                            const selectedFilterItem = selectedAttributes[index];
                            // Filter out the item with matching selectedFilterValues (i.e., type_id)
                            selectedFilterItem.selectedFilterItems = selectedFilterItem.selectedFilterItems.filter(
                                (entry) => entry?.selectedFilterValues !== item?.type_id
                            );
                            // If no items are left, remove the whole selectedFilterItem from selectedAttributes
                            if (selectedFilterItem.selectedFilterItems.length === 0) {
                                selectedAttributes.splice(index, 1);
                            }
                            // Update state
                            setCurrentUserSelectedFilter({
                                ...currentUserSelectedFilter,
                                selectedAttributes: [...selectedAttributes],
                            });
                        }
                    }
                    ////
                }
                ////
            }
            ////
        }
        ////
    }
    ////
    useEffect(() => {
        ////
        arrangeTheSelectedFilterItems();
        ////
    }, [currentUserSelectedFilter, currentSelectedLocation]);
    ////
    return (
        <>
            <div className="flex flex-row w-full md:mt-[14] mt-[5] md:pb-[6] pb-[4]">
                <div className="flex flex-row w-full">
                    <div className="flex w-full">
                        <div className="flex-1 overflow-hidden">
                            <div 
                                className="flex w-full h-[42] relative"
                                onMouseEnter={() => {setHovered(true)}}
                                onMouseLeave={() => setHovered(false)}
                            >
                                {showLeftArrow && hovered && (
                                    <div 
                                        onClick={() => theScrollingRef.current.scrollLeft -= 200}
                                        className="absolute left-0 top-[3] z-10 bg-white border-[1.5] border-gray-300 shadow-md rounded-full w-[30] h-[30] 
                                        hidden md:flex flex-row items-center justify-center cursor-pointer"
                                    >
                                        <ChevronLeftIcon className="w-[18] h-[18] text-gray-600"/>
                                    </div>
                                )}
                                <div 
                                    ref={theScrollingRef}
                                    className="flex-1 overflow-x-auto overflow-y-hidden scroll-smooth no-scrollbar h-[37px]"
                                >
                                    <div
                                        className={`inline-flex min-w-max gap-x-[8] pr-[10] md:mt-[4] mt-[2] ${
                                            hovered ? 'pr-[30]' : ''
                                        }`}
                                    >
                                        {currentSelectedItems?.map((item, index) => (
                                            <div
                                                onClick={() => removeTheSelectedFilterItem(item)}
                                                key={item?.id || index}
                                                className={`cursor-pointer flex flex-row justify-center md:h-[30px] h-[32px] px-[10] rounded-md md:pt-[0.5] pt-[1] ${
                                                    item?.type_selected === 5 ? 'bg-[#f93f6c] border border-[#f93f6c]' : 'border md:border-gray-200 border-gray-300 bg-gray-50'
                                                } group`}
                                            >
                                                {[1, 2, 3, 4].includes(item?.type_selected) && (
                                                    <MapPinIcon className="w-[16] h-[16] text-gray-800 mt-[4px]" />
                                                )}
                                                {item?.type_selected === 7 && (
                                                    <HomeIcon className="w-[16] h-[16] text-gray-800 mt-[4px]" />
                                                )}
                                                {item?.type_selected === 6 && (
                                                    <img
                                                        src={item?.type_icon}
                                                        alt={`${item?.type_name} Icon`}
                                                        className="w-[16] h-[16] ml-[2px] mr-[5px] mt-[4px]"
                                                    />
                                                )}
                                                {item?.type_selected === 8 && (
                                                    <CurrencyRupeeIcon className="w-[16] h-[16] text-gray-800 mt-[4.5px]" />
                                                )}
                                                {item?.type_selected === 9 && (
                                                    <StarIcon className="w-[16] h-[16] text-gray-800 mt-[4px]" />
                                                )}
                                                {item?.type_selected === 5 && (
                                                    <FireIcon className="w-[18] h-[18] text-white mt-[4px]" />
                                                )}
                                                {item?.type_selected === 10 && (
                                                    <img
                                                        src={item?.type_icon}
                                                        alt={`${item?.type_name} Icon`}
                                                        className="w-[21] h-[21] mt-[2px]"
                                                    />
                                                )}
                                                <span 
                                                    className={`text-[14px] font-normal mt-[4] ml-[4] ${
                                                        item?.type_selected === 5 ? 'text-white' : 'text-gray-500'
                                                    }`}
                                                >
                                                    {item?.type_name}
                                                </span>
                                                {![1, 5].includes(item?.type_selected) && (
                                                    <div className="w-[16] h-full flex flex-row items-center justify-center ml-[8] hidden group-hover:flex">
                                                        <XMarkIcon className="w-[16] h-[16] text-black group-hover:text-red-500" />
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                {showRightArrow && hovered && (
                                    <div 
                                        onClick={() => theScrollingRef.current.scrollLeft += 200}
                                        className="absolute right-0 top-[3] z-10 bg-white border-[1.5] border-gray-300 shadow-md rounded-full w-[30] h-[30] 
                                        hidden md:flex flex-row items-center justify-center cursor-pointer"
                                    >
                                        <ChevronRightIcon className="w-[18] h-[18] text-gray-600"/>
                                    </div>
                                )}
                            </div>
                        </div>
                        <ListingTheMainSortWindow />
                    </div>
                </div>
            </div>
        </>
    );
}