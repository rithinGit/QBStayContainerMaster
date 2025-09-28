'use client';
import { useEffect, useRef } from "react";
import { ArrowLongLeftIcon} from "@heroicons/react/24/outline";

export default function DetailPageImageGallery({theAdCompleteImages,globalSiteUrl,imageGalleryEngaged}) {
    ////
    const imageGalleryRef = useRef(null);
    ////
    const returnTheImageCompleteUrlHere = (imageLink) => {
        ////
        return globalSiteUrl + '/' + imageLink;
        ////
    }
    ////
    useEffect(() => {
        ////
        const handleClickOutside = (e) => {
            ////
            const clickedOutsideTrigger = imageGalleryRef.current && !imageGalleryRef.current.contains(e.target);
            ////
            if (clickedOutsideTrigger) {
                imageGalleryEngaged(false);
            }
            ////
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
        ////
    }, []);
    ////
    useEffect(() => {
        // Disable scroll on mount
        document.body.style.overflow = 'hidden';
        // Re-enable scroll on unmount
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);
    ////
    return (
        <>
            <div className="fixed top-0 left-0 w-full h-full z-[100]">
                <div className="absolute top-0 left-0 w-full h-full bg-black opacity-70 pointer-events-none"></div>
                <div className="relative flex items-center justify-center w-full h-full">
                    <div 
                        ref={imageGalleryRef}
                        className="bg-white w-full md:w-[800px] h-full flex flex-col"
                    >
                        <div className="w-full h-[85] flex flex-row md:px-[60] px-[10]">
                            <div className="w-[50] h-[50] mt-[30]">
                                <div 
                                    onClick={() => imageGalleryEngaged(false)}
                                    className="flex flex-row items-center justify-center rounded-full md:bg-gray-50 bg-gray-100 border md:border-gray-200 border-gray-300 w-full h-full
                                    hover:bg-[#e62252] hover:border-[#e62252] group transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer"
                                >
                                    <ArrowLongLeftIcon className="w-[25px] h-[25px] text-black group-hover:text-white" />
                                </div>
                            </div>
                            <div className="flex-1 flex items-center justify-center h-[50]">
                                <span className="font-medium text-xl text-black mt-[58]">
                                    Image Gallery
                                </span>
                            </div>
                            <div className="w-[50] h-[50] mt-[30]"></div>
                        </div>
                        <div className="flex-1 w-full overflow-y-auto pb-[50]">
                            {Array.isArray(theAdCompleteImages) && theAdCompleteImages.length > 0 && (
                                <>
                                    {theAdCompleteImages.reduce((acc, curr, index, arr) => {
                                        if (index % 3 === 0) {
                                            // Full-width image
                                            acc.push(
                                                <div key={`full-${index}`} className="w-full h-[300px] md:px-[60px] px-[10px] md:mt-[20px] mt-[10px]">
                                                    <div className="w-full h-full bg-gray-50 border border-gray-200 rounded-xl overflow-hidden">
                                                        <img
                                                            src={returnTheImageCompleteUrlHere(curr?.image_full_location)}
                                                            alt={`Image ${index + 1}`}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                </div>
                                            );
                                        } else if (index % 3 === 1) {
                                            // Start 2-column block
                                            const second = arr[index + 1];
                                            acc.push(
                                                <div key={`pair-${index}`} className="w-full h-[300px] md:px-[60px] px-[10px] md:mt-[20px] mt-[10px]">
                                                    <div className="flex flex-row w-full h-full md:gap-x-[20px] gap-x-[10px]">
                                                        <div className="w-[50%] h-full">
                                                            <div className="w-full h-full bg-gray-50 border border-gray-200 rounded-xl overflow-hidden">
                                                                <img
                                                                    src={returnTheImageCompleteUrlHere(curr?.image_full_location)}
                                                                    alt={`Image ${index + 1}`}
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="w-[50%] h-full">
                                                            {second && (
                                                                <div className="w-full h-full bg-gray-50 border border-gray-200 rounded-xl overflow-hidden">
                                                                    <img
                                                                        src={returnTheImageCompleteUrlHere(second?.image_full_location)}
                                                                        alt={`Image ${index + 2}`}
                                                                        className="w-full h-full object-cover"
                                                                    />
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        }
                                        return acc;
                                    }, [])}
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}