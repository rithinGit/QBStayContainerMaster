'use client';
import { useRouter } from 'next/navigation';
import { ChevronDoubleRightIcon } from "@heroicons/react/24/outline";
import { formatPriceIndianStandard } from "@/helpers/priceFormatorCommon";
import { storePreviousPage } from "@/helpers/thePreviousPageManager";
import { createAndReturnAdUrlFromData } from "@/helpers/createAdUrlFromData";


export default function BookingListCardItem({booking, index}) {
    ////
    const router = useRouter();
    ////
    const theUserSelectedAnAdFromTheListing = (booking) => {
        ////
        const bookingItem = {
            add_master_unique_id : booking?.hotelUniqueId,
            ad_master_seo_url : booking?.hotelSeoUrl
        };
        ////
        let adUrlData = createAndReturnAdUrlFromData(bookingItem);
        if(adUrlData && adUrlData.length > 0){
            ////Previous page
            storePreviousPage({
                type : 1,
                route: 'Bookings',
                location: '/my-booking',
            });
            ////
            router.push('/details/'+adUrlData);
            ////
        }
        ////
    };
    ////
    return (
        <>
            <div 
                key={index}
                onClick={() => theUserSelectedAnAdFromTheListing(booking)}
                className="relative max-w-full overflow-hidden border border-gray-200 cursor-pointer group flex-1 rounded-2xl pb-[15] 
                cursor-pointer hover:shadow-lg transition-shadow duration-300 ease-in-out"
            >
                <div className="h-[250] rounded-t-2xl w-full bg-gray-100 relative overflow-hidden">
                    <img
                        src={`https://quickbzar.com/${booking?.hotelImages[0]}`}
                        alt="Booking Image"
                        className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent rounded-t-2xl h-full" />
                    {booking?.hotelBreakfastNa == 0 && (
                        <div className="group absolute left-[15] bottom-[15] h-[26px] px-[5px] rounded-md bg-white shadow-xl/20 flex flex-row items-center justify-center">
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
                    <div className="group absolute right-[15] bottom-[15] h-[26px] px-[5px] rounded-md bg-white shadow-xl/20 flex flex-row items-center justify-center">
                        <div className="flex flex-row items-center">
                            <img 
                                className="w-[20px] h-[20px]"
                                src="/images/users.png"
                                alt="User icon"
                            />
                            <span className="pl-[5px] font-normal text-[12px] group-hover:hidden inline">
                                {booking?.bookingNoOfAdults}
                            </span>
                            <span className="pl-[5px] font-normal text-[12px] hidden group-hover:inline">
                                {booking?.bookingNoOfAdults > 1 ? `${booking?.bookingNoOfAdults} Adults` : '1 Adult'}
                            </span>
                        </div>
                        <div className='h-[15] w-[1] bg-gray-200 mx-[10]'></div>
                        <div className="flex flex-row items-center">
                            <img 
                                className="w-[20px] h-[20px]"
                                src="/images/room_key.png"
                                alt="User icon"
                            />
                            <span className="pl-[5px] font-normal text-[12px] group-hover:hidden inline">
                                {booking?.bookingNoOfRooms}
                            </span>
                            <span className="pl-[5px] font-normal text-[12px] hidden group-hover:inline">
                                {booking?.bookingNoOfRooms > 1 ? `${booking?.bookingNoOfRooms} Rooms` : '1 Room'}
                            </span>
                        </div>
                    </div>
                    <div className="absolute right-[15] top-[15]">
                        {/* <div className="relative w-full h-full">
                            <div
                                className={`px-[8] py-[2] rounded-md relative z-20 ${
                                    booking?.bookingGoing === 1
                                    ? 'border-2 border-[#f93f6c] shadow-md bg-[#f93f6c]'
                                    : booking?.bookingGoing === 2
                                    ? 'border-2 border-[#f93f6c] shadow-md bg-[#f93f6c]'
                                    : 'border-2 border-gray-100 bg-gray-100'
                                }`}
                            >
                                <div className="relative z-20 flex flex-row items-center justify-center">
                                    <div className="flex flex-row items-center">
                                        <span 
                                            className={`text-[14px] font-normal ${
                                                booking?.bookingGoing === 1
                                                ? 'text-white'
                                                : booking?.bookingGoing === 2
                                                ? 'text-white'
                                                : 'text-gray-600'
                                            }`}
                                        >
                                            {booking?.bookingStartDateFormatOne}
                                        </span>
                                        <ChevronDoubleRightIcon 
                                            className={`w-[12] h-[12] mt-[-2] ml-[3] mr-[3] ${
                                                booking?.bookingGoing === 1
                                                ? 'text-white'
                                                : booking?.bookingGoing === 2
                                                ? 'text-white'
                                                : 'text-gray-400'
                                            }`}
                                        />
                                        <span 
                                            className={`text-[14px] font-normal ${
                                                booking?.bookingGoing === 1
                                                ? 'text-white'
                                                : booking?.bookingGoing === 2
                                                ? 'text-white'
                                                : 'text-gray-600'
                                            }`}
                                        >
                                            {booking?.bookingEndDateFormatOne}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div> */}
                        {/* {(booking?.bookingGoing === 1 || booking?.bookingGoing === 2) && (
                            <div className="bg-[#672e88] px-[6] py-[2] rounded-sm flex flex-row items-center justify-center border border-[#672e88]">
                                <span className="font-normal text-xs text-white">
                                    {
                                        booking?.bookingGoing === 1 ? 
                                            'UPCOMING' :
                                        booking?.bookingGoing === 2 ?
                                            'ON GOING' :
                                            'COMPLETED'
                                    }
                                </span>
                            </div>
                        )} */}
                    </div>
                </div>
                <div className="flex flex-row justify-between items-center mt-[15] px-[15]">
                    <div className="flex-1 h-[25]">
                        <span className="text-[17px] font-medium text-gray-700 line-clamp-1 overflow-hidden">
                            {booking?.hotelTitle}
                        </span>
                    </div>
                </div>
                <div className="w-full h-[20] mt-[18] flex flex-row px-[15]">
                    <div className="flex-1 h-[20]">
                        <span className="text-gray-500 font-normal text-sm line-clamp-1 overflow-hidden mt-[-4]">
                            {booking?.hotelFullAddress}
                        </span>
                    </div>
                    <div className="h-[20] mt-[-8]">
                        {/* {(booking?.bookingGoing === 1 || booking?.bookingGoing === 2) && (
                            <div className="bg-[#672e88] px-[6] py-[2] rounded-sm flex flex-row items-center justify-center border border-gray-200 mt-[-8]">
                                <span className="font-normal text-xs text-white">
                                    {
                                        booking?.bookingGoing === 1 ? 
                                            'UPCOMING' :
                                        booking?.bookingGoing === 2 ?
                                            'ON GOING' :
                                            'COMPLETED'
                                    }
                                </span>
                            </div>
                        )} */}
                        <div
                            className={`px-[8] py-[2] rounded-md relative z-20 ${
                                booking?.bookingGoing === 1
                                ? 'border-2 border-gray-100 bg-gray-100'
                                : booking?.bookingGoing === 2
                                ? 'border-2 border-gray-100 bg-gray-100'
                                : 'border-2 border-gray-100 bg-gray-100'
                            }`}
                        >
                            <div className="relative z-20 flex flex-row items-center justify-center">
                                <div className="flex flex-row items-center">
                                    <span 
                                        className={`text-[12px] font-normal ${
                                            booking?.bookingGoing === 1
                                            ? 'text-gray-600'
                                            : booking?.bookingGoing === 2
                                            ? 'text-gray-600'
                                            : 'text-gray-600'
                                        }`}
                                    >
                                        {booking?.bookingStartDateFormatOne}
                                    </span>
                                    <ChevronDoubleRightIcon 
                                        className={`w-[12] h-[12] mt-[-2] ml-[3] mr-[3] ${
                                            booking?.bookingGoing === 1
                                            ? 'text-gray-600'
                                            : booking?.bookingGoing === 2
                                            ? 'text-gray-600'
                                            : 'text-gray-400'
                                        }`}
                                    />
                                    <span 
                                        className={`text-[12px] font-normal ${
                                            booking?.bookingGoing === 1
                                            ? 'text-gray-600'
                                            : booking?.bookingGoing === 2
                                            ? 'text-gray-600'
                                            : 'text-gray-600'
                                        }`}
                                    >
                                        {booking?.bookingEndDateFormatOne}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="px-[15]">
                    <div className="border-t-1 border-gray-100 mt-[15]"></div>
                    <div className="w-full flex flex-row h-[26] mt-[12]">
                        <div className="h-[30] flex flex-row gap-x-[4] mt-[8]">
                            {[...Array(4 || 0)].map((_, i) => (
                                <div key={i} className="w-[10] h-[10] bg-[#f93f6c] rounded-full"></div>
                            ))}
                            {[...Array(5 - (4 || 0))].map((_, i) => (
                                <div key={i} className="w-[10] h-[10] bg-gray-200 rounded-full"></div>
                            ))}
                        </div>
                        <div className="flex-1 flex flex-row justify-end">
                            {/* <span className='font-medium text-lg line-through text-[#B1B5C3] pr-[10]'>
                                ₹30000,00
                            </span> */}
                            <span>
                                <span className="text-black font-medium text-lg">
                                    ₹{formatPriceIndianStandard(booking?.bookingFullPrice)}
                                </span>
                                <span className="text-xs font-normal text-gray-500"> / booking</span>
                            </span>
                        </div>
                    </div>
                </div>                                
            </div>
        </>
    );
}