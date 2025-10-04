'use client';
import { useAtom } from "jotai";
import { useEffect, useRef, useState } from "react";
import { currentUserSelectionFilterAtom } from "@/dataSets/currentUserSelectionFilterAtom";
import { theFilterDataAligner } from "@/helpers/theRequestArrangerForAdList";
import { getListingPageAdsFilterActivated } from "@/api/apiServices";
import ListingPageProgress from "../Progress/ListingPageProgress";
import ListingPageAdItemsListerCard from "./ListingPageAdItemsListerCard";
import { locationFilterAtom } from "@/dataSets/currentUserSelectionLocationFiltorAtom";
import CommonToastManagerError from "../InfoAndError/CommonToastManagerError";


export default function ListingPageAdItemWorker({ globalSiteUrl }) {
    ////
    const hasHydratedRef = useRef(false);
    ////
    const [currentUserSelectedFilter, setCurrentUserSelectedFilter] = useAtom(currentUserSelectionFilterAtom);
    const [currentSelectedLocation, setCurrentSelectedLocation] = useAtom(locationFilterAtom);
    const [theAdListDataSetArray, setTheAdListDataSetArray] = useState([]);
    const [theAdListDataSetProgress, setTheAdListDataSetProgress] = useState(0);
    const [theAdListDataSetProgressSub, setTheAdListDataSetProgressSub] = useState(0);
    const [theAdListDataSetError, setTheAdListDataSetError] = useState(0);
    const [theLoadMoreAvailable, setTheLoadMoreAvailable] = useState(false);
    const [theCurrentPageNumber , setTheCurrentPageNumber] = useState(0);
    const [enableNetworkLoad, setEnableNetworkLoad] = useState(0);
    const [thePageErrorToastEnabled, setThePageErrorToastEnabled] = useState(false);
    ////Get ad listing from api
    const getAdListingWithFilterActivatedApi = async (theReqeuestDataSet) => {
        ////
        if(theCurrentPageNumber == 0){
            setTheAdListDataSetProgress(1);
        }else{
            setTheAdListDataSetProgressSub(1);
        }
        ////
        try {
            ////
            let theAdListingData = await getListingPageAdsFilterActivated(theReqeuestDataSet);
            if(theAdListingData?.data?.success) {
                if(
                    Array.isArray(theAdListingData?.data?.data) && 
                    theAdListingData?.data?.data.length > 0
                ){
                    return theAdListingData?.data?.data;
                }else{
                    return [];
                }
            }else{
                whenPageLoadErrorHappend();
                return null;
            }
            ////
        } catch (error) {
            whenPageLoadErrorHappend();
            return null;
        } finally {
            if(theCurrentPageNumber == 0){
                setTheAdListDataSetProgress(0);
            }else{
                setTheAdListDataSetProgressSub(0);
            }
        }
    };
    ////When page load error happend
    const whenPageLoadErrorHappend = () => {
        ////
        if(theCurrentPageNumber == 0){
            setTheAdListDataSetError(1);
        }else{
            ////Need to show error toast
            // Show error toast
            setThePageErrorToastEnabled(true);
            // Hide it after 4 seconds
            setTimeout(() => {
                setThePageErrorToastEnabled(false);
            }, 4000);
            ////
            if(theCurrentPageNumber > 0){
                setTheCurrentPageNumber(prevPageNumber => prevPageNumber - 1);
            }
            ////
        }
        ////
    }
    ////When a change in filter
    const whenUserSideFilterDetectChange = async () => {
        ////
        let theReqeuestDataSet = theFilterDataAligner(theCurrentPageNumber, currentUserSelectedFilter,currentSelectedLocation, 0);
        ////
        const theAdDataSet = await getAdListingWithFilterActivatedApi(theReqeuestDataSet);
        if(theAdDataSet && Array.isArray(theAdDataSet)) {
            ////
            if(theAdDataSet.length > 0) {
                ////
                if(theCurrentPageNumber == 0){
                    setTheAdListDataSetArray(theAdDataSet);
                }else{
                    setTheAdListDataSetArray(prevArray => [...prevArray, ...theAdDataSet]);
                }
                ////
                if(theAdDataSet.length >= 12){
                    setTheLoadMoreAvailable(true);
                }else{
                    setTheLoadMoreAvailable(false);
                }
                ////
            }else{
                ////
                setTheLoadMoreAvailable(false);
                ////
            }
            ////
        }
        ////
    };
    ////Load more clicked
    const loadMoreClickedFromTheBottom = () => {
        ////Scrolled to page end load more
        if(theLoadMoreAvailable && theAdListDataSetProgress == 0){
            ////Update page number to next
            setTheCurrentPageNumber(prevPageNumber => prevPageNumber + 1);
            setEnableNetworkLoad(prevLoad => prevLoad + 1);
            ////
        }
        ////
    };
    ////
    const whenErrorRetryClickedHere = () => {
        ////
        resetAllDataSetBeforeLoad();
        ////
    }
    ////
    const removeAllFilterSetByUserHere = () => {
        ////
        setCurrentUserSelectedFilter({});
        setCurrentSelectedLocation({});
        ////
    }
    ////
    const resetAllDataSetBeforeLoad = () => {
        ////
        setTheCurrentPageNumber(0);
        setTheAdListDataSetArray([]);
        setTheAdListDataSetProgress(0);
        setTheAdListDataSetProgressSub(0);
        setTheAdListDataSetError(0);
        setTheLoadMoreAvailable(false);
        setEnableNetworkLoad(prevLoad => prevLoad + 1);
        ////
    }
    ////
    useEffect(() => {
        ////With local store atom
        if (!hasHydratedRef.current) {
            // Skip first run — this is likely triggered by initial hydration
            hasHydratedRef.current = true;
            ////When nothing change after hydration after 2 seconds
            const timer = setTimeout(() => {
                if (enableNetworkLoad === 0) {
                    setEnableNetworkLoad(prevLoad => prevLoad + 1);
                }
            }, 1000);
            // ✅ Only one return (cleanup)
            return () => clearTimeout(timer);
            ////
        }
        // Only run when atom value actually changes after hydration
        const timer = setTimeout(() => {
            resetAllDataSetBeforeLoad();
        }, 50); // Slight delay to prevent double calls
        return () => clearTimeout(timer);
        ////
    }, [currentUserSelectedFilter, currentSelectedLocation]);
    ////When filter update page change and reload
    useEffect(() => {
        ////Network call
        if(enableNetworkLoad > 0){
            whenUserSideFilterDetectChange();
        }
        ////
    }, [enableNetworkLoad]);
    ////
    return (
        <>
            {/* Main data */}
            {
                theAdListDataSetProgress == 0 && 
                theAdListDataSetError === 0 && 
                Array.isArray(theAdListDataSetArray) &&
                theAdListDataSetArray.length > 0 ? (
                    <div className="min-h-[500]">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[15] gap-y-[15] mt-[15] md:mt-[7]">
                            {theAdListDataSetArray.map((adItem, index) => (
                                <ListingPageAdItemsListerCard 
                                    key={index}
                                    theAdMasterItem={adItem}
                                    globalSiteUrl={globalSiteUrl}
                                    fromWhere={2}
                                />
                            ))}
                        </div>
                        <div className="">
                            {theLoadMoreAvailable && theAdListDataSetProgressSub == 0 &&
                                <div className="flex flex-row items-center justify-center mt-[30]">
                                    <div 
                                        className="mt-[20] flex flex-row items-center justify-center w-[150] bg-[#e62252] py-[8] rounded-md text-white cursor-pointer"
                                        onClick={loadMoreClickedFromTheBottom}
                                    >
                                        <span className="text-sm font-normal">
                                            Load More
                                        </span>
                                    </div>
                                </div>   
                            }
                            {theCurrentPageNumber > 0 && theAdListDataSetProgressSub == 1 &&
                                <ListingPageProgress numberOfItems={2}/>
                            }
                            {!theLoadMoreAvailable &&
                                <div className="flex flex-row items-center justify-center mt-[50]">
                                    <div className="w-[50] border-t border-gray-200 bg-gray-300"></div>
                                    <div className="px-[10]">
                                        <span className="text-sm font-normal text-gray-600">That's all folks</span>
                                    </div>
                                    <div className="w-[50] border-t border-gray-200 bg-gray-300"></div>
                                </div>
                            }
                        </div>
                    </div>
                ) : (
                    null
                )
            }
            {/* Progress main */}
            {
                theAdListDataSetProgress == 1 && 
                theAdListDataSetError === 0 && 
                theCurrentPageNumber === 0 ? (
                    <ListingPageProgress numberOfItems={6}/>
                ) : (
                    null
                )
            }
            {/* No data */}
            {
                theAdListDataSetProgress == 0 && 
                theAdListDataSetError === 0 && 
                enableNetworkLoad > 0 &&
                Array.isArray(theAdListDataSetArray) &&
                theAdListDataSetArray.length == 0 ? (
                    <div className="w-full h-[700] md:flex flex-row justify-center mt-[40]">
                        <div className="w-full md:w-[200] md:h-[200] mt-[70] flex items-center justify-center">
                            <img src="/images/404_image.png" alt="404" className="md:w-full w-[150]" />
                        </div>
                        <div className="h-[350] md:mt-[40] md:pl-[40] md:text-left text-center">
                            <div className="md:mt-[50] mt-[30]">
                                <span className="md:text-[25px] text-[20px] font-medium text-gray-800">
                                    No exact matches!
                                </span>
                            </div>
                            <div className="mt-[10]">
                                <span className="text-sm font-normal text-gray-600">
                                    Try adjusting your search by reducing or<br/>removing some filters.
                                </span>
                            </div>
                            <div className="md:block flex flex-row items-center justify-center">
                                <div 
                                    onClick={() => removeAllFilterSetByUserHere()}
                                    className="mt-[20] flex flex-row items-center justify-center bg-gray-300 py-[8] rounded-md cursor-pointer 
                                    hover:bg-[#e62252] hover:transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg group 
                                    px-[20] md:px-[0]"
                                >
                                    <span className="text-sm font-normal text-black group-hover:text-white">
                                        Remove all filters
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    null
                )
            }
            {/* Main error */}
            {
                theAdListDataSetProgress == 0 && 
                theAdListDataSetError === 1 ? (
                    <div className="w-full h-[700] md:flex flex-row justify-center">
                        <div className="w-full md:w-[200] md:h-[200] mt-[70] flex items-center justify-center">
                            <img src="/images/404_image.png" alt="404" className="md:w-full w-[150]" />
                        </div>
                        <div className="h-[350] md:mt-[20] md:pl-[40] md:text-left text-center">
                            <div className="md:mt-[50] mt-[30]">
                                <span className="text-[25px] font-medium text-gray-800">
                                    there is <br/>light in here too.
                                </span>
                            </div>
                            <div className="mt-[10]">
                                <span className="text-sm font-normal text-gray-600">
                                    But something went wrong. <br/>Please try again later.
                                </span>
                            </div>
                            <div className="md:block flex flex-row items-center justify-center">
                                <div 
                                    onClick={() => whenErrorRetryClickedHere()}
                                    className="mt-[20] flex flex-row items-center justify-center bg-gray-300 py-[8] rounded-md cursor-pointer 
                                    hover:bg-[#e62252] hover:transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg group 
                                    px-[20] md:px-[0]"
                                >
                                    <span className="text-sm font-normal text-black group-hover:text-white">
                                        Try again
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    null
                )
            }
            {/*  */}
            {thePageErrorToastEnabled && 
                <CommonToastManagerError />
            }
            {/*  */}
        </>
    );
}