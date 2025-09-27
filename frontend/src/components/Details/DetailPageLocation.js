'use client';
import OpenIconMap from "@/svg/OpenIconMap";
import { ArrowsPointingOutIcon, MapPinIcon, ShareIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import CommonToastManageInfo from "../InfoAndError/CommonToastManageInfo";

export default function DetailPageLocation({detailPageData,globalSiteUrl}) {
    ////
    const [showInfoToastState, setShowInfoToastState] = useState(false);
    const [theLocationDataSet, setTheLocationDataSet] = useState(null);
    ////
    const setTheDataSetForMapLocationHere = (detailPageData) => {
        ////
        if (
            detailPageData?.ad_details_hold_main_data &&
            detailPageData.ad_details_hold_main_data.ad_details_page_ad_product_address &&
            detailPageData.ad_details_hold_main_data.ad_details_page_ad_product_address.length > 0
        ) {
            const theDetailDataSet = detailPageData.ad_details_hold_main_data;

            setTheLocationDataSet({
                theMainPlace: theDetailDataSet.ad_details_page_ad_product_place || "NA",
                theMainAddress: theDetailDataSet.ad_details_page_ad_product_address || "NA",
                theMapImage: globalSiteUrl + '/' + (theDetailDataSet.static_api_map_url_value || ''),
                theMapLink: theDetailDataSet.static_api_map_url_hrefs || ''
            });
        }
        ////
    }
    ////
    const userClickecTheEnlargeMapHere = () => {
        ////
        if(
            theLocationDataSet?.theMapLink &&
            theLocationDataSet?.theMapLink.length > 0
        ){
            window.open(theLocationDataSet?.theMapLink,'_blank');
        }else{
            ////Show info toast
            setShowInfoToastState(true);
            // Hide it after 4 seconds
            setTimeout(() => {
                setShowInfoToastState(false);
            }, 4000);
            ////
        }
        ////
    }
    ////
    useEffect(() => {
        ////
        setTheDataSetForMapLocationHere(detailPageData);
        ////
    }, [detailPageData]);
    ////
    ////
    return (
        <>
            {theLocationDataSet &&
                <div className='w-full md:border md:border-[1px] border-gray-200 rounded-xl md:mt-[30] mt-[17] md:px-[20] px-[0]'>
                    <div className="md:hidden block">
                        <span className='font-medium md:text-lg text-md text-black'>
                            Property Place
                        </span>
                    </div>
                    <div className='md:mt-[20] mt-[15]'>
                        <div className="w-full md:h-[150] h-[180] bg-gray-50 rounded-xl relative">
                            <img
                                className="w-full h-full rounded-xl object-cover"
                                src={theLocationDataSet?.theMapImage}
                                alt="Property Location"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-black/5 to-transparent h-full rounded-xl" />
                            <div 
                                onClick={() => userClickecTheEnlargeMapHere()}
                                className="absolute top-[10] right-[10] w-[40] h-[40] bg-red-500 rounded-full flex flex-row items-center justify-center bg-white shadow-md cursor-pointer 
                                hover:bg-[#e62252] hover:border-[#e62252] group transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer"
                            >
                                <OpenIconMap className="w-[23px] h-[23px] text-gray-800 group-hover:text-white transition-colors duration-300" />
                            </div>
                        </div>
                    </div>
                    <div className='mt-[11] pb-[11]'>
                        <div className="flex flex-row">
                            <div className="flex-1">
                                <div className="flex flex-row pr-[10]">
                                    <MapPinIcon className="w-[25] h-[25] text-gray-400 mt-[4] ml-[-2]" />
                                    <div className="flex flex-col ml-[6]">
                                        <span className="font-normal text-[13px] text-gray-400">
                                            Address
                                        </span>
                                        <span className="font-medium text-[14px] text-gray-800">
                                            {theLocationDataSet?.theMainAddress}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-row items-center">
                                {/* <div 
                                    className="flex flex-row h-[40px] w-[40px] bg-gray-100 border border-gray-200 rounded-full items-center justify-center 
                                    hover:bg-[#e62252] hover:border-[#e62252] group transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer"
                                >
                                    <OpenIconMap className="w-[23px] h-[23px] text-gray-800 group-hover:text-white transition-colors duration-300" />
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            }
            {showInfoToastState &&
                <CommonToastManageInfo info="Oooops" message="Property map not available" />
            }
        </>
    );
}