'use client';
import { useEffect, useState } from "react";
import { getNearestIconicLocation } from "@/api/apiServices";
import HomeIconicIntraction from "../Home/HomeIntractions/HomeIconicIntraction";
import { useIsMobile } from "@/helpers/checkMobileOrNot";

export default function DetailPageNearestPlaces({detailPageData}) {
    ////Check is mobile
    const isMobile = useIsMobile();
    ////
    const numberOfDummyProgress = isMobile ? 2 : 4;
    const [theIconicLocationProgress, setIsGettingDataProgress] = useState(false);
    const [theIconicLocationDataSet, setTheIconicLocationDataSet] = useState([]);
    const [dontShowThisSection, setDontShowThisSection] = useState(false);
    ////
    const fetchNearestIconicLocationApi = async (adUniqueId) => {
        ////
        setTheIconicLocationDataSet([]);
        setIsGettingDataProgress(true);
        ////
        try {
            ////
            let thePostRequest = {};
            ////When aduniqueid
            thePostRequest = {
                adUniqueId: adUniqueId,
            };
            let iconicLocationData = await getNearestIconicLocation(thePostRequest);
            if(iconicLocationData?.data?.success){
                ////
                if(
                    iconicLocationData?.data?.data && 
                    Array.isArray(iconicLocationData?.data?.data) && 
                    iconicLocationData?.data?.data?.length > 0
                ){
                    ////
                    setTheIconicLocationDataSet(iconicLocationData?.data?.data);
                    ////
                }else{
                    setDontShowThisSection(true);
                }
                ////
            }
            ////
        } catch (error) {
            ////Not needed
            setDontShowThisSection(true);
            ////
        } finally {
            ////
            setIsGettingDataProgress(false);
            ////
        }
        ////
    };
    ////
    const whenTheAdDataIsUpdated = (detailPageData) => {
        ////
        if(
            detailPageData && 
            detailPageData?.ad_details_hold_main_data && 
            detailPageData?.ad_details_hold_main_data?.ad_details_page_ad_id && 
            detailPageData?.ad_details_hold_main_data?.ad_details_page_ad_id.length > 0
        ){
            ////Valid ad
            fetchNearestIconicLocationApi(
                detailPageData?.ad_details_hold_main_data?.ad_details_page_ad_id
            );
            ////
        }else{
            ////Invalid ad
            setDontShowThisSection(true);
            ////
        }
        ////
    };
    ////
    useEffect(() => {
        ////
        setIsGettingDataProgress(true);
        const timeout = setTimeout(() => {
            ////
            whenTheAdDataIsUpdated(detailPageData);
            ////
        }, 500); // 2000 ms = 2 seconds
        return () => clearTimeout(timeout); // Clean up on unmount or re-run
        ////
    }, []);
    ////
    return (
        <>
            {!dontShowThisSection && (
                <>
                    <div className="w-full md:px-[20] px-[10] md:mt-[40] mt-[25]">
                        <div>
                            <span className="font-medium md:text-lg text-md text-black">
                                Nearest Attractions
                            </span>
                        </div>
                    </div>
                    <div className="w-full mt-[20]">
                        <div className="flex flex-row md:gap-x-[20] gap-x-[10] md:px-[20] px-[10]">
                            {theIconicLocationProgress && (
                                <>
                                    {Array.from({ length: numberOfDummyProgress }).map((_, index) => (
                                        <div
                                            key={index}
                                            className="flex-1 bg-gray-200 rounded-2xl relative max-w-full overflow-hidden h-[180] animate-pulse"
                                        />
                                    ))}
                                </>  
                            )}
                        </div>
                        {!theIconicLocationProgress && theIconicLocationDataSet.length > 0 && (
                            <HomeIconicIntraction 
                                locationList={theIconicLocationDataSet} 
                                type={isMobile ? 1 : 2}
                                noSsrMode={true}
                            />
                        )}
                    </div>
                </>
            )}
        </>
    )
}