'use client';
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation';
import { storePreviousPage } from "@/helpers/thePreviousPageManager";
import { createAndReturnAdUrlFromData } from "@/helpers/createAdUrlFromData";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { useIsMobile } from "@/helpers/checkMobileOrNot";
//import Image from "next/image";

export default function ListingPageAdItemsListerCard({index, theAdMasterItem, globalSiteUrl, fromWhere, numberOfAds, viewType}) {
    ////Check is mobile
    const isMobile = useIsMobile();
    ////
    const router = useRouter();
    ////
    const [startIndex, setStartIndex] = useState(0);
    const [currentImageOnViewIndex, setCurrentImageOnViewIndex] = useState(-1);
    const [currenImageOnViewUrl, setCurrentImageOnViewUrl] = useState("");
    const [numberOfImageForThisAd, setNumberOfImageForThisAd] = useState(0);
    ////
    const setCurrentImageAndIndexOnLoad = () => {
        ////
        if (theAdMasterItem?.ad_image_list_array && Array.isArray(theAdMasterItem?.ad_image_list_array)) {
            ////
            setNumberOfImageForThisAd(theAdMasterItem?.ad_image_list_array.length);
            // Find the index of the cover image in the array
            const coverImage = theAdMasterItem?.add_master_cover_image;
            const imageIndex = theAdMasterItem?.ad_image_list_array.findIndex(
                (img) => img === coverImage
            );
            // Set the current viewing image index if found
            if (imageIndex !== -1) {
                setCurrentImageOnViewIndex(imageIndex);
                setCurrentImageOnViewUrl(theAdMasterItem?.ad_image_list_array[imageIndex]);
            } else {
                setCurrentImageOnViewIndex(0);
                setCurrentImageOnViewUrl(coverImage);
            }
            ////
        }
        ////
    };
    ////
    const changeTheImageFromTheSelection = (direction) => {
        ////
        if(direction == 2){
            if(currentImageOnViewIndex < numberOfImageForThisAd - 1){
                setCurrentImageOnViewIndex(currentImageOnViewIndex + 1);
                setCurrentImageOnViewUrl(theAdMasterItem?.ad_image_list_array[currentImageOnViewIndex + 1]);
            }else{
                setCurrentImageOnViewIndex(0);
                setCurrentImageOnViewUrl(theAdMasterItem?.ad_image_list_array[0]);
            }
        }else{
            if(currentImageOnViewIndex > 0){
                setCurrentImageOnViewIndex(currentImageOnViewIndex - 1);
                setCurrentImageOnViewUrl(theAdMasterItem?.ad_image_list_array[currentImageOnViewIndex - 1]);
            }else{
                setCurrentImageOnViewIndex(numberOfImageForThisAd - 1);
                setCurrentImageOnViewUrl(theAdMasterItem?.ad_image_list_array[numberOfImageForThisAd - 1]);
            }
        }
        ////
    }
    ////
    const theUserSelectedAnAdFromTheListing = (theAdMasterItem) => {
        ////
        let adUrlData = createAndReturnAdUrlFromData(theAdMasterItem);
        if(adUrlData && adUrlData.length > 0){
            ////Previous page
            if(fromWhere == 1){
                storePreviousPage({
                    type : 1,
                    route: 'Home',
                    location: '/',
                });
            }else{
                storePreviousPage({
                    type : 2,
                    route: 'Listing',
                    location: '/listing',
                });
            }
            ////
            router.push('/details/'+adUrlData);
            ////
        }
        ////
    }
    ////
    useEffect(() => {
        ////
        setCurrentImageAndIndexOnLoad();
        ////
    }, [theAdMasterItem]);
    ////
    return (
        <>
            <div 
                onClick={() => theUserSelectedAnAdFromTheListing(theAdMasterItem)}
                className={`relative max-w-full overflow-hidden border border-gray-200 md:border-gray-200 cursor-pointer group 
                    ${
                        fromWhere === 1 
                            ? numberOfAds < 3
                            ? 'md:w-[384]' //flex-1
                            : 'flex-1' 
                            : 'flex-1'
                    }
                    ${
                        viewType == 2 ? 
                            'rounded-lg' : 
                            'rounded-lg md:rounded-2xl'
                    }
                    ${isMobile && fromWhere == 1 ? 'flex-none w-[98%]' : ''}`
                }
                key={index}
            >
                <AnimatePresence >
                    <motion.div
                        key={startIndex}
                        className={`relative 
                            ${viewType == 2 ? 'h-[170] rounded-lg' : 'h-[240] rounded-lg md:rounded-2xl'}`
                        }
                        //initial={{ x: 100, opacity: 0 }}
                        //animate={{ x: 0, opacity: 1 }}
                        //exit={{ x: -100, opacity: 0 }}
                        //transition={{ duration: 0.4 }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        onPointerDown={(e) => e.stopPropagation()}
                        onDragEnd={(e, info) => {
                            if (info.offset.x < -100) changeTheImageFromTheSelection(2);
                            else if (info.offset.x > 100) changeTheImageFromTheSelection(1);
                        }}
                    >
                        <img 
                            className={`w-full object-cover h-full
                                ${viewType == 2 ? 'rounded-t-lg' : 'rounded-t-lg md:rounded-t-2xl'}`
                            }
                            src={globalSiteUrl+"/"+currenImageOnViewUrl}
                            alt="Ad repeat image"
                        />
                        {/* <Image
                            fill
                            className={`w-full object-cover h-full
                                ${viewType == 2 ? 'rounded-t-lg' : 'rounded-t-lg md:rounded-t-2xl'}`
                            }
                            src={decodeURIComponent(globalSiteUrl+"/"+currenImageOnViewUrl)}
                            alt="Ad repeat image"
                        /> */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent rounded-t-lg md:rounded-t-2xl h-full" />
                        <div className="absolute inset-0 rounded-2xl flex flex-row items-end justify-start"></div> 
                        {theAdMasterItem?.breakfast_na == 0 && (
                            <div 
                                className={`group absolute left-[10px] h-[26px] px-[5px] rounded-md bg-white shadow-xl/20 flex flex-row items-center justify-center  
                                    ${viewType == 2 ? 'top-[115px]' : 'top-[195px]'}`
                                }
                            >
                                <img 
                                    className="w-[20px] h-[20px]"
                                    src="/images/breakfast_icon.png"
                                    alt="Breakfast icon"
                                />
                                <span className="pl-[5px] font-normal text-[12px] hidden group-hover:inline">
                                    Breakfast
                                </span>
                            </div>
                        )}
                        {
                            theAdMasterItem?.last_price_vl && theAdMasterItem?.last_price_vl > 0 && 
                            theAdMasterItem?.last_price_vl > theAdMasterItem?.add_master_main_price_vl ? (
                            <div className="absolute right-[0] top-[15] px-2 py-0.5 bg-[#672e88] rounded-l-md flex flex-row items-center justify-center">
                                <span className="text-white font-normal text-xs">
                                    SPECIAL OFFER
                                </span>
                            </div>
                        ) : null}
                        <div className="absolute right-[0] bottom-[0] w-full px-[40]">
                            <div className="w-full h-[20] mb-[5] flex flex-row gap-x-[4] items-center justify-center">
                                {Array.from({ length: numberOfImageForThisAd }).map((_, i) => (
                                    <div
                                        key={i}
                                        className={`w-[7px] h-[7px] rounded-full ${
                                            currentImageOnViewIndex === i ? 'bg-[#f93f6c]' : 'bg-white'
                                        }`}
                                    ></div>
                                ))}
                            </div>
                        </div>
                        {fromWhere !== 1 && (
                            <div 
                                className="
                                absolute right-[0] top-[105px] w-full px-[5px] h-[30px] flex flex-row items-center justify-between opacity-0 
                                group-hover:opacity-100 transition-opacity duration-300"
                            >
                                <div 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        changeTheImageFromTheSelection(1);
                                    }}
                                    className="w-[30] h-[30] rounded-full bg-white shadow-xl/20 flex flex-row items-center justify-center cursor-pointer z-90"
                                >
                                    <ChevronLeftIcon className="w-[18] h-[18]" />
                                </div>
                                <div 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        changeTheImageFromTheSelection(2);
                                    }}
                                    className="w-[30] h-[30] rounded-full bg-white shadow-xl/20 flex flex-row items-center justify-center cursor-pointer z-90"
                                >
                                    <ChevronRightIcon className="w-[18] h-[18]" />
                                </div>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
                <div className="px-[8] pb-[13]">
                    <div className="w-full h-[30] mt-[15]">
                        <span className="block w-full text-black font-normal truncate overflow-hidden whitespace-nowrap text-lg">
                            {theAdMasterItem?.add_master_main_title}
                        </span>
                    </div>
                    <div className="w-full h-[20] mt-[4] flex flex-row justify-between">
                        <div className="flex-1">
                            <span className="text-gray-500 font-normal text-sm line-clamp-1 overflow-hidden">
                                {theAdMasterItem?.add_master_main_location}
                            </span>
                        </div>
                        {theAdMasterItem?.distance_from_location > 0 && (
                            <div className="h-[20]">
                                <div className="bg-gray-100 px-[4] py-[1] rounded-sm flex flex-row items-center justify-center border border-gray-200 mt-[-4]">
                                    <span className="font-normal text-xs text-gray-600">
                                        {theAdMasterItem?.distance_from_location} Km
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="w-full flex flex-row h-[26] mt-[3]">
                        <div className="h-[30] flex flex-row gap-x-[4] mt-[13]">
                            {[...Array(theAdMasterItem?.ad_master_hotel_star_rating || 0)].map((_, i) => (
                                <div key={i} className="w-[10] h-[10] bg-[#f93f6c] rounded-full"></div>
                            ))}
                            {[...Array(5 - (theAdMasterItem?.ad_master_hotel_star_rating || 0))].map((_, i) => (
                                <div key={i} className="w-[10] h-[10] bg-gray-200 rounded-full"></div>
                            ))}
                        </div>
                        <div className="flex-1 flex flex-row justify-end mt-[4]">
                            {
                                theAdMasterItem?.last_price_vl && theAdMasterItem?.last_price_vl > 0 && 
                                theAdMasterItem?.last_price_vl > theAdMasterItem?.add_master_main_price_vl ? (
                                <span className="relative inline-block text-gray-600 font-medium text-lg mr-[10]">
                                    ₹{theAdMasterItem?.last_price_vl_format}
                                    <span 
                                        className="absolute left-0 top-1/2 w-full h-[2] bg-red-500"
                                        style={{ transform: 'rotate(-10deg)' }}
                                    />
                                </span>
                            ) : null}
                            <span>
                                <span className="text-black font-medium text-lg">
                                    ₹{theAdMasterItem?.add_master_main_price_vl_format}
                                </span>
                                <span className="text-xs font-normal text-gray-500"> / night</span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}