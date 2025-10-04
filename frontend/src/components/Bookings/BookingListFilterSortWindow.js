'use client';
import { useState, useRef, useEffect } from "react";
import { 
    AdjustmentsVerticalIcon,
    ArrowTrendingDownIcon, 
    ArrowTrendingUpIcon, 
    CalendarIcon, 
    ChevronDownIcon, 
    ClockIcon
} from "@heroicons/react/24/outline";
import { useIsMobile } from "@/helpers/checkMobileOrNot";


export default function BookingListFilterSortWindow({userChangerFilterSort}) {
    ///Check is mobile
    const isMobile = useIsMobile();
    ////
    const [currentSelectedSort, setCurrentSelectedSort] = useState(1);
    const [currentSelectedFilter, setCurrentSelectedFilter] = useState(1);
    const [showDropdown, setShowDropdown] = useState(false);
    const containerRef = useRef(null);
    ////Sorting list
    const [sortingList, setSortingList] = useState([
        { 
            value: 1, 
            label: 'Check In Date', 
            icon: <ClockIcon className="w-[19px] h-[19px] ml-[8px] text-gray-800" />,
            iconSelected: <ClockIcon className="w-[19px] h-[19px] ml-[8px] text-black" />
        },
        { 
            value: 2, 
            label: 'Booking Date', 
            icon: <CalendarIcon className="w-[19px] h-[19px] ml-[8px] text-gray-800" />,
            iconSelected: <CalendarIcon className="w-[19px] h-[19px] ml-[8px] text-black" />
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
        }
    ]);
    ////
    const [theFilterItem, setTheFilterItem] = useState([
        {
            value : 1,
            label: 'Upcoming',
        },
        {
            value : 2,
            label: 'On going',
        },
        {
            value : 3,
            label: 'Completed',
        }
    ]);
    ////
    const userSelectedSortFromWindow = (value) => {
        ////
        if(value && value > 0){
            setCurrentSelectedSort(value);
            setShowDropdown(false);
            ////
            userChangerFilterSort(
                value, 
                currentSelectedFilter
            );
            ////
        }
        ////
    };
    ////
    const userChangedfilterSelection = (value) => {
        ////
        if(value && value > 0){
            setCurrentSelectedFilter(value);
            ////
            userChangerFilterSort(
                currentSelectedSort, 
                value
            );
            ////
        }
        ////
    };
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
        <>
            <div className="flex flex-row items-center mt-[8] gap-x-[10] md:mr-[10]">
                {!isMobile && 
                    <>
                        {theFilterItem && theFilterItem.map((item, index) => (
                            <div
                                key={index}
                                onClick={() => userChangedfilterSelection(item.value)}
                                className={`px-[15px] py-[5px] rounded-2xl cursor-pointer  
                                    ${currentSelectedFilter === item.value ? 'bg-[#f93f6c]' : 'bg-white'}
                                `}
                            >
                                <span className={`text-[13px] font-normal 
                                    ${currentSelectedFilter === item.value ? 'text-white' : 'text-gray-600'}`}
                                >
                                    {item.label}
                                </span>
                            </div>
                        ))}
                    </>
                }
                {isMobile && 
                    <select
                        value={currentSelectedFilter}
                        onChange={(e) => userChangedfilterSelection(parseInt(e.target.value))}
                        className="w-full px-[10px] rounded-md border border-gray-300 text-[13px] h-[37] mt-[-1]"
                    >
                        {theFilterItem &&
                        theFilterItem.map((item, index) => (
                            <option key={index} value={item.value}>
                                {item.label}
                            </option>
                        ))}
                    </select>
                }
            </div>
            <div className="relative" ref={containerRef}>
                <div className="h-[37px] pl-[10px] mt-[7]">
                    <div
                        className="h-[37px] flex flex-row justify-center rounded-md pl-[4] pr-[5] border border-gray-200 cursor-pointer pt-[6]"
                        onClick={() => setShowDropdown((prev) => !prev)}
                    >
                        {/* {sortingList.find((item) => item.value === currentSelectedSort)?.icon} */}
                        <AdjustmentsVerticalIcon className="w-[20px] h-[20px] ml-[5px] mt-[1px] text-gray-800" />
                        <span className="pl-[6px] pr-[3px] text-[15px] ml-[2px] mt-[1] font-normal text-black">
                            {sortingList.find((item) => item.value === currentSelectedSort)?.label || 'Starting Soon'}
                        </span>
                        <ChevronDownIcon className="w-[18px] h-[18px] ml-[5px] mt-[3] text-black" />
                    </div>
                </div>
                {showDropdown && (
                    <div className="absolute top-[50px] right-0 w-[220] z-10 bg-white border border-gray-100 rounded-md shadow-xl z-100">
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
        </>
    );
}
