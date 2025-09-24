'use client';
import { useState, useRef, useEffect } from "react";
import { 
    AdjustmentsVerticalIcon,
    ArrowTrendingDownIcon, 
    ArrowTrendingUpIcon, 
    ChevronDownIcon, 
    FireIcon, 
    MapPinIcon, 
    SwatchIcon 
} from "@heroicons/react/24/outline";
import { useAtom } from "jotai";
import { currentUserSelectionFilterAtom } from "@/dataSets/currentUserSelectionFilterAtom";
import { locationFilterAtom } from "@/dataSets/currentUserSelectionLocationFiltorAtom";


export default function ListingTheMainSortWindow() {
    ////
    const [currentUserSelectedFilter, setCurrentUserSelectedFilter] = useAtom(currentUserSelectionFilterAtom);
    const [currentSelectedLocation, setCurrentSelectedLocation] = useAtom(locationFilterAtom);
    /////
    const [currentSelectedSort, setCurrentSelectedSort] = useState(1);
    const [showDropdown, setShowDropdown] = useState(false);
    const containerRef = useRef(null);
    ////Sorting list
    const [sortingList, setSortingList] = useState([
        { 
            value: 1, 
            label: 'Trending Now', 
            icon: <FireIcon className="w-[19px] h-[19px] ml-[8px] text-gray-800" />,
            iconSelected: <FireIcon className="w-[19px] h-[19px] ml-[8px] text-black" />
        },
        { 
            value: 2, 
            label: 'Just Listed' , 
            icon: <SwatchIcon className="w-[19px] h-[19px] ml-[8px] text-gray-800" />,
            iconSelected: <SwatchIcon className="w-[19px] h-[19px] ml-[8px] text-black" />
        },
        { 
            value: 3, 
            label: 'Lowest Price', 
            icon: <ArrowTrendingUpIcon className="w-[19px] h-[19px] ml-[8px] text-gray-800" />,
            iconSelected: <ArrowTrendingUpIcon className="w-[19px] h-[19px] ml-[8px] text-black" /> 
        },
        { 
            value: 4, 
            label: 'Highest Price', 
            icon: <ArrowTrendingDownIcon className="w-[19px] h-[19px] ml-[8px] text-gray-800" />,
            iconSelected: <ArrowTrendingDownIcon className="w-[19px] h-[19px] ml-[8px] text-black" />  
        },
        // { 
        //     value: 5, 
        //     label: 'Nearby Deals', 
        //     icon: <MapPinIcon className="w-[19px] h-[19px] ml-[8px] text-gray-800" />,
        //     iconSelected: <MapPinIcon className="w-[19px] h-[19px] ml-[8px] text-black" /> 
        // },
    ]);
    ////
    const whenLocationFilterHasChanged = () => {
        ////
        const hasValidCoords = currentSelectedLocation?.locationCords?.length > 0;
        ////
        setSortingList((prevList) => {
            const withoutNearby = prevList.filter(item => item.value !== 5);
            if (hasValidCoords) {
                // Nearby item definition
                const nearbyItem = {
                    value: 5,
                    label: 'Nearby Deals',
                    icon: <MapPinIcon className="w-[19px] h-[19px] ml-[8px] text-gray-800" />,
                    iconSelected: <MapPinIcon className="w-[19px] h-[19px] ml-[8px] text-black" />
                };
                return [...withoutNearby, nearbyItem];
            } else {
                //////######
                return withoutNearby;
            }
        });
        ////
    }
    ////
    useEffect(() => {
        ////
        whenLocationFilterHasChanged();
        ////
    }, [currentSelectedLocation]);
    ////
    const userSelectedSortFromWindow = (value) => {
        ////
        if(value && value > 0){
            if(currentUserSelectedFilter?.currentSortingOrder !== value){
                setCurrentUserSelectedFilter({
                    ...currentUserSelectedFilter,
                    currentSortingOrder: value
                });
                setCurrentSelectedSort(value);
                setShowDropdown(false);
            }
        }
        ////
    };
    ////
    useEffect(() => {
        ////
        if(
            currentUserSelectedFilter && 
            currentUserSelectedFilter?.currentSortingOrder && 
            currentUserSelectedFilter?.currentSortingOrder > 0 
        ){
            setCurrentSelectedSort(currentUserSelectedFilter?.currentSortingOrder);
        }
        ////
    }, [currentUserSelectedFilter]);
    // Hide dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);
    ////
    return (
        <div className="relative" ref={containerRef}>
            <div className="h-[37px] pl-[10px]">
                <div
                    className="md:h-[37px] h-[34px] flex flex-row justify-center rounded-md pl-[4] pr-[5] border border-gray-200 cursor-pointer md:pt-[6] pt-[4]"
                    onClick={() => setShowDropdown((prev) => !prev)}
                >
                    {/* {sortingList.find((item) => item.value === currentSelectedSort)?.icon} */}
                    <AdjustmentsVerticalIcon className="w-[20px] h-[20px] ml-[5px] mt-[1px] text-gray-800" />
                    <span className="pl-[3px] text-[15px] ml-[2px] mt-[1] font-normal text-black">
                        {sortingList.find((item) => item.value === currentSelectedSort)?.label || 'Trending Now'}
                    </span>
                    <ChevronDownIcon className="w-[18px] h-[18px] ml-[5px] mt-[3] text-black" />
                </div>
            </div>
            {showDropdown && (
                <div className="absolute md:top-[42px] top-[38px] right-0 w-[220] z-10 bg-white border border-gray-100 rounded-md shadow-xl z-100">
                    <div className="flex flex-col items-left justify-left py-[2] px-[2]">
                        {sortingList && sortingList.map((item, index) => (
                            <div
                                key={index}
                                onClick={() => userSelectedSortFromWindow(item?.value)}
                                className={`w-full h-[50px] flex flex-row items-center px-[15px] cursor-pointer 
                                    hover:bg-gray-100 hover:rounded-md 
                                    ${item.value === currentSelectedSort ? 'bg-gray-200 rounded-md' : ''}
                                `}
                            >
                                {item.value === currentSelectedSort ? item.iconSelected : item.icon}
                                <span
                                    className={`pl-[8px] text-[16px] font-normal mt-[4px] ${
                                        item.value === currentSelectedSort ? 'text-black' : 'text-gray-800'
                                    }`}
                                >
                                    {item.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
