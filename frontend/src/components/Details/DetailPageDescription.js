'use client';
import { useEffect, useRef, useState } from "react";
import { useIsMobile } from "@/helpers/checkMobileOrNot";

export default function DetailPageDescription({ detailPageData }) {
    ////Check is mobile
    const isMobile = useIsMobile();
    let numberOfWordsToShow = isMobile ? 200 : 600;
    ////
    const descriptionTitleRef = useRef(null);
    const [theDetailPageDescription, setTheDetailPageDescription] = useState("No Description");
    const [showFullDescription, setShowFullDescription] = useState(false);
    ////
    const toggleDescription = () => {
        setShowFullDescription(prev => {
            const newValue = !prev;

            // Scroll after state updates
            setTimeout(() => {
                descriptionTitleRef.current?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                });
            }, 50);

            return newValue;
        });
    };
    ////
    const getDisplayText = () => {
        if (showFullDescription || theDetailPageDescription.length <= numberOfWordsToShow) {
            return theDetailPageDescription;
        } else {
            let cleanedText = theDetailPageDescription.replace(/\.{2,}/g, '.'); // replace multiple dots with one
            let trimmedText = cleanedText.slice(0, numberOfWordsToShow);
            return trimmedText + '...';
        }
    };
    ////
    useEffect(() => {
        ////
        const description = detailPageData?.ad_details_hold_main_data?.ad_details_page_ad_ad_description;
        if (description && description.length > 0) {
            setTheDetailPageDescription(description);
        }
        ////
    }, [detailPageData]);
    ////
    return (
        <div className='flex flex-col md:mt-[50px] mt-[40px]'>
            <span 
                ref={descriptionTitleRef}
                className='font-medium md:text-lg text-md text-black'
            >
                Description
            </span>
            <div className='mt-[15px] md:pr-[20px] text-justify'>
                <span
                    className={`description-detail font-normal md:text-[16px] text-[15px] text-gray-600  ${
                        showFullDescription ? 'whitespace-pre-wrap' : ''
                    }`}
                    style={{ WebkitFontSmoothing: 'antialiased', lineHeight: '1.6',letterSpacing: '0px',wordSpacing: '0px' }}
                >
                    {getDisplayText()}
                </span>
                {theDetailPageDescription.length > numberOfWordsToShow && (
                    <div className='mt-[8px] cursor-pointer' onClick={toggleDescription}>
                        <span className='font-normal text-sm text-black underline'>
                            {showFullDescription ? 'Show less' : 'Show more'}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}