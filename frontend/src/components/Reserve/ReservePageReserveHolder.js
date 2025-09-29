'use client';
import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation';
import ReservePageSelectionInfo from "./ReservePageSelectionInfo";
import ReservePageYourTripInfo from "./ReservePageYourTripInfo";
import ReservePageUserInfo from "./ReservePageUserInfo";
import ReservePagePaymentInfo from "./ReservePagePaymentInfo";
import ReservePageOrderPricing from "./ReservePageOrderPricing";
import TheConfirmReservePopUp from "../ModelAndPopUps/TheConfirmReservePopUp";
import { theReserveSelectionData } from "@/helpers/theReserveSelectionData";
import { completeUserBookingWithData, thePriceInfoForBookingData } from "@/api/apiServices";
import CommonToastManageInfo from "../InfoAndError/CommonToastManageInfo";
import { theRequestArrangeReservePost } from "@/helpers/theRequestArrangeReservePost";


export default function ReservePageReserveHolder({detailPageDataApi,globalSiteUrl}) {
    ////
    const router = useRouter();
    ////
    const [detailPageData, setDetailPageData] = useState(detailPageDataApi);
    const [theProceedWithIt, setTheProceedWithIt] = useState(0);
    ////
    const [theValidDatesData, setTheValidDatesData] = useState(null);
    const [theValidGuestsData, setTheValidGuestsData] = useState(null);
    const [validUserInfoData, setValidUserInfoData] = useState(null);
    const [validPaymentInfoData, setValidPaymentInfoData] = useState(null);
    ////
    const [theConfirmBookingProgress, setTheConfirmBookingProgress] = useState(0);
    const [theBookingCompletedData, setTheBookingCompletedData] = useState(null);
    ////
    const [theUpdatingPriceProgress, setTheUpdatingPriceProgress] = useState(0);
    ////
    const [theErrorToastMessage, setTheErrorMessage] = useState("");
    ////
    const confirmBookingEngaged = () => {
        ////
        setTheProceedWithIt(prev => prev + 1);
        ////
    };
    ////
    const scrollToParticularMentionedId = (id) => {
        ////
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        ////
    }
    ////
    const whenUserUpdateAnySelectionHere = () => {
        ////
        //console.log(theValidDatesData,theValidGuestsData,validUserInfoData,validPaymentInfoData);
        // 1. Dates & guests
        if (!(theValidDatesData && theValidGuestsData)) {
            scrollToParticularMentionedId('YourTripHold');
            return;
        }
        // 2. User info
        if (!validUserInfoData) {
            scrollToParticularMentionedId('UserInfoHold');
            return;
        }
        // 3. Payment info
        if (!validPaymentInfoData) {
            scrollToParticularMentionedId('PaymentInfoHold');
            return;
        }
        ////Everything is valid go for it
        if(
            theValidDatesData && 
            theValidGuestsData && 
            validUserInfoData && 
            validPaymentInfoData
        ){
            ////
            const thePostDataSet = theRequestArrangeReservePost(
                detailPageData,
                theValidDatesData,
                theValidGuestsData,
                validUserInfoData,
                validPaymentInfoData
            );
            if (
                thePostDataSet &&
                typeof thePostDataSet === 'object' &&
                thePostDataSet?.theAdId
            ) {
                // valid data - proceed here
                createBookingWithUserDataApi(thePostDataSet);
                ////
            } else {
                showInformationToastHere("Something went wrong.");
            }
            ////
        }
        ////  
    };
    ////
    const setCurrentRouteToUpdatedRoute = (thSearchDataUrl) => {
        ////
        router.push(thSearchDataUrl);
        ////
    };
    ////
    const showInformationToastHere = (messageComes) => {
        ////Show info toast
        setTheErrorMessage(messageComes);
        // Hide it after 4 seconds
        setTimeout(() => {
            setTheErrorMessage("");
        }, 4000);
        ////
    };
    ////
    const getThePriceInfoUpdatedFromApi = async (thePostData,thSearchDataUrl) => {
        ////
        try {
            ////
            setTheUpdatingPriceProgress(1);
            ////
            const thePriceInfo = await thePriceInfoForBookingData(thePostData);
            if(
                thePriceInfo && thePriceInfo?.data && thePriceInfo?.data?.success && 
                thePriceInfo?.data?.data && thePriceInfo?.data?.data?.totalPriceAfterTax && 
                thePriceInfo?.data?.data?.totalPriceAfterTax > 0
            ){
                ////
                setDetailPageData({
                    ...detailPageData,
                    ad_details_reserve_data: thePriceInfo?.data?.data,
                });
                ////
                setCurrentRouteToUpdatedRoute(thSearchDataUrl);
                setTheUpdatingPriceProgress(0);
                ////
            }else{
                ////Error
                showInformationToastHere("Something went wrong.");
                ////
                setTheUpdatingPriceProgress(0);
                ////
            }
            ////
        } catch (error) {
            ////Error
            showInformationToastHere("Something went wrong.");
            setTheUpdatingPriceProgress(0);
            ////
        }   
        ////
    };
    ////
    const createBookingWithUserDataApi = async (thePostData) => {
        ////
        try {
            ////
            setTheConfirmBookingProgress(1);
            ////
            const theBookingData = await completeUserBookingWithData(thePostData);
            if(
                theBookingData && theBookingData?.data && theBookingData?.data?.success && 
                theBookingData?.data?.data && theBookingData?.data?.data?.bookingIdUnique
            ){
                ////
                setTheBookingCompletedData(theBookingData?.data?.data);
                ////
                setTheConfirmBookingProgress(0);
                ////
            }else{
                ////Error
                showInformationToastHere("Something went wrong.");
                ////
                setTheConfirmBookingProgress(0);
                ////
            }
            ////
        } catch (error) {
            ////Error
            showInformationToastHere("Something went wrong.");
            setTheConfirmBookingProgress(0);
            ////
        }
        ////
    }
    ////
    const whenUserUpdatedValidTripInfo = (userSelection,thSearchDataUrl) => {
        ////
        if (
            userSelection &&
            typeof userSelection === 'object' &&
            !Array.isArray(userSelection) &&
            Object.keys(userSelection).length > 0
        ){
            ////
            const theValidData = theReserveSelectionData(userSelection);
            if(
                theValidData && 
                detailPageData
            ){
                ////Get from or update from api
                const thePostData = { 
                    adUniqueId: detailPageData?.ad_details_hold_main_data?.ad_details_page_ad_id,
                    ...theValidData
                };
                ////
                getThePriceInfoUpdatedFromApi(thePostData,thSearchDataUrl);
                ////
            }else{
                ////Error
                showInformationToastHere("Something went wrong.");
                ////
            }
            ////
        }else{
            ////Error
            showInformationToastHere("Something went wrong.");
            ////
        }
        ////
    };
    ////
    useEffect(() => {
        ////When button actualy clicked
        if(theProceedWithIt > 0){
            whenUserUpdateAnySelectionHere();
        }
        ////
    },[theProceedWithIt]);
    ////
    return (
        <>
            <div className="mt-[31] md:w-[700] w-full">
                <ReservePageSelectionInfo
                    detailPageData={detailPageData}
                    globalSiteUrl={globalSiteUrl}
                />
                <div className="w-full md:w-[640] mt-[2]">
                    <div className="w-full border-t border-gray-100"></div>
                    <ReservePageYourTripInfo 
                        theProceedWithIt={theProceedWithIt}
                        setTheValidDatesData={setTheValidDatesData}
                        setTheValidGuestsData={setTheValidGuestsData}
                        changeCurrentPricing={whenUserUpdatedValidTripInfo}
                    />
                    {/* <div className="w-full border-t border-gray-100 mt-[25]"></div> */}
                    <ReservePageUserInfo 
                        proceedWithIt={theProceedWithIt}
                        setValidUserInfoData={setValidUserInfoData}
                    />
                    <ReservePagePaymentInfo 
                        proceedWithIt={theProceedWithIt}
                        setValidPaymentInfoData={setValidPaymentInfoData}
                    />
                </div>            
            </div>
            <div className="mt-[31] w-[500] sticky top-[31px] self-start overflow-y-auto box-shadow-pricing-window">
                <ReservePageOrderPricing 
                    detailPageData={detailPageData}
                    confirmBookingEngaged={confirmBookingEngaged}
                    theConfirmBookingProgress={theConfirmBookingProgress}
                    theUpdatingPriceProgress={theUpdatingPriceProgress}
                />
            </div>
            {theBookingCompletedData &&
                <TheConfirmReservePopUp 
                    theBookingCompletedData={theBookingCompletedData}
                    globalSiteUrl={globalSiteUrl}
                />
            }
            {theErrorToastMessage &&
                <CommonToastManageInfo message={theErrorToastMessage} />
            }
        </>
    )
}