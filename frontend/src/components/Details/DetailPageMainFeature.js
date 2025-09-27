'use client';
import { HomeModernIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { useIsMobile } from "@/helpers/checkMobileOrNot";

export default function DetailPageMainFeature({detailPageData}) {
    ///Check is mobile
    const isMobile = useIsMobile();
    ////
    const [starRatingForTheAd, setStarRatingForTheAd] = useState(0);
    const [subCategorySelected, setSubCategorySelected] = useState(null);
    const [roomTypeSelected, setRoomTypeSelected] = useState(null);
    const [breakFastAvailable, setBreakFastAvailable] = useState(true);
    ////
    const attachDataSetForThisDetailList = () => {
        ////
        if (
            Array.isArray(detailPageData?.ad_details_hold_form_buffer) && 
            detailPageData.ad_details_hold_form_buffer.length > 0
        ) {
            detailPageData.ad_details_hold_form_buffer.forEach(listRepeat => {
                if (listRepeat?.the_attribute_name === 'Star Rating') {
                    let starValue = 0;
                    switch (listRepeat?.the_attribute_value) {
                        case 'One Star':
                            starValue = 1;
                            break;
                        case 'Two Star':
                            starValue = 2;
                            break;
                        case 'Three Star':
                            starValue = 3;
                            break;
                        case 'Four Star':
                            starValue = 4;
                            break;
                        case 'Five Star':
                            starValue = 5;
                            break;
                        default:
                            starValue = 0;
                    }
                    setStarRatingForTheAd(starValue);
                }
                if(listRepeat?.the_attribute_name === 'Room Type'){
                    if(listRepeat?.the_attribute_value == 'Other'){
                        setRoomTypeSelected("Standard");
                    }else{
                        setRoomTypeSelected(listRepeat?.the_attribute_value);
                    }
                }
            });
        }
        ////
        if(
            detailPageData?.ad_details_hold_main_data && 
            detailPageData?.ad_details_hold_main_data?.ad_sub_category_name && 
            detailPageData?.ad_details_hold_main_data?.ad_sub_category_name.length > 0
        ){
            setSubCategorySelected(detailPageData?.ad_details_hold_main_data?.ad_sub_category_name);
        }
        ////
        if(
            detailPageData?.add_master_main_breakfast_na && 
            detailPageData?.add_master_main_breakfast_na == 1
        ){
            setBreakFastAvailable(false);
        }
        ////
    };
    ////
    useEffect(() => {
        ////
        attachDataSetForThisDetailList();
        ////
    }, [detailPageData]);
    ////
    return (
        <>
            {!isMobile && (
                <div className='flex flex-row mt-[10] items-center'>
                    <div className='h-[30]'>
                        <div className="h-[30] flex flex-row gap-x-[4] flex flex-row items-center justify-center">
                            {[...Array(starRatingForTheAd)].map((_, i) => (
                                <div key={`filled-${i}`} className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                            ))}
                            {[...Array(Math.max(5 - starRatingForTheAd, 0))].map((_, i) => (
                                <div key={`empty-${i}`} className="w-[10px] h-[10px] bg-gray-200 rounded-full"></div>
                            ))}
                        </div>
                    </div>
                    {breakFastAvailable && (
                        <>
                            <div className='h-[15] w-[1] bg-gray-200 mx-[15]'></div>
                            <div className='h-[30] rounded-md flex flex-row items-center justify-center'>
                                <img 
                                    className="w-[29px] h-[29px]"
                                    src="/images/breakfast_icon.png"
                                    alt="Breakfast icon"
                                />
                                <span className='pl-[8] font-normal text-sm text-gray-500 pt-[1]'>
                                    Breakfast
                                </span>
                            </div>
                        </>   
                    )}
                    {subCategorySelected && (
                        <>
                            <div className='h-[15] w-[1] bg-gray-200 mx-[15]'></div>
                            <div className='h-[30] rounded-md flex flex-row items-center justify-center'>
                                <HomeModernIcon className="w-[22] h-[22] text-gray-500" />
                                <span className='pl-[8] font-normal text-sm text-gray-500 pt-[1]'>
                                    {subCategorySelected}
                                </span>
                            </div>
                        </>
                    )}
                    {roomTypeSelected && (
                        <>
                            <div className='h-[15] w-[1] bg-gray-200 mx-[15]'></div>
                            <div className='h-[30] rounded-md flex flex-row items-center justify-center'>
                                <img 
                                    className="w-[22] h-[22]"
                                    src="/images/room_key.png"
                                    alt="Rooms Icon"
                                />
                                <span className='pl-[8] font-normal text-sm text-gray-500 pt-[1]'>
                                    {roomTypeSelected}
                                </span>
                            </div>
                        </>
                    )}
                    <div className='h-[15] w-[1] bg-gray-200 mx-[15]'></div>
                    <div className='h-[30] rounded-md flex flex-row items-center justify-center'>
                        <img 
                            className="w-[29] h-[29]"
                            src="/images/users.png"
                            alt="Guets Icon"
                        />
                        <span className='pl-[8] font-normal text-sm text-gray-500 pt-[1]'>
                            2 Guests
                        </span>
                    </div>
                    {/* <div className='h-[15] w-[1] bg-gray-200 mx-[15]'></div>
                    <div className='h-[30] rounded-md flex flex-row items-center justify-center'>
                        <img 
                            className="w-[22] h-[22]"
                            src="/images/bedroom.png"
                            alt="Bedroom Icon"
                        />
                        <span className='pl-[8] font-normal text-sm text-gray-500'>
                            1 Bedroom
                        </span>
                    </div>
                    <div className='h-[15] w-[1] bg-gray-200 mx-[15]'></div>
                    <div className='h-[30] rounded-md flex flex-row items-center justify-center'>
                        <img 
                            className="w-[22] h-[22]"
                            src="/images/bathtub.png"
                            alt="Bathroom Icon"
                        />
                        <span className='pl-[8] font-normal text-sm text-gray-500'>
                            1 Bathroom
                        </span>
                    </div> */}
                </div>
            )}
            {isMobile && (
                <div className="flex flex-row mt-[22]">
                    <div className="h-[18] flex flex-row gap-x-[4] flex flex-row items-center justify-center mt-[1]">
                        {[...Array(starRatingForTheAd)].map((_, i) => (
                            <div key={`filled-${i}`} className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                        ))}
                        {[...Array(Math.max(5 - starRatingForTheAd, 0))].map((_, i) => (
                            <div key={`empty-${i}`} className="w-[10px] h-[10px] bg-gray-200 rounded-full"></div>
                        ))}
                    </div>
                    <div className="border-r border-gray-300 mx-[20] h-[15] mt-[3]"></div>
                    <div className='h-[18] rounded-md flex flex-row items-center justify-center'>
                        <img 
                            className="w-[29px] h-[29px]"
                            src="/images/breakfast_icon.png"
                            alt="Breakfast icon"
                        />
                        <span className='pl-[8] font-medium text-sm text-gray-700 pt-[1]'>
                            {breakFastAvailable ? 'Breakfast' : 'No Breakfast'}
                        </span>
                    </div>
                    <div className="border-r border-gray-300 mx-[20] h-[15] mt-[3]"></div>
                    <div className='h-[18] rounded-md flex flex-row items-center justify-center'>
                        <img 
                            className="w-[29] h-[29]"
                            src="/images/users.png"
                            alt="Guets Icon"
                        />
                        <span className='pl-[8] font-medium text-sm text-gray-700 pt-[1]'>
                            2 Guests
                        </span>
                    </div>
                </div>
            )}
        </>
    );
}