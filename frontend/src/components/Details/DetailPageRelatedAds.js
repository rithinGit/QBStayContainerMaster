'use client';
import { useEffect, useState } from "react";
import HomeAdListingIntration from "../Home/HomeIntractions/HomeAdListingIntration";
import { getListingPageAdsFilterActivated } from "@/api/apiServices";
import { useIsMobile } from "@/helpers/checkMobileOrNot";

export default function DetailPageRelatedAds({detailPageData,globalSiteUrl}) {
    ////Check is mobile
    const isMobile = useIsMobile();
    ////
    const numberOfDummyProgress = isMobile ? 1 : 3;
    const [isGettingDataProgress, setIsGettingDataProgress] = useState(false);
    const [theAdListArrayDataSet, setTheAdListArrayDataSet] = useState([]);
    const [dontShowThisSection, setDontShowThisSection] = useState(false);
    ////
    const fetchRelatedAdBasedThisAd = async (adUniqueId) => {
        ////
        setTheAdListArrayDataSet([]);
        setIsGettingDataProgress(true);
        ////
        try {
            ////Only ad unique id matter
            let thePostRequest = {
                current_page_loadings: 0,
                sortable_sort_by_data: 1,
                location_data_object: {
                    type_of_items_active: 3,
                    type_of_items_values: 0
                },
                enable_qb_stay_lisiting: 1,
                related_ad_unique_id: adUniqueId
            };
            ////
            const theRelatedAds = await getListingPageAdsFilterActivated(thePostRequest);
            ////
            if(theRelatedAds?.data?.success){
                ////
                if(
                    theRelatedAds?.data?.data && 
                    Array.isArray(theRelatedAds?.data?.data) && 
                    theRelatedAds?.data?.data?.length > 0
                ){
                    ////
                    setTheAdListArrayDataSet(theRelatedAds?.data?.data);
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
            fetchRelatedAdBasedThisAd(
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
                    <div className="w-full md:px-[20] px-[10] md:mt-[60] mt-[40]">
                        <div>
                            <span className="font-medium md:text-lg text-md text-black">
                                More Options
                            </span>
                        </div>
                    </div>
                    <div className="w-full mt-[20]">
                        <div className="flex flex-row md:gap-x-[20] gap-x-[10] md:px-[20] px-[10]">
                            {isGettingDataProgress && (
                                <>
                                    {Array.from({ length: numberOfDummyProgress }).map((_, index) => (
                                        <div
                                            key={index}
                                            className="flex-1 bg-gray-200 rounded-2xl relative max-w-full overflow-hidden h-[283] animate-pulse"
                                        />
                                    ))}
                                </>  
                            )}
                        </div>
                        {!isGettingDataProgress && theAdListArrayDataSet.length > 0 && (
                            <HomeAdListingIntration 
                                adListingData={theAdListArrayDataSet} 
                                globalSiteUrl={globalSiteUrl}
                                viewType={isMobile ? 1 : 2}
                                type={2}
                                noSsrMode={true}
                            />
                        )}
                    </div>
                </>
            )}
        </>
    )
}