'use client';
import { LightBulbIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import CommonToastManageInfo from "../InfoAndError/CommonToastManageInfo";
import { formatPriceIndianStandard } from "@/helpers/priceFormatorCommon";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useIsMobile } from "@/helpers/checkMobileOrNot";

export default function ReservePageOrderPricing({detailPageData,confirmBookingEngaged,theConfirmBookingProgress,theUpdatingPriceProgress}) {
    ///Check is mobile
    const isMobile = useIsMobile();
    ////
    const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
    const [theToolTipShowText, setTheToolTipShowText] = useState("");
    ////
    const [showInfoToastState, setShowInfoToastState] = useState(false);
    const [theInformationDataSet, setTheInformationDataSet] = useState(null);
    ////
    const [theReservePriceDataSet, setTheReservePriceDataSet] = useState(null);
    ////
    const getTheReservingPriceDataSetData = (detailPageData) => {
        ////
        if(
            detailPageData?.ad_details_reserve_data && 
            Object.keys(detailPageData?.ad_details_reserve_data).length > 0 && 
            detailPageData?.ad_details_reserve_data?.singleDayPrice > 0
        ){
            setTheReservePriceDataSet(detailPageData?.ad_details_reserve_data);
        }
        ////
    };
    ////
    const setTheTextForTheTooltip = (theSelectedDiv) => {
        ////
        switch (theSelectedDiv) {
            case "gstTooltip":
                setTheToolTipShowText(`The GST (${theReservePriceDataSet?.theGstPercentage}%) will be added to the total amount.`);
                break;
            case "platFormFeeTooltip":
                setTheToolTipShowText("The platform fee will be added to the total amount.");
                break;
            case "totalDiscountTooltip":
                setTheToolTipShowText(
                    "All discount from QBstay and promocode will be subtracted from the total amount."
                );
                break;
            default:
                break;
        }
        ////
    };
    ////
    const toolTipEngagedFromTheUser = (theSelectedDiv) => {
        ////
        const selection = document.getElementById(theSelectedDiv);
        ////
        if (selection) {
            const rect = selection.getBoundingClientRect();
            const top = rect.top - 6; // vertically center
            const left = rect.right + 11; // 10px right of element
            setTooltipPosition({ top, left });
            ////Set the text for tooltip
            setTheTextForTheTooltip(theSelectedDiv);
            ////
        }
        ////
    }
    ////
    const showInformationToastHere = (info , message) => {
        ////
        setTheInformationDataSet({info , message});
        ////Show info toast
        setShowInfoToastState(true);
        // Hide it after 4 seconds
        setTimeout(() => {
            setShowInfoToastState(false);
        }, 4000);
        ////
    };
    ////
    const userCodeClickedPromocode = () => {
        ////
        showInformationToastHere("Ooooops","Feature not available yet.");
        ////
    }
    ////
    const userClickedConfirmReservation = () => {
        ////
        confirmBookingEngaged();
        ////
    }
    ////
    const getGrandTotalSummary = (theReservePriceDataSet) => {
        ////
        const nights = theReservePriceDataSet?.theNumberOfNights || 0;
        const rooms = theReservePriceDataSet?.noOfRoomsSelected || 0;
        const price = theReservePriceDataSet?.singleDayPrice || 0;
        ////
        const totalPrice = nights * rooms * price;
        ////
        const nightText = nights === 1 ? 'Night' : 'Nights';
        const roomText = rooms === 1 ? 'Room' : 'Rooms';
        ////
        return `Grand Total (  ${nights} ${nightText} x ${rooms} ${roomText} x ₹${formatPriceIndianStandard(price)}) :`;
        ////
    };
    ////
    useEffect(() => {
        ////
        getTheReservingPriceDataSetData(detailPageData);
        ////
    }, [detailPageData]);
    ////
    return (
        <div
            className={`md:px-[0px] px-[10px] mt-[31px] md:w-[500px] w-full top-[31px] overflow-y-auto 
                ${
                    !isMobile ? "box-shadow-pricing-window sticky self-start" : ""
                }`
            }
        >
            <div className="pr-[1]">
                <div className="w-full md:border border-gray-200 rounded-xl pb-[20] relative">
                    <div className="w-full mt-[16] md:px-[20]">
                        {isMobile && 
                            <span className='font-medium text-[20px] text-gray-700'>
                                Summary
                            </span>
                        }
                        {!isMobile && 
                            <span className='font-medium text-[20px] text-black'>
                                Order Summary
                            </span>
                        }
                    </div>
                    {theReservePriceDataSet && (
                        <>
                            <div className="w-full mt-[16] md:px-[20] flex flex-row">
                                <div className="flex-1 pt-[3]">
                                    <span className='font-normal text-[14px] text-gray-500'>
                                        {getGrandTotalSummary(theReservePriceDataSet)}
                                    </span>
                                </div>
                                <div className="justify-end">
                                    <span className='font-medium text-[18px] text-black'>
                                        ₹{formatPriceIndianStandard(theReservePriceDataSet?.theBookingPrice)}
                                    </span>
                                </div>
                            </div>
                            <div className="w-full mt-[16] md:px-[20] flex flex-row">
                                <div className="flex-1 pt-[3]">
                                    <div className="flex flex-row">
                                        <span className='font-normal text-[14px] text-gray-500 mt-[2]'>
                                            GST ( {theReservePriceDataSet?.theGstPercentage}% ) : 
                                        </span>
                                        <div 
                                            id="gstTooltip"
                                            onMouseEnter={() => toolTipEngagedFromTheUser("gstTooltip")}
                                            onMouseLeave={() => setTheToolTipShowText("")}
                                            className="w-[28] h-[28] rounded-full bg-gray-50 border border-gray-100 ml-[10] 
                                            mt-[-3] flex items-center justify-center cursor-pointer"
                                        >
                                            <span className="text-[14px] text-gray-700">
                                                ?
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="justify-end">
                                    <span className='font-medium text-[18px] text-black'>
                                        ₹{formatPriceIndianStandard(theReservePriceDataSet?.theGstPrice)}
                                    </span>
                                </div>
                            </div>
                            <div className="w-full mt-[16] md:px-[20] flex flex-row">
                                <div className="flex-1 pt-[3]">
                                    <div className="flex flex-row">
                                        <span className='font-normal text-[14px] text-gray-500 mt-[2]'>
                                            Platform fees : 
                                        </span>
                                        <div 
                                            id="platFormFeeTooltip"
                                            onMouseEnter={() => toolTipEngagedFromTheUser("platFormFeeTooltip")}
                                            onMouseLeave={() => setTheToolTipShowText("")}
                                            className="w-[28] h-[28] rounded-full bg-gray-50 border border-gray-100 ml-[10] 
                                            mt-[-3] flex items-center justify-center cursor-pointer"
                                        >
                                            <span className="text-[14px] text-gray-700">
                                                ?
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="justify-end">
                                    <span className='font-medium text-[18px] text-black'>
                                        ₹{formatPriceIndianStandard(theReservePriceDataSet?.thePlatformFee)}
                                    </span>
                                </div>
                            </div>
                            <div className="w-full md:mt-[20] mt-[25] md:px-[20]">
                                <div className="w-full border-t border-gray-100"></div>
                            </div>
                            <div className="w-full md:mt-[16] mt-[20] md:px-[20] flex flex-row">
                                <div className="flex-1 pt-[3]">
                                    <div className="flex flex-row">
                                        <span className='font-normal text-[14px] text-gray-500 mt-[2]'>
                                            Total Discounts : 
                                        </span>
                                        <div 
                                            id="totalDiscountTooltip"
                                            onMouseEnter={() => toolTipEngagedFromTheUser("totalDiscountTooltip")}
                                            onMouseLeave={() => setTheToolTipShowText("")}
                                            className="w-[28] h-[28] rounded-full bg-gray-50 border border-gray-100 ml-[10] 
                                            mt-[-3] flex items-center justify-center cursor-pointer"
                                        >
                                            <span className="text-[14px] text-gray-700">
                                                ?
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="justify-end">
                                    <span className='font-medium text-[18px] text-green-600'>
                                        -₹{formatPriceIndianStandard(theReservePriceDataSet?.theDiscountPrice)}
                                    </span>
                                </div>
                            </div>
                            <div className="w-full mt-[16] md:px-[20] flex flex-row">
                                <div 
                                    onClick={() => userCodeClickedPromocode()}
                                    className="flex flex-row cursor-pointer"
                                >
                                    <LightBulbIcon className="w-[23] h-[23] text-green-600 ml-[-3.5]"/>
                                    <span className='font-medium text-[15px] text-green-600 mt-[2] ml-[5] underline'>
                                        Have a promo code ?
                                    </span>
                                </div>
                            </div>
                            <div className="w-full md:mt-[20] mt-[25] md:px-[20]">
                                <div className="w-full border-t border-gray-100"></div>
                            </div>
                            <div className="w-full mt-[20] md:px-[20] flex flex-row">
                                <div className="flex-1">
                                    <div className="flex flex-col">
                                        <span className='font-medium text-[18px] text-gray-800 mt-[2]'>
                                            Total Payable : 
                                        </span>
                                        <span className='font-normal text-[13px] text-gray-400 mt-[2]'>
                                            Include GST and Fees
                                        </span>
                                    </div>
                                </div>
                                <div className="justify-end pt-[8]">
                                    <span className='font-medium text-[26px] text-black'>
                                        ₹ {formatPriceIndianStandard(theReservePriceDataSet?.totalPriceAfterTax)}
                                    </span>
                                </div>
                            </div>
                            <div className="w-full mt-[20] md:px-[20]">
                                <div className="w-full border-t border-gray-100"></div>
                            </div>
                        </>
                    )}
                    <div className="w-full md:mt-[25] mt-[40] md:px-[20] pb-[8]">
                        {theConfirmBookingProgress === 0 ? (
                            <div 
                                onClick={() => userClickedConfirmReservation()}
                                className='w-full h-[50] bg-[#e62252] rounded-2xl flex flex-row items-center justify-center
                                transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer
                                select-none'
                            >
                                <span className='font-medium text-[16px] text-white select-none'>
                                    Confirm your reservation
                                </span>
                            </div>
                        ) : (
                            <div 
                                className='w-full h-[50] bg-gray-100 rounded-2xl flex flex-row items-center justify-center'
                            >
                                <span className='font-medium text-[16px] text-black'>
                                    Please wait
                                </span>
                                <div className="ml-[-20] mt-[-1]">
                                    <DotLottieReact
                                        src="/animations/lottie_button_progress.lottie"
                                        style={{ width: '150px', height: '30px'}}
                                        loop
                                        autoplay
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                    <div className='px-[20] flex flex-row justify-center mt-[15]'>
                        <span className='font-normal text-[13px] text-gray-500 ml-[4] mt-[-2]'>
                            By clicking you agree to our <span className='underline text-[#e62252] pl-[3]'>Terms and Conditions</span>
                        </span>
                    </div>
                    {theToolTipShowText !== "" && (
                        <div
                            className="fixed z-10"
                            style={{
                                top: `${tooltipPosition.top}px`,
                                left: `${tooltipPosition.left}px`,
                            }}
                        >
                            <div className="relative bg-gray-800 rounded px-3 py-2 shadow-lg max-w-[250px]">
                                <span className="text-white text-sm">
                                    {theToolTipShowText}
                                </span>
                                <div className="absolute left-0 top-[20] -translate-y-1/2 -ml-2 w-0 h-0 border-t-8 border-b-8 border-r-8 border-t-transparent 
                                    border-b-transparent border-r-gray-800"
                                >
                                </div>
                            </div>
                        </div>
                    )}
                    {theUpdatingPriceProgress == 1 && (
                        <div className="absolute top-[0] left-[0] w-full z-[102] h-full rounded-xl cursor-not-allowed">
                            {/* <div className="absolute top-[0] left-[0] w-full h-full bg-black opacity-10 rounded-xl"></div> */}
                            <div className="flex flex-row items-center justify-center w-full h-full pb-[40]">
                                <DotLottieReact
                                    src="/animations/progress_reserve.lottie"
                                    style={{ width: '100%', height: '100%' }}
                                    loop
                                    autoplay
                                />
                            </div>
                        </div>
                    )}
                </div>
                {showInfoToastState && 
                    <CommonToastManageInfo info={theInformationDataSet.info} message={theInformationDataSet.message} />
                }
            </div>
        </div>
    );
    ////
}