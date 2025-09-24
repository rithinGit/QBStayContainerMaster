'use client';
import { useEffect, useRef, useState } from 'react';
import AutocompleteLocationSearch from '../SearchHeader/AutocompleteLocationSearch';
import MainCalendarDateSelector from '../CalendarHolder/MainCalendarDateSelector';
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid';
import GuestPeopleSelection from '../GuestHolder/GuestPeopleSelection';
import '@/styles/HeaderSearchInclude.css';
import { useAtom } from 'jotai';
import { usePathname, useRouter } from 'next/navigation';
import { locationFilterAtom } from '@/dataSets/currentUserSelectionLocationFiltorAtom';
import { theLocationSelectionText, theSelectedDatesText, theSelectedGuestsText } from '@/helpers/selectedSearchHeadHelper';
import { currentDatesDataAtom } from '@/dataSets/cuurentDateSelectDataAtom';
import { currentGuestsDataAtom } from '@/dataSets/currentGuestsDataAtom';
import { useIsMobile } from "@/helpers/checkMobileOrNot";

export default function HomeSearchManage({ viewType }) {
    ////Check is mobile
    const isMobile = useIsMobile();
    ////
    const router = useRouter();
    const pathname = usePathname();
    ////
    const [currentWindow, setCurrentWindow] = useState(0);
    const [theOpenBoxWidth, setTheOpenBoxWidth] = useState(0);
    const [theOpenBoxLeft, setTheOpenBoxLeft] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    ////
    const [currentSelectedLocation, setCurrentSelectedLocation] = useAtom(locationFilterAtom);
    const [currentSelectedDate, setCurrentSelectedDate] = useAtom(currentDatesDataAtom);
    const [currentSelectedGuest, setCurrentSelectedGuest] = useAtom(currentGuestsDataAtom);
    ////
    const triggerRef = useRef(null);
    const dropdownRefLocation = useRef(null);
    const dropdownRefGuest = useRef(null);
    const dropdownRefCalendar = useRef(null);
    ////
    const toogleDropDownAction = (window) => {
        ////
        if(!isOpen){
            setIsOpen(true);
        }
        ////
        setCurrentWindow(window);
        ////
    }
    ////
    const theUserClickedSearchGoListing = () => {
        ////
        if (pathname !== '/listing') {
            router.push('/listing');
        }else{
            setIsOpen(false);
            setCurrentWindow(0);
        }
        ////
    }
    ////
    useEffect(() => {
        ////
        const handleClickOutside = (e) => {
            ////
            const clickedOutsideTrigger = triggerRef.current && !triggerRef.current.contains(e.target);
            const clickedOutsideLocation = dropdownRefLocation.current && !dropdownRefLocation.current.contains(e.target);
            const clickedOutsideGuest = dropdownRefGuest.current && !dropdownRefGuest.current.contains(e.target);
            const clickedOutsideCalendar = dropdownRefCalendar.current && !dropdownRefCalendar.current.contains(e.target);
            ////
            if (clickedOutsideTrigger && clickedOutsideLocation && clickedOutsideGuest && clickedOutsideCalendar) {
                setIsOpen(false);
                setCurrentWindow(0);
            }
            ////
        };
        const handleResize = () => {
            setIsOpen(false);
            setCurrentWindow(0);
        };
        document.addEventListener('mousedown', handleClickOutside);
        ////Resize hide only in web
        if (!isMobile) {
            window.addEventListener('resize', handleResize);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            ////Not enabled on mobile
            if (!isMobile) {
                window.removeEventListener('resize', handleResize);
            }
        };
        ////
    }, []);
    ////Disable body scroll only when dropdown is open
    useEffect(() => {
        if (isOpen) {
            ////When home scroll when selected item to top
            if (viewType === 1) {
                const selector = document.getElementById('SearchSelectorHold');
                if (selector) {
                    const topOffset = selector.getBoundingClientRect().top + window.pageYOffset - 10;
                    window.scrollTo({ top: topOffset, behavior: 'smooth' });
                }
            }
            ////
            document.body.style.overflow = "hidden";
            setTheOpenBoxLeft(triggerRef.current?.getBoundingClientRect().left);
            setTheOpenBoxWidth(triggerRef.current?.offsetWidth);
            /////
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);
    ////
    return (
        <>
            {viewType === 1 ? (
                <div className="w-full h-[70] items-center justify-center flex flex-row mt-[30]">
                    <div 
                        className="w-[900] h-full border border-gray-200 rounded-full flex flex-row"
                        ref={triggerRef}
                    >
                        <div className="flex-1 h-full" id='SearchSelectorHold'>
                            <div className="flex flex-row">
                                <div 
                                    onClick={() => toogleDropDownAction(1)}
                                    className="basis-[30%] pl-[30] mt-[9] border-r border-gray-200 cursor-pointer"
                                >
                                    <div>
                                        <span className="font-medium text-gray-800 text-sm">Where to?</span>
                                    </div>
                                    <div>
                                        <span className="font-normal text-gray-500 text-sm">Search destinations</span>
                                    </div>
                                </div>
                                <div className="basis-[50%] flex flex-row">
                                    <div 
                                        onClick={() => toogleDropDownAction(2)}
                                        className="basis-[50%] mt-[9] border-r border-gray-200 pl-[20] cursor-pointer"
                                    >
                                        <div>
                                            <span className="font-medium text-gray-800 text-sm">Check In</span>
                                        </div>
                                        <div>
                                            <span className="font-normal text-gray-500 text-sm">Add dates</span>
                                        </div>
                                    </div>
                                    <div 
                                        onClick={() => toogleDropDownAction(2)}
                                        className="basis-[50%] mt-[9] pl-[20] cursor-pointer"
                                    >
                                        <div>
                                            <span className="font-medium text-gray-800 text-sm">Check Out</span>
                                        </div>
                                        <div>
                                            <span className="font-normal text-gray-500 text-sm">Add dates</span>
                                        </div>
                                    </div>
                                </div>
                                <div 
                                    onClick={() => toogleDropDownAction(3)}
                                    className="basis-[20%] pl-[30] mt-[9] border-l border-gray-200 cursor-pointer">
                                    <div>
                                        <span className="font-medium text-gray-800 text-sm">Who?</span>
                                    </div>
                                    <div>
                                        <span className="font-normal text-gray-500 text-sm">Add guests</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-[70] h-full items-center justify-center flex flex-row">
                            <div className="w-[60] h-[60] bg-[#f93f6c] rounded-full items-center justify-center flex flex-row">
                                <MagnifyingGlassIcon className="w-[25] h-[25] text-white" />
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="w-full h-[54] items-center justify-center flex flex-row relative">
                    <div 
                        className={`w-full md:w-[500] h-full border border-gray-300 bg-gray-50 md:rounded-full rounded-xl flex flex-row
                            ${!isOpen ? 'box_contain_shadow_header' : ''}`
                        }
                        ref={triggerRef}
                    >
                        <div className="flex flex-row h-full w-full">
                            <div 
                                onClick={() => toogleDropDownAction(1)}
                                className='w-[34%] h-full cursor-pointer overflow-hidden'
                            >
                                <div className='flex flex-col pl-[15%] pr-[2%] mt-[7]'>
                                    <span className="font-medium text-gray-800 text-[13px] md:text-sm">Where to?</span>
                                    <span className="text-gray-500 md:text-xs text-[12px] font-normal truncate">
                                        {theLocationSelectionText(currentSelectedLocation)}
                                    </span>
                                </div>
                            </div>
                            <div 
                                onClick={() => toogleDropDownAction(2)}
                                className='w-[30%] h-full overflow-hidden cursor-pointer'
                                id='CheckInCheckOutHold'
                            >
                                <div className='flex flex-col pl-[10%] border-l border-r border-gray-200 mt-[7] pr-[2%]'>
                                    <span className="font-medium text-gray-800 text-[13px] md:text-sm">When?</span>
                                    <span className="text-gray-500 md:text-xs text-[12px] font-normal truncate">
                                        {theSelectedDatesText(currentSelectedDate)}
                                    </span>
                                </div>
                            </div>
                            <div 
                                //onClick={() => toogleDropDownAction(3)}
                                className='w-[36%] h-full overflow-hidden cursor-pointer relative'
                            >
                                <div 
                                    onClick={() => toogleDropDownAction(3)}
                                    className='flex flex-col pl-[10%] pr-[56] h-full pt-[7]'
                                    id='WhoHoldRoomAdult'
                                >
                                    <span className="font-medium text-gray-800 text-[13px] md:text-sm">Who?</span>
                                    <span className="text-gray-500 md:text-xs text-[12px] font-normal truncate">
                                        {theSelectedGuestsText(currentSelectedGuest)}
                                    </span>
                                </div>
                                <div 
                                    onClick={() => theUserClickedSearchGoListing()}
                                    className="absolute top-0 right-0 w-[46] h-[46] bg-[#f93f6c] 
                                    md:rounded-full rounded-lg items-center justify-center flex flex-row mt-[3] mr-[3] z-100"
                                >
                                    <MagnifyingGlassIcon className="w-[25] h-[25] text-white" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            <AutocompleteLocationSearch 
                dropdownRefLocation={dropdownRefLocation} 
                triggerRef={triggerRef} 
                isOpen={isOpen && currentWindow == 1}
                setIsOpen={setIsOpen}
                viewType={viewType}
                theOpenBoxWidth={theOpenBoxWidth}
                theOpenBoxLeft={theOpenBoxLeft} 
            />
            <MainCalendarDateSelector 
                dropdownRefCalendar={dropdownRefCalendar} 
                triggerRef={triggerRef} 
                isOpen={isOpen && currentWindow == 2}
                viewType={viewType}
                setIsOpen={setIsOpen}
                theOpenBoxWidth={theOpenBoxWidth}
                theOpenBoxLeft={theOpenBoxLeft} 
            />
            <GuestPeopleSelection 
                dropdownRefGuest={dropdownRefGuest} 
                triggerRef={triggerRef} 
                isOpen={isOpen && currentWindow == 3}
                viewType={viewType}
                setIsOpen={setIsOpen} 
                theOpenBoxWidth={theOpenBoxWidth}
                theOpenBoxLeft={theOpenBoxLeft}
            />
        </>
    );
}