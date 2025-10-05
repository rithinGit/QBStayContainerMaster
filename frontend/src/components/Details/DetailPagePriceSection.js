'use client';
import { useEffect, useState } from "react";
import { CalendarDaysIcon, ChevronDownIcon, ShieldCheckIcon, UsersIcon } from "@heroicons/react/24/outline";
import { formatPriceIndianStandard } from "@/helpers/priceFormatorCommon";
import { useAtom } from "jotai";
import { currentDatesDataAtom } from "@/dataSets/cuurentDateSelectDataAtom";
import { theSelectedDatesText, theSelectedGuestsText } from "@/helpers/selectedSearchHeadHelper";
import { currentGuestsDataAtom } from "@/dataSets/currentGuestsDataAtom";
import { useRouter } from 'next/navigation';
import { createAndReturnAdUrlFromDetails, createBookingRoomCountParams } from "@/helpers/createAdUrlFromData";
import { storePreviousPage } from "@/helpers/thePreviousPageManager";
import { useIsMobile } from "@/helpers/checkMobileOrNot";
//import '@/styles/DetailPageExtraInclude.css';

export default function DetailPagePriceSection({detailPageData}) {
    ///Check is mobile
    const isMobile = useIsMobile();
    ////
    const router = useRouter();
    ////
    const [priceAndOfferData, setPriceAndOfferData] = useState(null);
    const [currentSelectedDate, setCurrentSelectedDate] = useAtom(currentDatesDataAtom);
    const [currentSelectedGuest, setCurrentSelectedGuest] = useAtom(currentGuestsDataAtom);
    ////
    const [theDateSelectValid, setTheDateSelectValid] = useState(0);
    const [theGuestSelectValid, setTheGuestSelectValid] = useState(0);
    ////
    function arrangePriceDataFromHere(detailPageData) {
        ////
        if (
            detailPageData?.ad_details_hold_main_data && 
            detailPageData?.ad_details_hold_main_data?.ad_current_status_here && 
            detailPageData?.ad_details_hold_main_data?.ad_current_status_here == 1
        ) {
            ////
            const theMainInformation = detailPageData?.ad_details_hold_main_data;
            ////
            let bookingPrice   = theMainInformation?.ad_details_page_product_price_v || 0;
            let lastPriceVal   = theMainInformation?.last_price_vl || 0;
            let isOnOfferPrice = 0;
            ////
            if(lastPriceVal > 0) {
                ////
                if(bookingPrice < lastPriceVal){
                    isOnOfferPrice = 1;
                }
                ////
            }
            ////
            setPriceAndOfferData({
                isOnOfferPrice: isOnOfferPrice,
                bookingPrice: bookingPrice,
                lastPriceVal: lastPriceVal
            });
            ////
        }
        ////
    }
    ////
    const userClickedChekInCheckoutChange = () => {
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        // Wait for DOM to settle, then try to find and click the element
        setTimeout(() => {
            const el = document.getElementById('CheckInCheckOutHold');
            if (el) {
                el.click();
            } else {
                //console.warn('CheckInCheckOutHold not found');
            }
        }, 500); // Adjust timeout if needed
        ////
    };
    ////
    const userClickedAdultOrRoomSelection = () => {
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        // Wait for DOM to settle, then try to find and click the element
        setTimeout(() => {
            const el = document.getElementById('WhoHoldRoomAdult');
            if (el) {
                el.click();
            } else {
                //console.warn('CheckInCheckOutHold not found');
            }
        }, 500); // Adjust timeout if needed
        ////
    };
    ////
    const userStartedTheReservation = (type) => {
        ////
        const isDateValid =
            Array.isArray(currentSelectedDate) &&
            currentSelectedDate.length > 0 &&
            currentSelectedDate?.[0]?.fullDate?.length > 0;
        ////
        const isGuestValid =
            currentSelectedGuest &&
            typeof currentSelectedGuest === 'object' &&
            currentSelectedGuest.adults > 0;
        ////
        setTheDateSelectValid(isDateValid ? 1 : 2);
        setTheGuestSelectValid(isGuestValid ? 1 : 2);
        ////When called from button
        if(type == 1){
            if (!isDateValid) {
                userClickedChekInCheckoutChange();
            } else if (!isGuestValid) {
                userClickedAdultOrRoomSelection();
            }
            ////When button click
            if(isDateValid && isGuestValid){
                ////
                userSelectedReservation(detailPageData);
                ////
            }
            ////
        }
        ////
    };
    ////The reservation started
    const userSelectedReservation = (theAdMasterItem) => {
        ////
        let adUrlData = createAndReturnAdUrlFromDetails(theAdMasterItem);
        let thSearchData = createBookingRoomCountParams(currentSelectedGuest,currentSelectedDate);
        ////
        if(adUrlData && adUrlData.length > 0 && thSearchData && thSearchData.length > 0){
            ////Previous page
            storePreviousPage({
                type : 3,
                route: 'Details',
                location: '/details/'+adUrlData,
            });
            ////
            router.push('/reserve/'+adUrlData+thSearchData);
            ////
        } ////#####
        ////
    }
    ////
    useEffect(() => {
        ////
        if(theDateSelectValid != 0 && theGuestSelectValid != 0) {
            ////
            userStartedTheReservation(2);
            ////
        }
        ////
    }, [currentSelectedDate, currentSelectedGuest]);
    ////
    useEffect(() => {
        ////
        arrangePriceDataFromHere(detailPageData);
        ////
    }, [detailPageData]);
    ////
    return (
        <>
            {!isMobile == true && (
                <div className='w-full pb-[20] border border-[1px] border-gray-200 rounded-xl mt-[7] relative box-shadow-pricing-window'>
                    <div className="flex flex-row justify-end">
                        {priceAndOfferData?.isOnOfferPrice == 1 &&
                            <div className="px-[10] bg-[#672e88] rounded-tr-xl rounded-bl-xl mr-[-1] mt-[-1]">
                                <span className="font-normal text-sm text-white">
                                    Special Offer
                                </span>
                            </div>
                        }
                    </div>
                    <div className='px-[20] flex flex-row items-center'>
                        <div className='flex flex-row items-center mt-[20]'>
                            {priceAndOfferData?.isOnOfferPrice == 1 &&
                                <span className='font-medium text-3xl line-through text-[#B1B5C3] pr-[10]'>
                                    ₹{formatPriceIndianStandard(priceAndOfferData?.lastPriceVal)}
                                </span>
                            }
                            <span className='font-medium text-3xl text-black'>
                                ₹{formatPriceIndianStandard(priceAndOfferData?.bookingPrice)}
                            </span>
                            <span className='font-normal text-xs text-gray-400 pt-[3] px-[4]'>
                                /
                            </span>
                            <span className='font-normal text-base text-gray-600 pt-[3]'>
                                night
                            </span>
                        </div>
                    </div>
                    <div className='px-[20] mt-[25]'>
                        <div className='w-full border border-gray-100 bg-[#f9f9f9] rounded-2xl py-[5] px-[10]'>
                            <div className='w-full h-[58] flex flex-row'>
                                <div 
                                    onClick={() => userClickedChekInCheckoutChange()}
                                    className='w-[50%] h-full border-r border-[#e0e0e0] mt-[4] pl-[5] cursor-pointer'
                                >
                                    <div className="flex flex-row items-center gap-x-[10] mt-[5] w-full overflow-hidden cursor-pointer">
                                        <CalendarDaysIcon className="w-[25] h-[25] text-gray-500" />
                                        <div className="flex flex-col w-full overflow-hidden">
                                            <span className='font-normal text-[11px] text-gray-400'>
                                                Check - In
                                            </span>
                                            <span 
                                                className={`font-normal text-[14px] text-black truncate pr-[5] ${
                                                    theDateSelectValid == 2 ? 'text-red-600' : ''
                                                }`}
                                            >
                                                {theSelectedDatesText(currentSelectedDate,1)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div 
                                    onClick={() => userClickedChekInCheckoutChange()}
                                    className='w-[50%] h-full mt-[4] pl-[15] cursor-pointer'
                                >
                                    <div className="flex flex-row items-center gap-x-[10] mt-[5] w-full overflow-hidden">
                                        <CalendarDaysIcon className="w-[25] h-[25] text-gray-500" />
                                        <div className="flex flex-col w-full overflow-hidden">
                                            <span className='font-normal text-[11px] text-gray-400'>
                                                Check - Out
                                            </span>
                                            <span 
                                                className={`font-normal text-[14px] text-black truncate pr-[5] ${
                                                    theDateSelectValid == 2 ? 'text-red-600' : ''
                                                }`}
                                            >
                                            {theSelectedDatesText(currentSelectedDate,2)} 
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div 
                                onClick={() => userClickedAdultOrRoomSelection()}
                                className='w-full h-[63] border-t border-gray-200 pl-[5] mt-[4] flex flex-row justify-between items-center cursor-pointer'
                            >
                                <div className='flex flex-row w-full overflow-hidden'>
                                    <div className="flex-1 flex flex-row w-full overflow-hidden items-center">
                                        <UsersIcon className="w-[25] h-[25] text-gray-500" />
                                        <div className='flex flex-col mt-[4] ml-[10] overflow-hidden w-full'>
                                            <span className='font-normal text-[11px] text-gray-400'>
                                                Guests
                                            </span>
                                            <span 
                                                className={`font-normal text-[14px] text-black truncate pr-[5] ${
                                                    theGuestSelectValid == 2 ? 'text-red-600' : ''
                                                }`}
                                            >
                                                {theSelectedGuestsText(currentSelectedGuest)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className='w-[20] h-[20] items-center justify-center flex flex-row'>
                                    <ChevronDownIcon className="w-[20] h-[20] text-gray-500" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='px-[20] flex flex-row items-center mt-[25]'>
                        <div 
                            onClick={() => userStartedTheReservation(1)}
                            className='w-full h-[50] bg-[#e62252] rounded-2xl flex flex-row items-center justify-center
                            transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer'
                        >
                            <span className='font-medium text-[16px] text-white'>
                                Reserve Now
                            </span>
                        </div>            
                    </div>
                    <div className='px-[20] flex flex-row justify-center mt-[18]'>
                        <ShieldCheckIcon className="w-[15] h-[15] text-gray-500" />
                        <span className='font-normal text-[13px] text-gray-500 ml-[4] mt-[-2]'>
                            Securely managed by QB.
                        </span>
                    </div>
                </div>
            )}
            {isMobile == true && (
                <div className="w-full fixed bottom-0 left-0 bg-white rounded-t-2xl border-t border-gray-300 pt-[4] pb-[15] z-99 shadow-xl">
                    <div className="flex flex-row px-[10]">
                        <div className="flex-1 mt-[5]">
                            <div className="flex flex-row">
                                <span className='font-normal text-sm text-gray-500 pt-[5]'>
                                    Price
                                </span>
                            </div>
                            <div className="flex flex-row items-center mt-[0]">
                                {priceAndOfferData?.isOnOfferPrice == 1 &&
                                    <span className='font-medium text-lg line-through text-[#B1B5C3] pr-[5]'>
                                        ₹{formatPriceIndianStandard(priceAndOfferData?.lastPriceVal)}
                                    </span>
                                }
                                <span className='font-medium text-2xl text-black'>
                                    ₹{formatPriceIndianStandard(priceAndOfferData?.bookingPrice)}
                                </span>
                                <span className='font-normal text-xs text-gray-400 pt-[2] px-[4]'>
                                    /
                                </span>
                                <span className='font-normal text-base text-gray-600 pt-[3]'>
                                    night
                                </span>
                            </div>
                        </div>
                        <div className="w-[150] mt-[10]">
                            <div 
                                onClick={() => userStartedTheReservation(1)}
                                className='w-full h-[50] bg-[#e62252] rounded-2xl flex flex-row items-center justify-center
                                transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer
                                select-none'
                            >
                                <span className='font-medium text-[16px] text-white select-none'>
                                    Reserve Now
                                </span>
                            </div>    
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}