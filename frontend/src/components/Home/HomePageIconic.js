import HomeIconicIntraction from "@/components/Home/HomeIntractions/HomeIconicIntraction";
import { shuffleArray } from "@/helpers/shuffleTheDataSet";
import HomeShowMoreCommon from "./HomeIntractions/HomeShowMoreCommon";

export default function HomePageIconic({iconicLocations}) {
    ////
    iconicLocations = shuffleArray(iconicLocations || []);
    ////
    return (
        <>
            <div className="w-full mt-[40] md:mt-[70] px-[10] md:px-[20] flex flex-row justify-between">
                <div className="flex flex-col">
                    <span className="text-lg md:text-2xl font-medium text-black">
                        Stay at iconic locations
                    </span>
                    <span className="hidden md:block text-base font-normal text-gray-600 mt-[8]">
                        India's Top Iconic Locations And Destinations
                    </span>
                    <span className="block md:hidden text-sm font-normal text-gray-500 mt-[4]">
                        India's Top Iconic Locations
                    </span>
                </div>
                <HomeShowMoreCommon/>
            </div>
            <div className="w-full mt-[15] md:mt-[30]">
                {/* SSR */}
                <div className="flex flex-row gap-x-[20] px-[20]" id="iconicSSR">
                    {iconicLocations.slice(0, 5).map((location, index) => (
                        <div 
                            key={index}
                            className="flex-1 bg-gray-100 rounded-2xl relative max-w-full overflow-hidden h-[302]" 
                        >
                            <img 
                                className="w-full h-full rounded-2xl object-cover"
                                src={location?.place_image}
                                alt={"Trending location image " + location?.place_name}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent rounded-2xl" />
                            <div className="absolute inset-0 rounded-2xl flex flex-col items-end justify-end">
                                <span className="text-white truncate w-full overflow-hidden whitespace-nowrap text-ellipsis font-normal text-lg px-[10]">
                                    {location?.place_name}
                                </span>
                                <span className="text-white truncate w-full overflow-hidden whitespace-nowrap text-ellipsis font-normal text-sm px-[10] pb-[10]"> 
                                    {location?.location_district_name} . {location?.location_state_name}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
                {/* CSR */}
                <HomeIconicIntraction 
                    locationList={iconicLocations} 
                    type={1}
                    noSsrMode={false}
                />
            </div>
        </>
    );
}