'use client';
import { currentUserSelectionFilterAtom } from "@/dataSets/currentUserSelectionFilterAtom";
import { locationFilterAtom } from "@/dataSets/currentUserSelectionLocationFiltorAtom";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";

export default function ListingPageFilterAndReset() {
    ////
    const [isResetFilterAvailable, setIsResetFilterAvailable] = useState();
    const [currentUserSelectedFilter, setCurrentUserSelectedFilter] = useAtom(currentUserSelectionFilterAtom);
    const [currentSelectedLocation, setCurrentSelectedLocation] = useAtom(locationFilterAtom);
    ////
    const checkAnyFilterAvailable = () => {
        ////
        let resetAvaialbe = false;
        ////
        if(
            currentSelectedLocation && 
            currentSelectedLocation?.locationState
        ){
            ////
            resetAvaialbe = true;
            ////
        }
        ////
        if(
            currentUserSelectedFilter && 
            currentUserSelectedFilter?.sub_category
        ){
            ////
            resetAvaialbe = true;
            ////
        }
        ////
        setIsResetFilterAvailable(resetAvaialbe);
        ////
    }
    ////
    useEffect(() => {
        ////Filter changed
        checkAnyFilterAvailable();
        ////
    }, [currentUserSelectedFilter,currentSelectedLocation]);
    ////
    return (
        <>
            <div className="flex flex-row mt-[0] justify-between pb-[7]">
                <div>
                    <span className="text-[20px] font-semibold">Filters</span>
                </div>
                <div className="mt-[5]">
                    {isResetFilterAvailable && (
                        <span 
                            onClick={() => {
                                setCurrentUserSelectedFilter(null);
                                ////Issue found in docker
                                setCurrentSelectedLocation(
                                    {
                                        "locationState": {},
                                        "locationDistrict": [],
                                        "locationPlace": null,
                                        "locationCords": null,
                                        "userTypedText": ""
                                    }
                                );
                            }}
                            className="text-[13px] md:text-gray-600 text-gray-800 font-normal cursor-pointer hover:text-[#e62252] transition-transform
                            duration-300 ease-in-out hover:scale-105"
                        >
                            Reset All
                        </span>
                    )}
                </div>
            </div>
            <div className="w-full border-b-1 border-gray-100"></div>
        </>
    );
}