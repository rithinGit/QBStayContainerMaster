'use client';
import { useEffect, useState } from "react";
import { useAtom } from "jotai";
import { currentDatesDataAtom } from "@/dataSets/cuurentDateSelectDataAtom";
import { currentGuestsDataAtom } from "@/dataSets/currentGuestsDataAtom";
import { howManyNightsSelectedText, theSelectedDatesText, theSelectedGuestsText } from "@/helpers/selectedSearchHeadHelper";
import { createBookingRoomCountParams } from "@/helpers/createAdUrlFromData";


export default function ReservePageYourTripInfo({theProceedWithIt, setTheValidDatesData, setTheValidGuestsData, changeCurrentPricing}) {
    ////
    const [currentSelectedDate, setCurrentSelectedDate] = useAtom(currentDatesDataAtom);
    const [currentSelectedGuest, setCurrentSelectedGuest] = useAtom(currentGuestsDataAtom);
    ////
    const [theDateSelectValid, setTheDateSelectValid] = useState(0);
    const [theGuestSelectValid, setTheGuestSelectValid] = useState(0);
    ////
    const [userChangedTripInfo, setUserChangedTripInfo] = useState(0);
    ////
    const userClickedChekInCheckoutChange = () => {
        ////
        setUserChangedTripInfo(prev => prev + 1);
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
        ////
        setUserChangedTripInfo(prev => prev + 1);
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
        ////Update global///////
        if(isDateValid == 1 && isGuestValid == 1){
            ////
            setTheValidDatesData(currentSelectedDate);
            setTheValidGuestsData(currentSelectedGuest);
            ////
        }else{
            ////
            setTheValidDatesData(null);
            setTheValidGuestsData(null);
            ////
        }
        ////When valid update reload price
        if(type == 1 && userChangedTripInfo > 0 && isDateValid == 1 && isGuestValid == 1){
            ////
            userChangedTripInfoWorkWithIt();
            ////
        }
        ////
    };
    ////
    const userChangedTripInfoWorkWithIt = () => {
        ////
        const thSearchData = createBookingRoomCountParams(currentSelectedGuest,currentSelectedDate,2);
        const thSearchDataUrl = createBookingRoomCountParams(currentSelectedGuest,currentSelectedDate,1);
        ////
        if (
            thSearchData &&
            typeof thSearchData === 'object' &&
            !Array.isArray(thSearchData) &&
            Object.keys(thSearchData).length > 0 && 
            thSearchDataUrl && 
            thSearchDataUrl.length > 4
        ){        
            ////
            changeCurrentPricing(thSearchData,thSearchDataUrl);
            ////
        }
        ////
    };
    ////
    useEffect(() => {
        ////
        //if(theDateSelectValid != 0 && theGuestSelectValid != 0) {
            ////
            userStartedTheReservation(1);
            ////
        //}
        ////
    }, [currentSelectedDate, currentSelectedGuest]);
    ////
    useEffect(() => {
        ////
        if(theProceedWithIt > 0){
            ////
            userStartedTheReservation();
            ////
        }
        ////
    }, [theProceedWithIt]);
    ////
    return (
        <>
            <div className="md:px-[0] px-[10] md:pb-[0] pb-[30]">
                <div className="w-full mt-[25]" id="YourTripHold">
                    <span className='font-medium text-[20px] text-gray-700'>
                        Your trip
                    </span>
                </div>
                <div className="flex flex-row mt-[20] w-full md:gap-x-[20] gap-x-[5]">
                    <div className="md:w-[72%] w-[68%] h-full rounded-xl">
                        <div className="flex flex-row md:gap-x-[0] gap-x-[5]">
                            <div 
                                onClick={() => userClickedChekInCheckoutChange()}
                                className="flex-1 h-[100 cursor-pointer"
                            >
                                <div 
                                    className={`flex flex-col md:pl-[20px] pl-[10px] rounded-xl py-[15] ${
                                        theDateSelectValid == 2 ? 'border-[1] border-red-400' : 'border md:border-gray-200 border-gray-300'
                                    }`}
                                >
                                    <span className="font-normal text-[13px] text-gray-400">
                                        Check-in
                                    </span>
                                    <span className="font-medium md:text-[23px] text-[18px] text-gray-600">
                                        {theSelectedDatesText(currentSelectedDate,1,1)}
                                    </span>
                                    <span className="font-normal md:text-[13px] text-[12px] text-gray-500">
                                        {theSelectedDatesText(currentSelectedDate,2,2)}
                                    </span>
                                </div>
                            </div>
                            <div className="hidden md:block w-[120] h-[100] px-[8]">
                                <div className="flex flex-row items-center justify-center h-full">
                                    <div className="flex-1 h-[1px] bg-gray-200"></div>
                                    <span className="text-[13px] text-gray-500 font-normal px-[8]">
                                        {howManyNightsSelectedText(currentSelectedDate)}
                                    </span>
                                    <div className="flex-1 h-[1px] bg-gray-200"></div>
                                </div>
                            </div>
                            <div 
                                onClick={() => userClickedChekInCheckoutChange()}
                                className="flex-1 h-[100] cursor-pointer"
                            >
                                <div 
                                    className={`flex flex-col md:pl-[20px] pl-[10px] rounded-xl py-[15] ${
                                        theDateSelectValid == 2 ? 'border-[1] border-red-400' : 'border border md:border-gray-200 border-gray-300'
                                    }`}
                                >
                                    <span className="font-normal text-[13px] text-gray-400">
                                        Check-out
                                    </span>
                                    <span className="font-medium md:text-[23px] text-[18px] text-gray-600">
                                        {theSelectedDatesText(currentSelectedDate,2,1)}
                                    </span>
                                    <span className="font-normal md:text-[13px] text-[12px] text-gray-500">
                                        {theSelectedDatesText(currentSelectedDate,2,2)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="md:w-[28%] w-[32%] h-full">
                        <div className="flex-1 h-[100">
                            <div 
                                onClick={() => userClickedAdultOrRoomSelection()}
                                className={`flex flex-col md:pl-[20px] pl-[10px] bg-gray-50 rounded-xl py-[15] cursor-pointer ${
                                    theGuestSelectValid == 2 ? 'border-[1] border-red-400' : 'border border md:border-gray-200 border-gray-300'
                                }`}
                            >
                                <span className="font-normal text-[13px] text-gray-400">
                                    Guests
                                </span>
                                <span className="font-medium md:text-[23px] text-[18px] text-gray-600">
                                    {theSelectedGuestsText(currentSelectedGuest,1)}
                                </span>
                                <span className="font-normal md:text-[13px] text-[12px] text-gray-500">
                                    {theSelectedGuestsText(currentSelectedGuest,2)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="md:hidden block w-full h-[6] bg-gray-100"></div>
        </>
    );
}