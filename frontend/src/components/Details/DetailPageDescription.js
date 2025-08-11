'use client';
import { useEffect, useRef, useState } from "react";

export default function DetailPageDescription({ detailPageData }) {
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
        if (showFullDescription || theDetailPageDescription.length <= 600) {
            return theDetailPageDescription;
        } else {
            let cleanedText = theDetailPageDescription.replace(/\.{2,}/g, '.'); // replace multiple dots with one
            let trimmedText = cleanedText.slice(0, 600);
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
        <div className='flex flex-col mt-[50px]'>
            <span 
                ref={descriptionTitleRef}
                className='font-medium text-lg text-black'
            >
                Description
            </span>
            <div className='mt-[15px] pr-[20px] text-justify'>
                <span
                    className={`description-detail font-normal text-[16px] text-gray-600  ${
                        showFullDescription ? 'whitespace-pre-wrap' : ''
                    }`}
                    style={{ WebkitFontSmoothing: 'antialiased', lineHeight: '1.6',letterSpacing: '0px',wordSpacing: '0px' }}
                >
                    {getDisplayText()}
                </span>
                {theDetailPageDescription.length > 600 && (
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