'use client';
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ListingPageAdItemsListerCard from "@/components/Listing/ListingPageAdItemsListerCard";
import { useIsMobile } from "@/helpers/checkMobileOrNot";

export default function HomeAdListingIntration({ adListingData, globalSiteUrl, type, viewType, noSsrMode }) {
    ////Check is mobile
    const isMobile = useIsMobile();
    ////States and constants
    const [thsViewIsActive, setThsViewIsActive] = useState(noSsrMode);
    const [direction, setDirection] = useState(0);
    const [startIndex, setStartIndex] = useState(0);
    let maxVisible = type === 2 ? 4 : isMobile ? adListingData?.length : 3;
    ////
    if(viewType && viewType == 2){
        maxVisible = 3
    }
    ////Remove SSR image
    useEffect(() => {
        const ssrImage = document.getElementById('adListingSSR');
        if (ssrImage && ssrImage.parentNode) {
            ssrImage.remove();
            setThsViewIsActive(true);
        }
    }, []);
    ////Move
    const handlePrev = () => {
        if (startIndex > 0) {
            setDirection(-1); // moving backward
            setStartIndex(Math.max(0, startIndex - maxVisible));
        }
    };
    ////
    const handleNext = () => {
        if (startIndex + maxVisible < adListingData.length) {
            setDirection(1); // moving forward
            setStartIndex(startIndex + maxVisible);
        }
    };
    ////
    const visibleAdListing = adListingData.slice(startIndex, startIndex + maxVisible);
    ////
    return (
        <>
            {thsViewIsActive && (
                <div className="relative md:overflow-hidden overflow-x-auto scrollbar-hide md:mr-[0] mr-[8]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={startIndex}
                            className={`flex flex-row px-[10px] md:px-[20px] ${type === 2 ? 'gap-x-[12]' : 'gap-x-[10px] md:gap-x-[15px]'}`}
                            {...(!isMobile && {
                                initial: { x: 100, opacity: 0 },
                                animate: { x: 0, opacity: 1 },
                                exit: { x: -100, opacity: 0 },
                                transition: { duration: 0.4 },
                                drag: "x",
                                dragConstraints: { left: 0, right: 0 },
                                dragElastic: 0.1,
                                onDragEnd: (event, info) => {
                                    if (info.offset.x < -100) {
                                    handleNext();
                                    } else if (info.offset.x > 100) {
                                    handlePrev();
                                    }
                                }
                            })}
                        >
                            {visibleAdListing.map((adItem, index) => (
                                <ListingPageAdItemsListerCard
                                    key={index}
                                    theAdMasterItem={adItem}
                                    globalSiteUrl={globalSiteUrl}
                                    fromWhere={1}
                                    numberOfAds={visibleAdListing.length}
                                    viewType={viewType}
                                />
                            ))}
                        </motion.div>
                    </AnimatePresence>
                    {/* Left Arrow */}
                    {startIndex > 0 && (
                        <div className="hidden sm:block absolute left-[0] top-[35%] translate-y-[-50%] z-10">
                            <div
                                className="w-[40] h-[40] cursor-pointer"
                                onClick={handlePrev}
                            >
                                <div className="bg-white rounded-full border border-gray-700 flex justify-center items-center w-full h-full">
                                    <img
                                        className="w-[25] h-[25] rotate-180"
                                        src="/images/arrow_right.png"
                                        alt="Left arrow"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                    {/* Right Arrow */}
                    {startIndex + maxVisible < adListingData.length && (
                        <div className="hidden sm:block absolute right-[0] top-[35%] translate-y-[-50%] z-10">
                            <div
                                className="w-[40] h-[40] cursor-pointer"
                                onClick={handleNext}
                            >
                                <div className="bg-white rounded-full border border-gray-700 flex justify-center items-center w-full h-full">
                                    <img
                                        className="w-[25] h-[25]"
                                        src="/images/arrow_right.png"
                                        alt="Right arrow"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </>
    );
}
