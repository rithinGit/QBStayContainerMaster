import HomeLocationsIntraction from "@/components/Home/HomeIntractions/HomeLocationsIntraction";
import { shuffleArray } from "@/helpers/shuffleTheDataSet";
import HomeShowMoreCommon from "./HomeIntractions/HomeShowMoreCommon";

export default function HomePageLocations({locationList}) {
    ////
    locationList = shuffleArray(locationList || []);
    ////
    return (
        <>
            <div className="w-full mt-[40] md:mt-[70] px-[10] md:px-[20] flex flex-row justify-between">
                <div className="flex flex-col">
                    <span className="text-lg md:text-2xl font-medium text-black">
                        Explore trending locations
                    </span>
                    <span className="hidden md:block text-base font-normal text-gray-600 mt-[8]">
                        2025’s Travelers’ Choice Awards Best of the Best Beaches
                    </span>
                    <span className="block md:hidden text-sm font-normal text-gray-500 mt-[4]">
                        2025’s Travelers’ Choice Awards
                    </span>
                </div>
                <HomeShowMoreCommon/>
            </div>
            <div className="w-full mt-[20] md:mt-[30] relative">
                {/* SSR */}
                <div className="flex flex-row gap-x-[20] px-[20]" id="locationSSR">
                    {locationList.slice(0, 5).map((location, index) => (
                        <div className="flex-1 h-[302] bg-gray-100 rounded-2xl relative max-w-full overflow-hidden" key={index}>
                            <img 
                                className="w-full h-full rounded-2xl object-cover"
                                src={location?.location_full_image}
                                alt={"Trending location image " + location?.location_name}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent rounded-2xl" />
                            <div className="absolute inset-0 rounded-2xl flex flex-row items-end justify-start">
                                <span className="text-white font-normal text-lg px-[10] pb-[10] truncate w-full overflow-hidden whitespace-nowrap text-ellipsis">
                                    {location?.location_name}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
                {/* CSR */}
                <HomeLocationsIntraction locationList={locationList} />
            </div>
        </>
    );
}