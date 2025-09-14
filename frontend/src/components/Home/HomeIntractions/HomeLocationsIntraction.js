'use client';
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAtom } from "jotai";
import { useRouter } from 'next/navigation';
import { locationFilterAtom } from "@/dataSets/currentUserSelectionLocationFiltorAtom";
import { useIsMobile } from "@/helpers/checkMobileOrNot";

export default function HomeLocationsIntraction({ locationList }) {
    ////States and constants
    const router = useRouter();
    ////Check is mobile
    const isMobile = useIsMobile();
    ////
    const [currentSelectedLocation, setCurrentSelectedLocation] = useAtom(locationFilterAtom);
    const [thsViewIsActive, setThsViewIsActive] = useState(false);
    ////
    const [direction, setDirection] = useState(0);
    const [startIndex, setStartIndex] = useState(0);
    const maxVisible = isMobile ? 2 : 5;
    ////Remove SSR image
    useEffect(() => {
        const ssrImage = document.getElementById('locationSSR');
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
    const userSelectedAnLocation = (location) => {
        ////
        if (
            location &&
            typeof location.location_state_id === 'number' &&
            typeof location.location_district_id === 'number' &&
            typeof location.location_name === 'string' &&
            location.location_name.trim() !== ''
        ) {
            ////
            const isViewAdModel = location.location_type_id == 2;
            const selectedLocation = {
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
                locationPlace: isViewAdModel ? location.location_name : "",
                locationCords: isViewAdModel ? (location.place_latlg || "") : "",
                userTypedText: ""
            };
            ////
            setCurrentSelectedLocation(selectedLocation);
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
                <div className="relative overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={startIndex}
                            className="flex flex-row gap-x-[5px] md:gap-x-[15px] px-[10px] md:px-[20px]"
                            initial={{ x: 100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -100, opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.1}
                            onDragEnd={(event, info) => {
                                if (info.offset.x < -100) {
                                    handleNext();
                                } else if (info.offset.x > 100) {
                                    handlePrev();
                                }
                            }}
                        >
                            {visibleLocations.map((location, index) => (
                                <div
                                    onClick={() => userSelectedAnLocation(location)} 
                                    key={index}
                                    className={`h-[200px] md:h-[302px] bg-gray-100 border md:border-gray-200 border-gray-300 rounded-lg md:rounded-2xl relative max-w-full overflow-hidden cursor-pointer 
                                        ${visibleLocations.length < maxVisible ? 'w-[224]' : 'flex-1'}`
                                    }
                                >
                                    <img
                                        className="w-full h-full rounded-lg md:rounded-2xl object-cover"
                                        src={location?.location_full_image}
                                        alt={"Trending location image " + location?.location_name}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent rounded-lg md:rounded-2xl" />
                                    <div className="absolute inset-0 rounded-2xl flex flex-row items-end justify-start">
                                        <span className="text-white text-md md:text-lg font-medium px-[10px] pb-[10px] truncate w-full overflow-hidden whitespace-nowrap text-ellipsis">
                                            {location?.location_name}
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





// 'use client';
// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useAtom } from "jotai";
// import { useRouter } from 'next/navigation';
// import { locationFilterAtom } from "@/dataSets/currentUserSelectionLocationFiltorAtom";
// import { useIsMobile } from "@/helpers/checkMobileOrNot";

// export default function HomeLocationsIntraction({ locationList }) {
//     ////States and constants
//     const router = useRouter();
//     ////Check is mobile
//     const isMobile = useIsMobile();
//     ////
//     const [currentSelectedLocation, setCurrentSelectedLocation] = useAtom(locationFilterAtom);
//     const [thsViewIsActive, setThsViewIsActive] = useState(false);
//     ////
//     const [direction, setDirection] = useState(0);
//     const [startIndex, setStartIndex] = useState(0);
//     const maxVisible = isMobile ? 10 : 5;
//     ////Remove SSR image
//     useEffect(() => {
//         const ssrImage = document.getElementById('locationSSR');
//         if (ssrImage && ssrImage.parentNode) {
//             ssrImage.remove();
//             setThsViewIsActive(true);
//         }
//     }, []);
//     ////Move
//     const handlePrev = () => {
//         // if (startIndex > 0) {
//         //     setDirection(-1); // moving backward
//         //     setStartIndex(Math.max(0, startIndex - maxVisible));
//         // }
//     };
//     ////
//     const handleNext = () => {
//         // if (startIndex + maxVisible < locationList.length) {
//         //     setDirection(1); // moving forward
//         //     setStartIndex(startIndex + maxVisible);
//         // }
//     };
//     ////Here location filter updated
//     const userSelectedAnLocation = (location) => {
//         ////
//         if (
//             location &&
//             typeof location.location_state_id === 'number' &&
//             typeof location.location_district_id === 'number' &&
//             typeof location.location_name === 'string' &&
//             location.location_name.trim() !== ''
//         ) {
//             ////
//             const isViewAdModel = location.location_type_id == 2;
//             const selectedLocation = {
//                 locationState: {
//                     stateId: location.location_state_id,
//                     stateName: location.location_state_name || ""
//                 },
//                 locationDistrict: [
//                     {
//                         districtId: location.location_district_id,
//                         districtName: location.location_district_name || ""
//                     }
//                 ],
//                 locationPlace: isViewAdModel ? location.location_name : "",
//                 locationCords: isViewAdModel ? (location.place_latlg || "") : "",
//                 userTypedText: ""
//             };
//             ////
//             setCurrentSelectedLocation(selectedLocation);
//             router.push('/listing');
//             ////
//         }
//         ////
//     };

//     ////
//     const visibleLocations = locationList.slice(startIndex, startIndex + maxVisible);
//     ////
//     return (
//         <>
//             {thsViewIsActive && (
//                 <div className="relative overflow-x-auto">
//                     <AnimatePresence mode="wait">
//                         <motion.div
//                             key={startIndex}
//                             className="flex flex-row gap-x-4 px-4 w-max"
//                             // initial={{ x: 100, opacity: 0 }}
//                             // animate={{ x: 0, opacity: 1 }}
//                             // exit={{ x: -100, opacity: 0 }}
//                             // transition={{ duration: 0.4 }}
//                             // drag="x"
//                             // dragConstraints={{ left: 0, right: 0 }}
//                             // dragElastic={0.1}
//                             // onDragEnd={(event, info) => {
//                             //     if (info.offset.x < -100) {
//                             //         handleNext();
//                             //     } else if (info.offset.x > 100) {
//                             //         handlePrev();
//                             //     }
//                             // }}
//                         >
//                             {visibleLocations.map((location, index) => (
//                                 <div
//                                     onClick={() => userSelectedAnLocation(location)} 
//                                     key={index}
//                                     className={`h-[200px] md:h-[302px] bg-gray-100 border md:border-gray-200 border-gray-300 rounded-lg md:rounded-2xl relative max-w-full overflow-hidden cursor-pointer 
//                                         ${visibleLocations.length < maxVisible ? 'w-[224]' : 'w-[200]'}`
//                                     }
//                                 >
//                                     <img
//                                         className="w-full h-full rounded-lg md:rounded-2xl object-cover"
//                                         src={location?.location_full_image}
//                                         alt={"Trending location image " + location?.location_name}
//                                     />
//                                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent rounded-lg md:rounded-2xl" />
//                                     <div className="absolute inset-0 rounded-2xl flex flex-row items-end justify-start">
//                                         <span className="text-white text-md md:text-lg font-medium px-[10px] pb-[10px] truncate w-full overflow-hidden whitespace-nowrap text-ellipsis">
//                                             {location?.location_name}
//                                         </span>
//                                     </div>
//                                 </div>
//                             ))}
//                         </motion.div>
//                     </AnimatePresence>
//                     {/* Left Arrow */}
//                     {startIndex > 0 && (
//                         <div className="hidden sm:block absolute left-[0] top-[50%] translate-y-[-50%] z-10">
//                             <div
//                                 className="w-[40] h-[40] cursor-pointer"
//                                 onClick={handlePrev}
//                             >
//                                 <div className="bg-white rounded-full border border-gray-700 flex justify-center items-center w-full h-full">
//                                     <img
//                                         className="w-[25] h-[25] rotate-180"
//                                         src="/images/arrow_right.png"
//                                         alt="Left arrow"
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     )}
//                     {/* Right Arrow */}
//                     {startIndex + maxVisible < locationList.length && (
//                         <div className="hidden sm:block absolute right-[0] top-[50%] translate-y-[-50%] z-10">
//                             <div
//                                 className="w-[40] h-[40] cursor-pointer"
//                                 onClick={handleNext}
//                             >
//                                 <div className="bg-white rounded-full border border-gray-700 flex justify-center items-center w-full h-full">
//                                     <img
//                                         className="w-[25] h-[25]"
//                                         src="/images/arrow_right.png"
//                                         alt="Right arrow"
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     )}
//                 </div>
//             )}
//         </>
//     );
// }

