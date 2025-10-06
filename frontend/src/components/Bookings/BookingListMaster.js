'use client';
import { getUserCompleteBookingWithFilter } from "@/api/apiServices";
import { ArrowLongLeftIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import BookingsPageProgress from "../Progress/BookingsPageProgress";
import { useRouter } from 'next/navigation';
import BookingListCardItem from "./BookingListCardItem";
import BookingListSortWindow from "./BookingListFilterSortWindow";
import { useIsMobile } from "@/helpers/checkMobileOrNot";



export default function BookingListMaster() {
    ///Check is mobile
    const isMobile = useIsMobile();
    ////
    const router = useRouter();
    ////
    const [theCompleteBookingList, setTheCompleteBookingList] = useState([]);
    const [theBookingListErrorOnLoad, setTheBookingListErrorOnLoad] = useState(false);
    const [thBookingListProgressMain, setTheBookingListProgressMain] = useState(false);
    const [thBookingProgressSub, setTheBookingProgressSub] = useState(false);
    const [theBookingCurrentPageNumber, setTheBookingCurrentPageNumber] = useState(0);
    const [theLoadMoreAvailable, setTheLoadMoreAvailable] = useState(false);
    const [enableNetworkLoad, setEnableNetworkLoad] = useState(0);
    const [currentSelectedSortFilter, setCurrentSelectedSortFilter] = useState(null);
    ////
    const createUserFirstBooking = () => {
        ////
        router.push('/listing');
        ////
    };
    const userClickedBackToHome = () => {
        ////
        router.push('/');
        ////
    };
    ////
    const whenErrorRetryClickedHere = () => {
        ////
        getUserBookingsDataFromApi();
        ////
    }
    ////
    const getUserBookingsDataFromApi = async () => {
        ////
        const theReqeuestDataSet = {
            current_page_loadings: theBookingCurrentPageNumber,
            sortable_sort_by_data: currentSelectedSortFilter?.sort || 1,
            the_status_of_booking: currentSelectedSortFilter?.filter || 1
        };
        ////
        if(theBookingCurrentPageNumber == 0){
            setTheBookingListProgressMain(true);
        }else{
            setTheBookingProgressSub(true);
        }
        ////
        try {
            ////
            let theBookingListingData = await getUserCompleteBookingWithFilter(theReqeuestDataSet);
            if(theBookingListingData?.data?.success) {
                if(
                    Array.isArray(theBookingListingData?.data?.data) && 
                    theBookingListingData?.data?.data.length > 0
                ){
                    ////
                    if(theBookingListingData?.data?.data.length >= 9){
                        setTheLoadMoreAvailable(true);
                    }
                    ////
                    if(theBookingCurrentPageNumber == 0){
                        setTheCompleteBookingList(theBookingListingData?.data?.data);
                    }else{
                        setTheCompleteBookingList(prevList => [
                            ...prevList,
                            ...theBookingListingData?.data?.data
                        ]);
                    }
                    ////
                }else{
                    return [];
                }
            }else{
                setTheBookingListErrorOnLoad(true);
                return null;
            }
            ////
        } catch (error) {
            setTheBookingListErrorOnLoad(true);
            return null;
        } finally {
            if(theBookingCurrentPageNumber == 0){
                setTheBookingListProgressMain(false);
            }else{
                setTheBookingProgressSub(false);
            }
        }
        ////
    };
    ////
    const loadMoreClickedFromTheBottom = () => {
        ////Scrolled to page end load more
        if(theLoadMoreAvailable && theBookingCurrentPageNumber == 0){
            ////Update page number to next
            setTheBookingCurrentPageNumber(prevPageNumber => prevPageNumber + 1);
            setEnableNetworkLoad(prevLoad => prevLoad + 1);
            ////
        }
        ////
    };
    ////
    const whenLoadBookingsInContext = () => {
        ////
        if(theBookingCurrentPageNumber == 0){
            setTheCompleteBookingList([]);
            setTheBookingListErrorOnLoad(false);
            setTheBookingListProgressMain(false);
            setTheBookingProgressSub(false);
            setTheLoadMoreAvailable(false);
        }else{
            setTheBookingProgressSub(false);
            setTheLoadMoreAvailable(false);
        }
        ////
        getUserBookingsDataFromApi();
        ////
    };
    ////
    const userChangerFilterSortHere = (sortValue, filterValue) => {
        ////
        //setEnableNetworkLoad(prevLoad => prevLoad + 1);
        setTheBookingCurrentPageNumber(0);
        ////
        if(sortValue && sortValue > 0 && filterValue && filterValue > 0){
            setCurrentSelectedSortFilter({
                sort: sortValue,
                filter: filterValue
            });
        }
        ////
    };
    ////
    useEffect(() => {
        ////
        if(
            currentSelectedSortFilter && 
            currentSelectedSortFilter?.sort && currentSelectedSortFilter?.filter
        ){
            ////
            setEnableNetworkLoad(prevLoad => prevLoad + 1);
            ////
        }else{
            ////
            setEnableNetworkLoad(prevLoad => prevLoad + 1);
            ////
        }
        ////
    }, [currentSelectedSortFilter]);
    ////
    useEffect(() => {
        if(enableNetworkLoad > 0){
            whenLoadBookingsInContext();
        }
    }, [enableNetworkLoad]);
    ////
    return (
        <>
            <div className='flex flex-row h-[30] mt-[5] md:px-[20] px-[10] items-center justify-between'>
                <div 
                    onClick={() => userClickedBackToHome()}
                    className='flex flex-row items-center'
                >
                    <div className='cursor-pointer'>
                        <ArrowLongLeftIcon className="w-[25] h-[25] text-gray-400 hover:text-[#e62252]" />
                    </div>
                    <div className='pl-[15]'>
                        <span className='font-normal text-sm text-gray-500 cursor-pointer hover:text-[#e62252]'>
                            Home
                        </span>
                    </div>
                    <div className='px-[15]'>
                        <div className='w-[6] h-[6] rounded-full bg-gray-200 mt-[2]'></div>
                    </div>
                    <div className='pl-[0]'>
                        <span className='font-normal text-sm text-black'>
                            Bookings
                        </span>
                    </div>
                </div>
                <div className='flex flex-row'></div>
            </div>
            <div className="w-full md:px-[20] px-[10] md:mt-[30] mt-[20]">
                <div className="flex flex-row justify-between items-center">
                    <div className="flex-1 mt-[5]">
                        <div className="flex flex-col">
                            <span className="md:text-[32px] text-[26px] font-semibold text-gray-800">
                                Bookings
                            </span>
                            {/* <span className="md:text-[16px] text-[14px] font-normal text-gray-400 mt-[5]">
                                Your bookings in one place
                            </span> */}
                        </div>
                    </div>
                    {!isMobile && 
                        <div className="flex flex-row items-center justify-end">
                            <BookingListSortWindow 
                                userChangerFilterSort={userChangerFilterSortHere}
                            />
                        </div>
                    }
                </div>
                {isMobile && 
                    <div className="flex flex-row items-center justify-end mt-[20]">
                        <BookingListSortWindow 
                            userChangerFilterSort={userChangerFilterSortHere}
                        />
                    </div>
                }
                <div className="min-h-[500] md:mt-[40] mt-[35]">
                    
                    {/* Main data */}
                    {
                        thBookingListProgressMain === false && 
                        theBookingListErrorOnLoad === false && 
                        Array.isArray(theCompleteBookingList) &&
                        theCompleteBookingList.length > 0 ? (
                            <div className="min-h-[500]">
                                <div className="grid md:grid-cols-3 gap-x-[25] md:gap-y-[25] gap-y-[20] mt-[7]">
                                    {theCompleteBookingList.map((theBooking, index) => (
                                        <BookingListCardItem 
                                            key={index}
                                            booking={theBooking}
                                            index={index}
                                        />
                                    ))}
                                </div>
                                <div className="">
                                    {theLoadMoreAvailable && thBookingProgressSub == false &&
                                        <div className="flex flex-row items-center justify-center mt-[30]">
                                            <div 
                                                className="mt-[20] flex flex-row items-center justify-center w-[150] bg-[#e62252] py-[8] rounded-md text-white cursor-pointer"
                                                onClick= {() => loadMoreClickedFromTheBottom()}
                                            >
                                                <span className="text-sm font-normal">
                                                    Load More
                                                </span>
                                            </div>
                                        </div>   
                                    }
                                    {theBookingCurrentPageNumber > 0 && thBookingProgressSub == true &&
                                        <BookingsPageProgress numberOfItems={3}/>
                                    }
                                    {!theLoadMoreAvailable && theBookingCurrentPageNumber > 0 &&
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
                        thBookingListProgressMain == true && 
                        theBookingListErrorOnLoad == false && 
                        theBookingCurrentPageNumber === 0 ? (
                            <BookingsPageProgress numberOfItems={6}/>
                        ) : (
                            null
                        )
                    }
                    {/* No data #*/}
                    {
                        thBookingListProgressMain == false && 
                        theBookingListErrorOnLoad == 0 && 
                        enableNetworkLoad > 0 &&
                        Array.isArray(theCompleteBookingList) &&
                        theCompleteBookingList.length == 0 ? (
                            <div className="w-full h-[700] md:flex flex-row justify-center mt-[40]">
                                <div className="w-full md:w-[200] md:h-[200] mt-[70] flex items-center justify-center">
                                    <img src="/images/404_image.png" alt="404" className="md:w-full w-[150]" />
                                </div>
                                <div className="h-[350] md:mt-[40] md:pl-[40] md:text-left text-center">
                                    <div className="md:mt-[50] mt-[30]">
                                        <span className="md:text-[25px] text-[20px] font-medium text-gray-800">
                                            No bookings found!
                                        </span>
                                    </div>
                                    <div className="mt-[10]">
                                        <span className="text-sm font-normal text-gray-600">
                                            It seems you haven't made any bookings yet.<br/>
                                            Please check back later.
                                        </span>
                                    </div>
                                    <div className="md:block flex flex-row items-center justify-center">
                                        <div 
                                            onClick={() => createUserFirstBooking()}
                                            className="mt-[20] flex flex-row items-center justify-center bg-gray-300 py-[8] rounded-md cursor-pointer 
                                            hover:bg-[#e62252] hover:transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg group 
                                            px-[20] md:px-[0]"
                                        >
                                            <span className="text-sm font-normal text-black group-hover:text-white">
                                                Create Your First Booking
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
                        thBookingListProgressMain == false && 
                        theBookingListErrorOnLoad == true ? (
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

                </div>
            </div>
        </>
    );
}