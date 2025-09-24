'use client';
import { useEffect, useRef, useState } from "react";
import { useIsMobile } from "@/helpers/checkMobileOrNot";

export default function DetailPageAmeneties({detailPageData,globalSiteUrl}) {
    ////Check is mobile
    const isMobile = useIsMobile();
    ////
    const amenityWrapperRef = useRef(null);
    ////
    const [theDetailPageAmeneties, setTheDetailPageAmeneties] = useState([]);
    const [showMoreVisible, setShowMoreVisible] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    ////
    useEffect(() => {
        // Wait for DOM to update
        const checkHeight = () => {
            if (amenityWrapperRef.current) {
                const height = amenityWrapperRef.current.scrollHeight;
                if (height > 200) {
                    setShowMoreVisible(true);
                }
            }
        };
        // Slight delay to ensure rendering completes
        setTimeout(checkHeight, 100);
    }, [theDetailPageAmeneties]);
    ////
    useEffect(() => {
        ////
        if(
            detailPageData?.ad_details_hold_form_buffer && 
            Array.isArray(detailPageData?.ad_details_hold_form_buffer) && 
            detailPageData?.ad_details_hold_form_buffer.length > 0
        ){
            ////
            const amenetiesList = [];
            ////
            detailPageData?.ad_details_hold_form_buffer.forEach(listRepeat => {
                ////
                if(
                    listRepeat?.the_attribute_value && 
                    (listRepeat?.the_attribute_value == 'Yes' || listRepeat?.the_attribute_value == 'No')
                ){
                    ////
                    let amenityImage = globalSiteUrl+'/images/attribute_images/'+listRepeat?.the_attribute_name.trim().toLowerCase().replace(/\s+/g, '_')+'.png';
                    ////
                     amenetiesList.push({
                        amenity_name: listRepeat.the_attribute_name,
                        amenity_value: listRepeat.the_attribute_value,
                        amenity_image: amenityImage
                    });
                    ////
                }
                ////
            });
            ////
            setTheDetailPageAmeneties(amenetiesList);
            ////
        }
        ////
    }, [detailPageData]);
    ////
    return (
        <>
            {theDetailPageAmeneties && theDetailPageAmeneties.length > 0 && (
                <div className='flex flex-col md:mt-[50] mt-[40]'>
                    <span className='font-medium md:text-lg text-md text-black'>
                        Hotel Features
                    </span>
                    <div className='mt-[15] pr-[10]'>
                        <div 
                            ref={amenityWrapperRef}
                            className={`flex flex-row flex-wrap gap-x-[12] gap-y-[12] overflow-hidden transition-all duration-300 
                                ${!isExpanded ? !isMobile ? 'max-h-[200px]' : 'max-h-[160px]' : ''}
                            `}
                        >
                            {theDetailPageAmeneties && theDetailPageAmeneties.length > 0 && theDetailPageAmeneties.map((amenity, index) => (
                                <div
                                    key={index}
                                    className="rounded-lg flex flex-col border md:border-[#eeeeee] border-gray-300 px-[12px] py-[6px] bg-[#fdfdfd]"
                                >
                                    <img
                                        className="md:w-[50px] md:h-[50px] h-[30px] w-[30px]"
                                        src={amenity.amenity_image} // fallback
                                        style={{
                                            // filter: 'brightness(0) saturate(100%)'
                                        }}
                                        alt={amenity.amenity_name}
                                    />
                                    <span className="pt-[4px] font-normal text-[14px] text-gray-800">
                                        {amenity.amenity_name}
                                    </span>
                                </div>
                            ))}
                        </div>
                        {showMoreVisible && (
                            <div 
                                className='mt-[11] cursor-pointer' 
                                onClick={() => setIsExpanded(prev => !prev)}
                            >
                                <span className='font-normal text-sm text-black underline'>
                                    {isExpanded ? 'Show less' : 'Show more'}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}