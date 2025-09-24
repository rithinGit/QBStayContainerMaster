'use client';
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAtom } from "jotai";
import { useRouter } from 'next/navigation';
import { locationFilterAtom } from "@/dataSets/currentUserSelectionLocationFiltorAtom";
import { useIsMobile } from "@/helpers/checkMobileOrNot";

export default function HomeIconicIntraction({ locationList,type,noSsrMode }) {
    ////States and constants
    const router = useRouter();
    ////Check is mobile
    const isMobile = useIsMobile();
    console.log("isMobile: ", isMobile);
    ////
    const [currentSelectedLocation, setCurrentSelectedLocation] = useAtom(locationFilterAtom);
    const [thsViewIsActive, setThsViewIsActive] = useState(noSsrMode);
    ////
    const [direction, setDirection] = useState(0);
    const [startIndex, setStartIndex] = useState(0);
    const maxVisible = type === 2 ? 4 : isMobile ? locationList?.length : 5;
    ////Remove SSR image
    useEffect(() => {
        const ssrImage = document.getElementById('iconicSSR');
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
        if (startIndex + maxVisible < locationList.length) {
            setDirection(1); // moving forward
            setStartIndex(startIndex + maxVisible);
        }
    };
    ////Here location filter updated
    const userSelectedAnIconicLocation = (location) => {
        ////
        if (
            location &&
            typeof location.location_state_id === 'number' &&
            typeof location.location_district_id === 'number' &&
            typeof location.location_name === 'string' &&
            location.location_name.trim() !== ''
        ) {
            const selectedIconic = {
                locationState: {
                    stateId: location.location_state_id,
                    stateName: location.location_state_name || ""
                },
                locationDistrict: [
                    {
                        districtId: location.location_district_id,
                        districtName: location.location_district_name || ""
                    }
                ],
                locationPlace: location.location_name,
                locationCords: location.place_latlg || "",
                userTypedText: ""
            };
            ////
            setCurrentSelectedLocation(selectedIconic);
            ////Move to listinge page
            router.push('/listing');
            ////
        }
        ////
    };
    ////
    const visibleLocations = locationList.slice(startIndex, startIndex + maxVisible);
    ////
    return (
        <>
            {thsViewIsActive && (
                <div className="relative md:overflow-hidden overflow-x-auto scrollbar-hide md:mr-[0] mr-[8]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={startIndex}
                            className={`flex flex-row px-[10px] md:px-[20px] ${type === 2 ? 'gap-x-[12]' : 'gap-x-[8px] md:gap-x-[15px]'}`}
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
                                },
                            })}
                        >
                            {visibleLocations.map((location, index) => (
                                <div
                                    onClick={() => userSelectedAnIconicLocation(location)}
                                    key={index}
                                    className={`bg-gray-100 border border-gray-200 relative max-w-full overflow-hidden cursor-pointer 
                                        ${type === 2 
                                        ? `h-[180] rounded-lg ${visibleLocations.length < maxVisible ? 'w-[289]' : 'flex-1'}` 
                                        : `h-[250px] md:h-[302px] rounded-lg md:rounded-2xl ${visibleLocations.length < maxVisible ? 'w-[224]' : 'flex-1'}`
                                        }
                                        ${isMobile ? 'flex-none w-[48%]' : ''}`
                                    }
                                >
                                    <img 
                                        className={`w-full h-full object-cover ${type === 2 ? 'rounded-lg' : 'rounded-lg md:rounded-2xl'}`}
                                        src={location?.place_image}
                                        alt={"Trending location image " + location?.place_name}
                                    />
                                    <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent rounded-2xl ${type === 2 ? 'rounded-lg' : 'rounded-lg md:rounded-2xl'}`} />
                                    {location?.place_distance > 0 && (
                                        <div className="absolute right-[0] top-[15] px-1.5 py-0.5 bg-[#672e88] rounded-l-md flex flex-row items-center justify-center">
                                            <span className="text-white font-normal text-xs">
                                                {location?.place_distance} KM
                                            </span>
                                        </div>   
                                    )}
                                    <div className="absolute inset-0 rounded-2xl flex flex-col items-end justify-end">
                                        <span 
                                            className={`text-white truncate w-full overflow-hidden whitespace-nowrap text-ellipsis 
                                                ${type === 2 ? 'font-normal text-base px-[10]' : 'font-medium text-md md:text-lg px-[10]'}`
                                            }
                                        >
                                            {location?.place_name}
                                        </span>
                                        <span
                                            className={`text-gray-200 truncate w-full overflow-hidden whitespace-nowrap text-ellipsis 
                                                ${type === 2 ? 'font-normal text-xs px-[10] pb-[10]' : 'font-normal text-xs md:text-sm px-[10] pb-[10]'}`
                                            } 
                                        >
                                            {location?.location_district_name} . {location?.location_state_name}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                    {/* Left Arrow */}
                    {startIndex > 0 && (
                        <div className="hidden sm:block absolute left-[0] top-[50%] translate-y-[-50%] z-10">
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
                    {startIndex + maxVisible < locationList.length && (
                        <div className="hidden sm:block absolute right-[0] top-[50%] translate-y-[-50%] z-10">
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
