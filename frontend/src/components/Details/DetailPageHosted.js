'use client';
import { useEffect, useState } from "react";
import FacebookSvg from "@/svg/FacebookSvg";
import InstagramSvg from "@/svg/InstagramSvg";
import { StarIcon } from "@heroicons/react/24/solid";
import { PhoneArrowUpRightIcon, ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";
import CommonToastManageInfo from "../InfoAndError/CommonToastManageInfo";
import { useIsMobile } from "@/helpers/checkMobileOrNot";


export default function DetailPageHosted({detailPageData,globalSiteUrl}) {
    ////Check is mobile
    const isMobile = useIsMobile();
    ////
    const [theUserDataSetObject, setTheUserDataSetObject] = useState(null);
    const [showInfoToastState, setShowInfoToastState] = useState(false);
    const [theInformationDataSet, setTheInformationDataSet] = useState(null);
    ////
    const setTheDataSetForHostDetailsHere = (theDataSet) => {
        ////Check for satisfied condition
        if(
            theDataSet?.ad_details_hold_host_information && 
            theDataSet?.ad_details_hold_host_information?.ad_master_host_name && 
            theDataSet?.ad_details_hold_host_information?.ad_master_host_name.length > 0
        ){
            setTheUserDataSetObject(theDataSet?.ad_details_hold_host_information);
        }
        ////
    };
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
    const userClickedGoWithRedirectItems = (worker) => {
        ////
        let theHostPhoneNumber = theUserDataSetObject?.ad_master_host_phone;
        let theFaceBookIdHere  = theUserDataSetObject?.ad_master_host_facebook;
        let theInstagramIdHere = theUserDataSetObject?.ad_master_host_instagram;
        ////Chat with whats app
        if(worker == 1){
            ////
            if(theHostPhoneNumber && theHostPhoneNumber.length > 6){
                ////
                let fullPhoneNumber = theHostPhoneNumber?.startsWith('+91')
                ? theHostPhoneNumber
                : '+91' + theHostPhoneNumber;
                ////
                window.open("https://wa.me/" + fullPhoneNumber.replace(/\D/g, ''), "_blank");
                ////
            }else{
                ////
                showInformationToastHere("Ooooops","Whatsapp account not available.");
                ////
            }
            ////
        }
        ////Call to phone number
        if(worker == 2){
            ////
            if(theHostPhoneNumber && theHostPhoneNumber.length > 6){
                ////
                let fullPhoneNumber = theHostPhoneNumber?.startsWith('+91')
                ? theHostPhoneNumber
                : '+91' + theHostPhoneNumber;
                ////
                window.open("tel:" + fullPhoneNumber.replace(/\D/g, ''), "_blank");
                ////
            }else{
                ////
                showInformationToastHere("Ooooops","Phone number not available.");
                ////
            }
            ////
        }
        ////
        if(worker == 3){
            ////
            if(theInstagramIdHere && theInstagramIdHere.length > 0){
                ////
                window.open("https://www.instagram.com/" + theInstagramIdHere, "_blank");
                ////
            }else{
                ////
                showInformationToastHere("Ooooops","Instagram account not available.");
                ////
            }
            ////
        }
        ////
        if(worker == 4){
            ////
            if(theFaceBookIdHere && theFaceBookIdHere.length > 0){
                ////
                window.open("https://www.facebook.com/" + theFaceBookIdHere, "_blank");
                ////
            }else{
                ////
                showInformationToastHere("Ooooops","Facebook account not available.");
                ////
            }
            ////
        }
        ////
    }
    ////
    useEffect(() => {
        ////
        setTheDataSetForHostDetailsHere(detailPageData);
        ////
    }, [detailPageData]);
    ////
    return (
        <>
            {(theUserDataSetObject && !isMobile) &&
                <div className='w-full pt-[15] border border-[1px] border-gray-200 rounded-xl mt-[30]'>
                    <div className='flex flex-row px-[20]'>
                        <div className='w-[80] h-[80] items-center justify-center flex flex-row border border-gray-100 rounded-full'>
                            <img
                                className="w-full h-full rounded-full object-cover"
                                src={globalSiteUrl + '/' + theUserDataSetObject?.ad_master_host_avatar}
                                alt="User Avatar"
                            />
                        </div>
                        <div className='flex-1 ml-[12]'>
                            <div className='mt-[1] overflow-x-hidden'>
                                <span className='font-medium text-base text-black'>
                                    {theUserDataSetObject?.ad_master_host_name}
                                </span>
                            </div>
                            <div className='mt-[5] flex flex-row gap-x-[5px]'>
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <StarIcon
                                        key={index}
                                        className={`w-[20px] h-[20px] ml-[-2px] ${
                                            theUserDataSetObject?.ad_master_host_current_rating &&
                                            index < theUserDataSetObject?.ad_master_host_current_rating
                                            ? 'text-[#f93f6c]'
                                            : 'text-gray-200'
                                        }`}
                                    />
                                ))}
                                <span className='font-normal text-[14px] text-black pt-[2] ml-[3]'>
                                    {theUserDataSetObject?.ad_master_host_current_rating > 0
                                        ? parseFloat(theUserDataSetObject.ad_master_host_current_rating).toFixed(1)
                                        : 'No Rating'
                                    }
                                </span>
                                {theUserDataSetObject?.ad_master_host_total_vote && theUserDataSetObject?.ad_master_host_total_vote > 0 &&
                                    <span className='font-normal text-[12px] text-gray-400 pt-[3] '>
                                        ( {theUserDataSetObject?.ad_master_host_total_vote} reviews )
                                    </span>
                                }
                            </div>
                            <div className='mt-[5] flex flex-row gap-x-[5px]'>
                                <span className='font-normal text-[12px] text-gray-400 pt-[1]'>
                                    Superhost
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className='px-[20] py-[22]'>
                        <div className="flex flex-row items-center gap-x-[10]">
                            <div 
                                onClick={() => userClickedGoWithRedirectItems(1)}
                                className="w-[50%] h-[50px] bg-gray-100 border border-gray-200 flex flex-row items-center justify-center rounded-2xl gap-x-[5px] 
                                hover:bg-[#25D366] hover:border-[#25D366] group transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer"
                            >
                                <ChatBubbleLeftRightIcon className="w-[16px] h-[16px] text-gray-600 group-hover:text-white" />
                                <span className="font-medium text-sm text-gray-600 ml-[5px] group-hover:text-white">
                                    Whatsapp
                                </span>
                            </div>
                            <div 
                                onClick={() => userClickedGoWithRedirectItems(2)}
                                className="w-[50%] h-[50px] bg-gray-100 border border-gray-200 flex flex-row items-center justify-center rounded-2xl gap-x-[5px] 
                                hover:bg-[#e62252] hover:border-[#e62252] group transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer"
                            >
                                <PhoneArrowUpRightIcon className="w-[16px] h-[16px] text-gray-600 group-hover:text-white" />
                                <span className="font-medium text-sm text-gray-600 ml-[5px] group-hover:text-white">
                                   Make a call
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className='px-[20]'>
                        <div className="w-full border-t border-gray-100"></div>
                        <div className="flex flex-row items-center justify-between mt-[3]">
                            <div className="h-[45]">
                                <div className="flex flex-row items-center justify-between gap-x-[20] h-[45]">
                                    <div 
                                        onClick={() => userClickedGoWithRedirectItems(3)}
                                        className="cursor-pointer"
                                    >
                                        <InstagramSvg className="w-[28] h-[28] text-gray-800 hover:text-[#E4405F]" />
                                    </div>
                                    <div 
                                        onClick={() => userClickedGoWithRedirectItems(4)}
                                        className="cursor-pointer"
                                    >
                                        <FacebookSvg className="w-[28] h-[28] text-gray-800 hover:text-[#1877F2]" />
                                    </div>
                                </div>
                            </div>
                            {theUserDataSetObject?.ad_master_host_user_created &&
                                <span className="font-normal text-[13px] text-gray-500">
                                    Member since {theUserDataSetObject?.ad_master_host_user_created}
                                </span>
                            }
                        </div>
                    </div>
                </div>
            }
            {(theUserDataSetObject && isMobile) &&
                <>
                    <div className="mt-[40]">
                        {/* <span className='font-medium md:text-lg text-md text-black'>
                            Hosted By
                        </span> */}
                        <div className="flex flex-row items-center">
                            <div className='w-[75] h-[75] items-center justify-center flex flex-row border border-gray-100 rounded-full'>
                                <img
                                    className="w-full h-full rounded-full object-cover"
                                    src={globalSiteUrl + '/' + theUserDataSetObject?.ad_master_host_avatar}
                                    alt="User Avatar"
                                />
                            </div>
                            <div className="flex-1 min-w-0 pl-[10px]">
                                <div className='mt-[0] overflow-x-hidden pr-[10]'>
                                    <span className="font-medium text-base text-gray-700 w-full block truncate">
                                        {theUserDataSetObject?.ad_master_host_name}
                                    </span>
                                    <div className='mt-[5] flex flex-row gap-x-[5px]'>
                                        {Array.from({ length: 5 }).map((_, index) => (
                                            <StarIcon
                                                key={index}
                                                className={`w-[20px] h-[20px] ml-[-2px] ${
                                                    theUserDataSetObject?.ad_master_host_current_rating &&
                                                    index < theUserDataSetObject?.ad_master_host_current_rating
                                                    ? 'text-[#f93f6c]'
                                                    : 'text-gray-200'
                                                }`}
                                            />
                                        ))}
                                        {/* <span className='font-normal text-[14px] text-black pt-[2] ml-[3]'>
                                            {theUserDataSetObject?.ad_master_host_current_rating > 0
                                                ? parseFloat(theUserDataSetObject.ad_master_host_current_rating).toFixed(1)
                                                : 'No Rating'
                                            }
                                        </span>
                                        {theUserDataSetObject?.ad_master_host_total_vote && theUserDataSetObject?.ad_master_host_total_vote > 0 &&
                                            <span className='font-normal text-[12px] text-gray-400 pt-[3] '>
                                                ( {theUserDataSetObject?.ad_master_host_total_vote} reviews )
                                            </span>
                                        } */}
                                    </div>
                                    <div className='mt-[5] flex flex-row gap-x-[5px]'>
                                        <span className='font-normal text-[12px] text-gray-400 pt-[1]'>
                                            Superhost
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="h-[100]">
                                <div className="flex flex-row items-center justify-between gap-x-[15] h-[100]">
                                    <div 
                                        onClick={() => userClickedGoWithRedirectItems(1)}
                                        className='w-[50] h-[50] bg-gray-200 rounded-full flex flex-row items-center justify-center'
                                    >
                                        <ChatBubbleLeftRightIcon className="w-[25] h-[25] text-gray-800" />
                                    </div>
                                    <div 
                                        onClick={() => userClickedGoWithRedirectItems(2)}
                                        className='w-[50] h-[50] bg-[#f93f6c] rounded-full flex flex-row items-center justify-center'
                                    >
                                        <PhoneArrowUpRightIcon className="w-[25] h-[25] text-white" />
                                    </div>
                                </div>       
                            </div>
                        </div>
                    </div>
                </>
            }
            {showInfoToastState &&
                <CommonToastManageInfo info={theInformationDataSet.info} message={theInformationDataSet.message} />
            }
        </>
    );
}