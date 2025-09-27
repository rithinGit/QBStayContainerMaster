'use client';
import { useEffect, useState } from "react";

export default function DetailPageTitle({detailPageData}) {
    ////
    const [theDetailPageTitle, setTheDetailPageTitle] = useState("No Title");
    ////
    useEffect(() => {
        ////
        if(
            detailPageData?.ad_details_hold_main_data && 
            detailPageData?.ad_details_hold_main_data?.ad_details_page_ad_ad_title && 
            detailPageData?.ad_details_hold_main_data?.ad_details_page_ad_ad_title.length > 0
        ){
            setTheDetailPageTitle(detailPageData?.ad_details_hold_main_data?.ad_details_page_ad_ad_title);
        }
        ////
    }, [detailPageData]);
    ////
    return (
        <>
            <div className='flex flex-row'>
                <span className='font-semibold md:text-2xl text-[20px] text-black'>
                    {theDetailPageTitle}
                </span>
            </div>
        </>
    );
}