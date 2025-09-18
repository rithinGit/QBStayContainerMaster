'use client';
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { useAtom } from "jotai";
import { useRouter } from 'next/navigation';
import { currentUserSelectionFilterAtom } from "@/dataSets/currentUserSelectionFilterAtom";
import { useIsMobile } from "@/helpers/checkMobileOrNot";

export default function HomeCategoryIntraction({ subCategoryList }) {
    ////Constants and states
    const router = useRouter();
    ////Check is mobile
    const isMobile = useIsMobile();
    ////
    const [currentUserSelectedFilter, setCurrentUserSelectedFilter] = useAtom(currentUserSelectionFilterAtom);
    const [thsViewIsActive, setThsViewIsActive] = useState(false);
    ////
    const [startIndex, setStartIndex] = useState(0);
    const visibleCount = isMobile ? subCategoryList?.length : 6;
    ////Remove SSR placeholder image
    useEffect(() => {
        const ssrImage = document.getElementById('categorySSR');
        if (ssrImage && ssrImage.parentNode) {
            ssrImage.remove();
            setThsViewIsActive(true);
        }
    }, []);
    ////Navigation
    const handleMove = (direction) => {
        setStartIndex((prev) => {
            const nextIndex = direction === 'next'
                ? Math.min(prev + visibleCount, subCategoryList.length - visibleCount)
                : Math.max(prev - visibleCount, 0);
            return nextIndex;
        });
    };
    ////Visible items
    const visibleCategories = subCategoryList.slice(
        startIndex,
        startIndex + visibleCount
    );
    ////
    const userClickedSubcategoryFromList = (subCategory) => {
        ////
        if(subCategory?.sub_category_id && subCategory?.sub_category_id > 0){
            ////
            setCurrentUserSelectedFilter(
                {
                    'sub_category': subCategory?.sub_category_id,
                    'sub_category_name': subCategory?.sub_category_name,
                    'selectedAttributes': []
                }
            );
            ////
            router.push('/listing');
            ////
        }
        ////
    }
    ////
    return (
        <>
            {thsViewIsActive && (
                <div className="flex flex-row mt-[40px] md:mt-[80px] items-center">
                    {/* Left Arrow */}
                    <div
                        className={`hidden md:flex w-[45px] h-[45px] rounded-full border border-gray-200 items-center justify-center cursor-pointer ${
                            startIndex === 0 ? 'pointer-events-none opacity-80' : ''
                        }`}
                        onClick={() => handleMove('prev')}
                    >
                        <ChevronLeftIcon className="w-[20px] h-[20px] text-gray-800" />
                    </div>
                    {/* Categories with drag + animation */}
                    <div className="flex-1 md:overflow-hidden overflow-x-auto scrollbar-hide md:mr-[0] mr-[8]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={startIndex}
                                className="flex md:justify-around md:px-[0px] px-[5] md:gap-x-[0px] gap-x-[30]"
                                {...(!isMobile && {
                                    initial: { x: 100, opacity: 0 },
                                    animate: { x: 0, opacity: 1 },
                                    exit: { x: -100, opacity: 0 },
                                    transition: { duration: 0.4 },
                                    drag: "x",
                                    dragConstraints: { left: 0, right: 0 },
                                    onDragEnd: (e, info) => {
                                        if (info.offset.x < -100) handleMove("next");
                                        else if (info.offset.x > 100) handleMove("prev");
                                    },
                                })}
                            >
                                {visibleCategories.map((subCategory, index) => (
                                    <div 
                                        onClick={() => userClickedSubcategoryFromList(subCategory)}
                                        key={index}
                                        className="flex-none md:flex items-center justify-center flex flex-col cursor-pointer group"
                                    >
                                        <div className="w-[60px] h-[60px] md:w-[80px] md:h-[80px] rounded-full border border-gray-300 md:border-gray-200 flex items-center justify-center">
                                            <img
                                                className="w-[25px] h-[25px] md:w-[35px] md:h-[35px]"
                                                src={subCategory?.sub_category_image || ""}
                                                alt={subCategory?.sub_category_name || "Category Icon"}
                                            />
                                        </div>
                                        <div className="mt-[10px] text-center">
                                            <span className="text-[13px] md:text-base text-gray-800 font-normal">
                                                {subCategory?.sub_category_name || "Category"}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    {/* Right Arrow */}
                    <div
                        className={`hidden md:flex w-[45px] h-[45px] rounded-full border border-gray-200 items-center justify-center cursor-pointer ${
                            startIndex + visibleCount >= subCategoryList.length
                                ? 'pointer-events-none opacity-80'
                                : ''
                        }`}
                        onClick={() => handleMove('next')}
                    >
                        <ChevronRightIcon className="w-[20px] h-[20px] text-gray-800" />
                    </div>
                </div>
            )}
        </>
    );
}
