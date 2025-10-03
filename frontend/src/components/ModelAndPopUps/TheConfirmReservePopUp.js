'use client'
import { ChevronRightIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation';
import '@/styles/CustomAnimations.css';
import { useAtom } from "jotai";
import { userSessionData } from "@/dataSets/userSessionDataAtom";


export default function TheConfirmReservePopUp({theBookingCompletedData,globalSiteUrl}) {
    ////
    const router = useRouter();
    ////
    const [userSessionDataSet, setUserSessionDataSet] = useAtom(userSessionData);
    ////
    const [theSuccessAnimaitonActive,setTheSuccessAnimaitonActive] = useState(true);
    ////
    const returnTheImageCompleteUrlHere = (position) => {
        ////
        if (
            Array.isArray(theBookingCompletedData?.hotelImages) &&
            theBookingCompletedData?.hotelImages[position] &&
            theBookingCompletedData?.hotelImages[position]
        ) {
            return globalSiteUrl + '/' + theBookingCompletedData?.hotelImages[position];
        }
        return ''; // or a default image URL
        ////
    }
    ////
    const userClickedBackToBooking = () => {
        ////
        if(userSessionDataSet?.theUserData){
            router.replace('/my-booking');
        }else{
            router.replace('/'); ///####
        }
        ////  
    };
    ////
    const userClickedContactUs = () => {
        ////
        router.replace('/contact-us');
        ////  
    };
    ////
    const userClickedChatWithUs = (bookingIdHere) => {
        ////
        window.open("https://wa.me/917306645115?text="+bookingIdHere, "_blank");
        ////
        userClickedBackToBooking();
        ////  
    };
    ////
    useEffect(() => {
        if (theSuccessAnimaitonActive) {
            const timer = setTimeout(() => {
                setTheSuccessAnimaitonActive(false);
            }, 4000); // 5000 ms = 5 seconds
            return () => clearTimeout(timer); // Cleanup if component unmounts or animation toggles early
        }
    }, [theSuccessAnimaitonActive]);
    ////
    return (
        <>
            <div className="fixed top-0 left-0 w-full h-full z-[100]">
                <div className="absolute top-0 left-0 w-full h-full bg-black opacity-90 pointer-events-none"></div>
                <div className="relative flex items-center justify-center w-full h-full relative md:px-[0] px-[10]">
                    <div className="md:w-[550] w-full bg-white md:rounded-4xl rounded-xl shadow-lg z-[101] relative">
                        <div className="w-full h-[230] md:rounded-t-4xl rounded-t-xl bg-gray-100 relative">
                            <img 
                                src={returnTheImageCompleteUrlHere(0)}
                                alt="Ad cover image"
                                className="w-full h-full object-cover md:rounded-t-4xl rounded-t-xl"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/30 to-transparent h-[230] rounded-l-xl" />
                            <div className="absolute w-full h-[80] mt-[-80]">
                                <div className="flex flex-col md:px-[30] px-[10]">
                                    <span className="font-semibold text-2xl text-white truncate overflow-hidden whitespace-nowrap">
                                        {theBookingCompletedData?.hotelTitle}
                                    </span>
                                    <span className="font-medium md:text-[16px] text-[14px] text-gray-200 mt-[5] truncate overflow-hidden whitespace-nowrap">
                                        {theBookingCompletedData?.hotelFullAddress}
                                    </span>
                                </div>
                            </div>
                            <div 
                                onClick={() => userClickedBackToBooking()}
                                className="absolute top-[20] md:right-[20] right-[10] w-[45] h-[45] rounded-full border border-gray-200 bg-gray-50 flex flex-row items-center 
                                justify-center cursor-pointer"
                            >
                                <XMarkIcon className="w-[25] h-[25] text-gray-600" />
                            </div>
                            <div className="absolute top-[30] md:left-[30] left-[10] bg-[#f23f6b] px-[12] py-[5] rounded-md">
                                <div className="flex flex-row items-center justify-center">
                                    <span className="font-semibold text-[12px] text-white">
                                        {theBookingCompletedData?.bookingCurrentInfoText}
                                    </span>
                                </div>
                            </div>   
                        </div>
                        {/* <div className="w-full px-[30] mt-[15] border-b-1 border-gray-50 pb-[15]">
                            <div className="flex flex-row">
                                <div className="w-[50%]">
                                    <div className="flex flex-col">
                                        <span className="font-normal text-[13px] text-gray-400">
                                            BOOKING NUMBER
                                        </span>
                                        <span className="font-medium text-[14px] text-gray-600 mt-[5]">
                                            {theBookingCompletedData?.bookingIdUnique}
                                        </span>
                                    </div>
                                </div>
                                <div className="w-[50%]">
                                    <div className="flex flex-row items-center justify-end">
                                        <span className="font-medium text-[18px] text-gray-400 mt-[10]">
                                            {theBookingCompletedData?.bookingCurrentInfoText}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div> */}
                        {/* <div className="w-full px-[30] mt-[15]  border-b-1 border-gray-50 pb-[15]">
                            <div className="flex flex-row">
                                <div className="flex-1">
                                    <div className="flex flex-col">
                                        <span className="font-normal text-[13px] text-gray-400">
                                            YOUR STAY
                                        </span>
                                        <span className="font-medium text-[14px] text-gray-600 mt-[5]">
                                            6 Nights, 1 Room 
                                        </span>
                                    </div>
                                </div>
                                <div className="w-[200] flex flex-row justify-center">
                                    <div className="flex flex-col">
                                        <span className="font-normal text-[13px] text-gray-400">
                                            GUEST
                                        </span>
                                        <span className="font-medium text-[14px] text-gray-600 mt-[5]">
                                            {theBookingCompletedData?.bookingNoOfAdults} Adults
                                        </span>
                                    </div>
                                </div>
                                <div className="flex-1 flex flex-row justify-end">
                                    <div className="flex flex-col">
                                        <span className="font-normal text-[13px] text-gray-400">
                                            PRICE
                                        </span>
                                        <span className="font-medium text-[14px] text-gray-600 mt-[5]">
                                            ₹{theBookingCompletedData?.bookingFullPrice}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div> */}
                        <div className="w-full md:px-[30] px-[10] mt-[22]">
                            <div className="flex flex-row">
                                <div className="flex-1">
                                    <div className="flex flex-col">
                                        <span className="font-normal text-[13px] text-gray-400">
                                            CHECK IN
                                        </span>
                                        <span className="font-medium md:text-[16px] text-[14px] text-gray-800 mt-[5]">
                                            {theBookingCompletedData?.bookingCheckIn}
                                        </span>
                                    </div>
                                </div>
                                <div className="md:w-[200] md:px-[0] px-[5]">
                                    <div className="flex flex-row items-center justify-center h-full gap-x-[5] pt-[8]">
                                        <div className="flex-1 h-[1px] bg-gray-200"></div>
                                        <span className="text-[13px] text-gray-800 px-[10]">
                                            {
                                                theBookingCompletedData?.bookingNoOfAdults > 1 ? 
                                                theBookingCompletedData?.bookingNoOfAdults + ' Guests' : '1 Guest'
                                            }
                                        </span>
                                        <div className="flex-1 h-[1px] bg-gray-200 pl-[8]"></div>
                                    </div>
                                </div>
                                <div className="flex-1 flex flex-row justify-end">
                                    <div className="flex flex-col">
                                        <span className="font-normal text-[13px] text-gray-400">
                                            CHECK OUT
                                        </span>
                                        <span className="font-medium md:text-[16px] text-[14px] text-gray-800 mt-[5]">
                                            {theBookingCompletedData?.bookingCheckOut}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full mt-[23] md:rounded-b-4xl rounded-b-xl">
                            <div className="flex flex-row justify-between">
                                <div className="flex-1">
                                    <div 
                                        onClick={() => userClickedContactUs()}
                                        className="flex flex-col md:px-[30] px-[10] mt-[6] cursor-pointer"
                                    >
                                        <span className="font-light text-[14px] text-gray-400">
                                            We will contact you shortly.
                                        </span>
                                        <div className="flex flex-row items-center mt-[3]">
                                            <span className="font-normal text-[13px] text-blue-500">
                                                Contact us
                                            </span>
                                            <ChevronRightIcon className="w-[16px] h-[16px] text-blue-300 mt-[1] ml-[3]" />
                                            <ChevronRightIcon className="w-[16px] h-[16px] text-blue-500 mt-[1] ml-[-5]" />
                                            <ChevronRightIcon className="w-[16px] h-[16px] text-blue-700 mt-[1] ml-[-5]" />
                                        </div>
                                    </div>
                                </div>
                                <div 
                                    onClick={() => userClickedChatWithUs(theBookingCompletedData?.bookingIdUnique)}
                                    className="md:h-[65] h-[60] bg-[#e62252] md:rounded-tl-4xl rounded-tl-xl md:rounded-br-4xl rounded-br-xl md:px-[30] px-[20] 
                                    transition-transform duration-300 ease-in-out hover:shadow-lg cursor-pointer"
                                >
                                    <div className="flex flex-col items-center justify-center h-full">
                                        <span 
                                            className="font-semibold text-[16px] text-white 
                                            transition-transform duration-300 ease-in-out hover:scale-105"
                                        >
                                            CHAT WITH US
                                        </span>
                                        {/* <span className="font-normal text-[13px] text-white mt-[1]">
                                            ID - {theBookingCompletedData?.bookingIdUnique}
                                        </span> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {theSuccessAnimaitonActive && (
                        <div className="absolute w-full h-full z-102">
                            <DotLottieReact
                                src="/animations/fireworks.lottie"
                                style={{ width: '100%', height: '100%' }}
                                loop
                                autoplay
                            />
                        </div>
                    )}
                </div>
            </div>
        </>
    );
  }
  