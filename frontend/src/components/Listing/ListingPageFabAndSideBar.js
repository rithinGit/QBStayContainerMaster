'use client';
import { FunnelIcon } from "@heroicons/react/24/outline";
import ListingMasterFilterHolder from "./ListingMasterFilterHolder";
import { useIsMobile } from "@/helpers/checkMobileOrNot";
import { useState } from "react";


export default function ListingPageFabAndSideBar({}) {
    ////Check is mobile
    const isMobile = useIsMobile();
    ////
    const [isOpenFilterHere, setIsOpenFilterHere] = useState(false);
    ////
    const userClickedOpenCloseTheFilter = (stateComes) => {
        ////
        setIsOpenFilterHere(stateComes);
        ////
    };
    ////
    return (
        <>
            {isMobile && (
                <>
                    <div className="block md:hidden">
                        <div 
                            onClick={() => userClickedOpenCloseTheFilter(true)}
                            className="fixed bottom-[10] right-[9] w-[65] h-[65] bg-[#e62252] rounded-full shadow-lg flex items-center justify-center z-98"
                        >
                            <FunnelIcon className="w-[35] h-[35] text-white"/>
                        </div>
                    </div>
                    {isOpenFilterHere && (
                        <div className="block md:hidden fixed top-[0] left-[0] w-[100%] h-full bg-white z-100">
                            <div className="w-full h-full overflow-y-auto px-[15] py-[10] pb-[90]">
                                <ListingMasterFilterHolder/>
                            </div>
                            <div className="fixed w-full h-[80] bottom-[0] z-100 border-t border-gray-300 bg-white rounded-t-2xl shadow-lg flex flex-row items-center justify-end">
                                <div 
                                    onClick={() => userClickedOpenCloseTheFilter(false)}
                                    className="px-[15] h-[45] mr-[15] rounded-md flex items-center justify-center"
                                >
                                    <span className="text-[16px] font-medium text-black underline">Close</span>
                                </div>
                                <div 
                                    onClick={() => userClickedOpenCloseTheFilter(false)}
                                    className="px-[20] h-[45] bg-[#e62252] mr-[15] rounded-md flex items-center justify-center"
                                >
                                    <span className="text-[16px] font-medium text-white">Apply Filter</span>
                                </div>
                            </div>
                             {/* <div className="block md:hidden fixed w-full h-full bg-black opacity-70 left-[0] top-[0] z-99"></div> */}
                        </div>
                    )}
                </>
            )}
        </>
    );
}