'use client';
import { useEffect, useState } from "react";
import { useAtom } from "jotai";
import { currentUserSelectionFilterAtom } from "@/dataSets/currentUserSelectionFilterAtom";
import { locationFilterAtom } from "@/dataSets/currentUserSelectionLocationFiltorAtom";

export default function ListingPageDynamicHeaderOne() {
    ////
    const [currentUserSelectedFilter, setCurrentUserSelectedFilter] = useAtom(currentUserSelectionFilterAtom);
    const [currentSelectedLocation, setCurrentSelectedLocation] = useAtom(locationFilterAtom);
    ////
    const [theMainHeadCategory, setTheMainHeadCategory] = useState("Explore All");
    const [theMainLocation, setTheMainLocation] = useState("India");
    ////
    const whenTheSelectedItemsChanged = () => {
        ////
        if(
            currentUserSelectedFilter && 
            currentUserSelectedFilter?.sub_category_name && 
            currentUserSelectedFilter?.sub_category_name.length > 0
        ){
            setTheMainHeadCategory(currentUserSelectedFilter?.sub_category_name);
        }else{
            setTheMainHeadCategory("Explore All");
        }
        ////
        if (
            currentSelectedLocation &&
            currentSelectedLocation?.locationPlace &&
            currentSelectedLocation?.locationPlace.length > 0
        ) {
            setTheMainLocation(currentSelectedLocation.locationPlace);
        }else if (
            currentSelectedLocation &&
            currentSelectedLocation?.locationDistrict &&
            currentSelectedLocation?.locationDistrict[0] &&
            currentSelectedLocation?.locationDistrict[0]?.districtName &&
            currentSelectedLocation?.locationDistrict[0]?.districtName.length > 0
        ) {
            setTheMainLocation(currentSelectedLocation.locationDistrict[0].districtName);
        }else if (
            currentSelectedLocation &&
            currentSelectedLocation?.locationState &&
            currentSelectedLocation?.locationState?.stateName &&
            currentSelectedLocation?.locationState?.stateName.length > 0
        ) {
            setTheMainLocation(currentSelectedLocation.locationState.stateName);
        }else {
            setTheMainLocation("India");
        }
        ////
    }
    ////
    useEffect(() => {
        const timeout = setTimeout(() => {
            ////
            whenTheSelectedItemsChanged();
            ////
        }, 50); // slight delay allows DOM layout to update
        return () => clearTimeout(timeout);
    }, [currentUserSelectedFilter, currentSelectedLocation]);
    ////
    return (
        <>
            <div className="w-full hidden md:block">
                <div className="flex flex-row">
                    <div className="flex-1 mt-[5]">
                        <span className="text-[25px] font-semibold text-gray-800">
                            Discover {theMainLocation} - {theMainHeadCategory}
                        </span>
                    </div>
                </div>
                <div className="w-full mt-[2] border-b-1 border-gray-100"></div>
            </div>
        </>
    );
}