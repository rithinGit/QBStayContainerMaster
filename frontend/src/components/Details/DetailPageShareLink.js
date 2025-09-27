'use client';
import { ShareIcon } from "@heroicons/react/24/outline";
import ShareAdLinkModel from "../ModelAndPopUps/ShareAdLinkModel";
import { useEffect, useState } from "react";
import CommonToastManagerSuccess from "../InfoAndError/CommonToastManagerSuccess";

export default function DetailPageShareLink({detailPageData,globalSiteUrl}) {
    ////
    const [theShareModelDataSet, setTheShareModelDataSet] = useState(null);
    const [engageShareModel, setEngageShareModel] = useState(false);
    const [showSuccessToastState, setShowSuccessToastState] = useState(false);
    ////
    const setTheDataForTheShareModel = () => {
        ////
        let theMainImage = "";
        let theShareLink = "";
        let theMainTItle = "NA";
        ////Check and assign the main image if available
        if (
            detailPageData?.ad_details_hold_image_data && 
            Array.isArray(detailPageData.ad_details_hold_image_data) && 
            detailPageData.ad_details_hold_image_data.length > 0 &&
            detailPageData.ad_details_hold_image_data[0]?.image_full_location
        ) {
            theMainImage = globalSiteUrl+"/"+detailPageData.ad_details_hold_image_data[0].image_full_location;
        }
        ////Main title
        if (
            detailPageData?.ad_details_hold_main_data &&
            detailPageData.ad_details_hold_main_data?.ad_details_page_ad_ad_title && 
            detailPageData.ad_details_hold_main_data?.ad_details_page_ad_ad_title.length > 0
        ) {
            theMainTItle = detailPageData.ad_details_hold_main_data?.ad_details_page_ad_ad_title;
        }
        // Check and assign the share link if both SEO URL and ad ID are available
        const seoUrl = detailPageData?.ad_details_hold_main_data?.seo_data_url;
        const adId = detailPageData?.ad_details_hold_main_data?.ad_details_page_ad_id;
        ////
        if (seoUrl && seoUrl.length > 0 && adId && adId.length > 0) {
            ////
            const theSiteUrl = "https://qbstay.com"
            theShareLink = theSiteUrl+"/details/"+seoUrl+"-qb-"+adId;
            ////
        }
        ////
        setTheShareModelDataSet({
            theMainImage: theMainImage,
            theShareLink: theShareLink,
            theMainTItle: theMainTItle
        });
        ////
    };
    ////
    const userClieckedShareThisAdHere = () => {
        ////
        setEngageShareModel(true);
        ////
    }
    ////
    const closeTheShareModel = (state) => {
        ////
        if(state == 1){
            ////Show success toast
            setShowSuccessToastState(true);
            // Hide it after 4 seconds
            setTimeout(() => {
                setShowSuccessToastState(false);
            }, 4000);
            ////
        }
        ////
        setEngageShareModel(false);
        ////
    };
    ////
    useEffect(() => {
        ////
        setTheDataForTheShareModel();
        ////
    }, [detailPageData]);
    ////
    return (
        <>
            <div 
                onClick={() => userClieckedShareThisAdHere()}
                className='w-[40] h-[40] md:bg-gray-100 bg-gray-200 rounded-full flex flex-row items-center justify-center 
                hover:bg-[#e62252] hover:border-[#e62252] group transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer'
            >
                <ShareIcon className="w-[20] h-[20] text-gray-800 group-hover:text-white" />
            </div>
            {engageShareModel &&
                <ShareAdLinkModel 
                    theShareModelDataSet={theShareModelDataSet}
                    closeTheShareModel={closeTheShareModel}
                />
            }
            {showSuccessToastState &&
                <CommonToastManagerSuccess success="Link Copied!" message="You can now share it with friends and family." />
            }
        </>
    );
}