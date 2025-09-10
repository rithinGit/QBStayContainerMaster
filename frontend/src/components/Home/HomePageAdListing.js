import HomeAdListingIntration from "@/components/Home/HomeIntractions/HomeAdListingIntration";
import { shuffleArray } from "@/helpers/shuffleTheDataSet";
import HomeShowMoreCommon from "./HomeIntractions/HomeShowMoreCommon";

export default function HomePageAdListing({adListingData}) {
    ////
    const globalSiteUrl = process.env.SITE_GLOBAL_URL;
    ////
    adListingData = shuffleArray(adListingData || []);
    ////
    return (
        <>
            <div className="w-full mt-[40] md:mt-[70] px-[10] md:px-[20] flex flex-row justify-between">
                <div className="flex flex-col">
                    <span className="text-lg md:text-2xl font-medium text-black">
                        Top trending bookings
                    </span>
                    <span className="hidden md:block text-base font-normal text-gray-600 mt-[8]">
                        April 2025 Chart Topping Hotel Bookings
                    </span>
                    <span className="block md:hidden text-sm font-normal text-gray-500 mt-[4]">
                        Chart Topping Hotel Bookings
                    </span>
                </div>
                <HomeShowMoreCommon/>
            </div>
            <div className="w-full mt-[15] md:mt-[30]">
                {/* SSR */}
                <div className="flex flex-row gap-x-[20] px-[20]" id="adListingSSR">
                    {adListingData.slice(0, 3).map((adItem, index) => (
                        <div className="flex-1 relative max-w-full overflow-hidden border border-gray-200 rounded-2xl" key={index}>
                            <div className="h-[240">
                                <img 
                                    className="w-full object-cover h-[240] rounded-t-2xl"
                                    src={globalSiteUrl+"/"+adItem?.add_master_cover_image}
                                    alt="Ad repeat image"
                                />
                                {/* <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent rounded-2xl" />
                                <div className="absolute inset-0 rounded-2xl flex flex-row items-end justify-start"></div> */}
                                {adItem?.breakfast_na == 0 && (
                                    <div 
                                        className="absolute left-[10] w-[30] h-[28] rounded-md bg-white shadow-xl/20 flex flex-row items-center justify-center top-[195]"
                                    >
                                        <img 
                                            className="w-[20] h-[20]"
                                            src="/images/breakfast_icon.png"
                                            alt="Breakfast icon"
                                        />
                                    </div>
                                )}
                                {
                                    adItem?.last_price_vl && adItem?.last_price_vl > 0 && 
                                    adItem?.last_price_vl < adItem?.add_master_main_price_vl ? (
                                    <div className="absolute right-[0] top-[15] px-2 py-0.5 bg-[#672e88] rounded-l-md flex flex-row items-center justify-center">
                                        <span className="text-white font-normal text-xs">
                                            SPECIAL OFFER
                                        </span>
                                    </div>
                                ) : null}
                            </div>
                            <div className="px-[8] pb-[13]">
                                <div className="w-full h-[30] mt-[15]">
                                    <span className="block w-full text-black font-normal truncate overflow-hidden whitespace-nowrap text-lg">
                                        {adItem?.add_master_main_title}
                                    </span>
                                </div>
                                <div className="w-full h-[20] mt-[4]">
                                    <span className="block w-full text-gray-500 font-normal text-sm truncate overflow-hidden whitespace-nowrap">
                                        {adItem?.add_master_main_location}
                                    </span>
                                </div>
                                <div className="w-full flex flex-row h-[26] mt-[3]">
                                    <div className="h-[30] flex flex-row gap-x-[4] mt-[13]">
                                        {[...Array(adItem?.ad_master_hotel_star_rating || 0)].map((_, i) => (
                                            <div key={i} className="w-[10] h-[10] bg-[#f93f6c] rounded-full"></div>
                                        ))}
                                        {[...Array(5 - (adItem?.ad_master_hotel_star_rating || 0))].map((_, i) => (
                                            <div key={i} className="w-[10] h-[10] bg-gray-200 rounded-full"></div>
                                        ))}
                                    </div>
                                    <div className="flex-1 flex flex-row justify-end">
                                        {
                                            adItem?.last_price_vl && adItem?.last_price_vl > 0 && 
                                            adItem?.last_price_vl < adItem?.add_master_main_price_vl ? (
                                            <span className="relative inline-block text-gray-600 font-medium text-lg mr-[10]">
                                                ₹{adItem?.add_master_main_price_vl_format}
                                                <span 
                                                    className="absolute left-0 top-1/2 w-full h-[2] bg-red-500"
                                                    style={{ transform: 'rotate(-10deg)' }}
                                                />
                                            </span>
                                        ) : null}
                                        <span>
                                            <span className="text-black font-medium text-lg">
                                                ₹{adItem?.add_master_main_price_vl_format}
                                            </span>
                                            <span className="text-xs font-normal text-gray-500"> / night</span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {/* CSR */}
                <HomeAdListingIntration 
                    adListingData={adListingData} 
                    globalSiteUrl={globalSiteUrl}
                    type={1}
                    noSsrMode={false}
                />
            </div>
        </>
    );
}