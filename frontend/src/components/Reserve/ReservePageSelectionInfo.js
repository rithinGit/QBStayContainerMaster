'use client';
import { useEffect, useState } from "react";


export default function ReservePageSelectionInfo({detailPageData,globalSiteUrl}) {
    ////
    const [theImageShowingList , setTheImageShowingList] = useState([]);
    const [theLocationDataSet, setTheLocationDataSet] = useState(null);
    const [starRatingForTheAd, setStarRatingForTheAd] = useState(0);
    const [theTitleForThisAd, setTheTitleForThisAd] = useState('NA');
    ////
    const returnTheImageCompleteUrlHere = (position) => {
        ////
        if (
            Array.isArray(theImageShowingList) &&
            theImageShowingList[position] &&
            theImageShowingList[position].image_full_location
        ) {
            return globalSiteUrl + '/' + theImageShowingList[position].image_full_location;
        }
        return ''; // or a default image URL
        ////
    };
    ////
    const setTheDataForThisPageFromDetails = () => {
        ////
        if(
            detailPageData?.ad_details_hold_image_data && 
            Array.isArray(detailPageData?.ad_details_hold_image_data) && 
            detailPageData?.ad_details_hold_image_data.length > 0
        ){
            setTheImageShowingList(detailPageData?.ad_details_hold_image_data);
        }
        ////
        if(
            detailPageData?.ad_details_hold_main_data &&
            detailPageData.ad_details_hold_main_data.ad_details_page_ad_ad_title &&
            detailPageData.ad_details_hold_main_data.ad_details_page_ad_ad_title.length > 0
        ){
            setTheTitleForThisAd(detailPageData.ad_details_hold_main_data.ad_details_page_ad_ad_title);
        }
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
            });
        }
        ////
    }
    ////
    useEffect(() => {
        ////
        if(detailPageData){
            setTheDataForThisPageFromDetails();
        }
        ////
    }, [detailPageData]);
    ////
    return (
        <>
            <div className="w-full md:w-[640] md:pb-[15] pb-[20] md:px-[0] px-[10px]">
                <div className="flex flex-row">
                    {Array.isArray(theImageShowingList) && theImageShowingList.length > 1 && (
                        <>
                            <div className="w-[40%] md:w-[264] h-[140] bg-gray-100 rounded-l-xl relative">
                                <img
                                    className="w-full h-full rounded-l-xl object-cover"
                                    src={returnTheImageCompleteUrlHere(0)}
                                    alt="Add image"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-[140] rounded-l-xl" />
                            </div>
                            <div className="flex flex-col w-[38%] md:w-[160] h-[140] md:ml-[8] ml-[1%] pr-[1%] md:pr-[0]">
                                <div className="w-[100%] md:w-[160] h-[140] bg-gray-100 relative">
                                    <img
                                        className="w-full h-full object-cover"
                                        src={returnTheImageCompleteUrlHere(1)}
                                        alt="Add image"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-[140]" />
                                </div>
                            </div>
                        </>
                    )}
                    {Array.isArray(theImageShowingList) && theImageShowingList.length == 1 && (
                        <>
                            <div className="w-[70%] md:mr-[0] mr-[1%] md:w-[434] h-[140] bg-gray-100 rounded-l-xl relative">
                                <img
                                    className="w-full h-full rounded-l-xl object-cover"
                                    src={returnTheImageCompleteUrlHere(0)}
                                    alt="Add image"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-[140] rounded-l-xl" />
                            </div>
                        </>
                    )}
                    {theLocationDataSet && theLocationDataSet?.theMapImage && (
                        <div className="w-[30%] md:w-[198] h-[140] bg-gray-100 border border-gray-200 md:ml-[8] rounded-r-xl relative">
                            <img 
                                className="w-full h-full rounded-r-xl object-cover"
                                src={theLocationDataSet?.theMapImage}
                                alt="Map image"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-black/5 to-transparent h-[140] rounded-xl" />
                        </div>
                    )}
                </div>
                <div className="w-full mt-[12]">
                    <span className='font-semibold text-[20px] text-black'>
                        {theTitleForThisAd}
                    </span>
                </div>
                <div className="w-full mt-[2] flex flex-row">
                    <div className="h-[30] flex flex-row gap-x-[4] flex flex-row items-center justify-center">
                        {[...Array(starRatingForTheAd)].map((_, i) => (
                            <div key={`filled-${i}`} className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                        ))}
                        {[...Array(Math.max(5 - starRatingForTheAd, 0))].map((_, i) => (
                            <div key={`empty-${i}`} className="w-[10px] h-[10px] bg-gray-200 rounded-full"></div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="md:hidden block w-full h-[6] bg-gray-100"></div>
        </>
    );
}