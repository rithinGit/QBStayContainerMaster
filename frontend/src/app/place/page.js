import GlobalFooter from "@/components/Footer/GlobalFooter";
import GlobalHeader from "@/components/Header/GlobalHeader";
import AQIRadialGauge from "@/components/PlaceItems/AQIRadialGauge";
import { HeartIcon, ShareIcon, Squares2X2Icon } from "@heroicons/react/24/outline";

export default async function PlacesPage() {
    ////
    return (
        <>
            <div className='flex flex-row justify-center'>
                <div className='lg:w-[1240] md:w-[768]'>
                    <GlobalHeader viewType={2}/>
                    
                    <div className='flex flex-row h-[30] mt-[45] px-[20] items-center justify-between'>
                        <div className='flex flex-row items-center'>
                            <div className=''>
                                <span className='font-normal text-sm text-gray-500'>
                                    Asia
                                </span>
                            </div>
                            <div className='px-[8] pt-[3]'>
                                <span className="text-gray-200 text-[12]">&gt;</span>
                            </div>
                            <div className='pl-[0]'>
                                <span className='font-normal text-sm text-gray-500'>
                                    India
                                </span>
                            </div>
                            <div className='px-[8] pt-[3]'>
                                <span className="text-gray-200 text-[12]">&gt;</span>
                            </div>
                            <div className='pl-[0]'>
                                <span className='font-normal text-sm text-gray-500'>
                                    Kerala
                                </span>
                            </div>
                            <div className='px-[8] pt-[3]'>
                                <span className="text-gray-200 text-[12]">&gt;</span>
                            </div>
                            <div className='pl-[0]'>
                                <span className='font-normal text-sm text-black'>
                                    Wayanad District
                                </span>
                            </div>
                        </div>
                        <div className='flex flex-row'>
                            <div
                                className='w-[40] h-[40] bg-gray-100 rounded-full flex flex-row items-center justify-center mr-[15]
                                hover:bg-[#e62252] hover:border-[#e62252] group transition-transform duration-300 ease-in-out hover:scale-105 
                                hover:shadow-lg cursor-pointer'
                            >
                                <HeartIcon className="w-[20] h-[20] text-gray-800 group-hover:text-white" />
                            </div>
                            <div 
                                className='w-[40] h-[40] bg-gray-100 rounded-full flex flex-row items-center justify-center 
                                hover:bg-[#e62252] hover:border-[#e62252] group transition-transform duration-300 ease-in-out hover:scale-105 
                                hover:shadow-lg cursor-pointer'
                            >
                                <ShareIcon className="w-[20] h-[20] text-gray-800 group-hover:text-white" />
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-row mt-[30] px-[20] gap-x-[4]'>
                        <div className='w-[600] h-[405] border border-gray-200 bg-gray-100 rounded-l-xl relative cursor-pointer'>
                            <img
                                className="w-full h-[405] rounded-l-xl object-cover"
                                src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/3b/cb/a7/banasura-sagar-dam.jpg?w=900&h=500&s=1"
                                alt="Hotel Image"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-[405] rounded-l-xl" />
                        </div>
                        <div className='w-[300] h-[400] flex flex-col gap-y-[5]'>
                            <div className='w-[300] h-[200] border border-gray-200 bg-gray-100 relative cursor-pointer'>
                                <img
                                    className="w-full h-[200] object-cover"
                                    src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/89/f3/67/entrance-path.jpg?w=900&h=500&s=1"
                                    alt="Hotel Image"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-[200]" />
                            </div>
                            <div className='w-[300] h-[200] border border-gray-200 bg-gray-100 relative cursor-pointer'>
                                <img
                                    className="w-full h-[200] object-cover"
                                    src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/d5/18/2b/psx-20170319-125048-largejpg.jpg?w=900&h=-1&s=1"
                                    alt="Hotel Image"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-[200]" />
                            </div>
                        </div>
                        <div className='w-[300] h-[400] flex flex-col gap-y-[5]'>
                            <div className='w-[300] h-[200] border border-gray-200 bg-gray-100 rounded-tr-xl relative cursor-pointer'>
                                <img
                                    className="w-full h-[200] rounded-tr-xl object-cover"
                                    src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/fd/8f/66/lakkidi-view-point.jpg?w=900&h=500&s=1"
                                    alt="Hotel Image"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-[200] rounded-tr-xl" />
                            </div>
                            <div className='w-[300] h-[200] border border-gray-200 bg-gray-100 rounded-br-xl relative cursor-pointer'>
                                <img
                                    className="w-full h-[200] rounded-br-xl object-cover"
                                    src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/eb/bf/47/first-fall.jpg?w=900&h=-1&s=1"
                                    alt="Hotel Image"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-[200] rounded-br-xl" />
                                <div className="absolute px-[15] h-[32] bg-white bottom-[10] right-[10] rounded-sm shadow-lg flex flex-row justify-center 
                                    hover:bg-[#e62252] hover:border-[#e62252] group transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer"
                                >
                                    <Squares2X2Icon className="w-[16] h-[16] text-black mt-[7] group-hover:text-white" />
                                    <span className="text-black font-normal text-[14px] ml-[6] mt-[6] group-hover:text-white">
                                        See all photos 
                                            <span className="font-light text-gray-400 text-[12px] group-hover:text-white"> ( </span>
                                            8
                                            <span className="font-light text-gray-400 text-[12px] group-hover:text-white"> )</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-row'>

                        <div className="w-[790] px-[20]">
                            <div className='flex flex-col mt-[30]'>
                                <span className='font-bold text-[46px] text-[#002b11]'>
                                    Wayanad District,
                                </span>
                                <span className='font-bold text-[46px] mt-[-5] text-[#002b11]'>
                                India
                                </span>
                            </div>
                            <div className='flex flex-col mt-[30px]'>
                                <span className='font-medium text-[20px] text-black'>
                                    Description
                                </span>
                                <div className='mt-[15px] pr-[20px] text-justify'>
                                    <span
                                        className={`description-detail font-normal text-[16px] text-gray-600 whitespace-pre-wraps}`}
                                        style={{ WebkitFontSmoothing: 'antialiased', lineHeight: '1.6',letterSpacing: '0px',wordSpacing: '0px' }}
                                    >   
                                        Nestled in the verdant hills of the Western Ghats, Wayanad is one of Kerala’s most enchanting districts, known for its unspoiled natural beauty, rich biodiversity, 
                                        and cultural heritage. Situated at an altitude ranging from 700 to 2100 meters above sea level, Wayanad offers a refreshing escape from the heat of the plains and 
                                        is a favorite destination for nature lovers, trekkers, and wildlife enthusiasts alike. Its name is believed to be derived from the words “Vayal Nadu”, meaning the 
                                        “land of paddy fields,” reflecting its long-standing connection with agriculture.<br/><br/>

                                        Wayanad is a land of enchantment, where the lush greenery, waterfalls, and cascading streams create a mesmerizing landscape that beckons visitors to immerse
                                        and spices. Winding roads lined with greenery open into valleys dotted with waterfalls, caves, and serene lakes. The climate is cool and pleasant throughout the 
                                        year, making it a year-round destination. The monsoon season, in particular, paints Wayanad in vibrant shades of green, bringing its waterfalls and streams to 
                                        life.
                                    </span>
                                    <div className='mt-[20px] cursor-pointer'>
                                        <span className='font-normal text-sm text-black underline'>
                                            Show more
                                        </span>
                                    </div>
                                </div>
                            </div>             
                        </div>

                        <div className="w-[400]">
                            
                            <div className="w-full ml-[30] mt-[42] border border-[1px] border-gray-200 rounded-xl px-[20] py-[20]">
                                <div className="flex flex-row">
                                    
                                    <div className="w-[60] h-[60]">
                                        <img 
                                            src="https://raw.githubusercontent.com/metno/weathericons/refs/heads/main/weather/png/heavyrainshowers_night.png"
                                            alt="Weather Icon"
                                            className="w-full h-full object-contain ml-[-2]"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-col px-[15] pt-[9]">
                                            <span className="font-semibold text-[18px] text-gray-800">
                                                Cloudy
                                            </span>
                                            <span className="font-normal text-[13px] text-gray-500 mt-[-1]">
                                                Partly Cloudy
                                            </span>
                                        </div>
                                    </div>

                                    <div className="">
                                        <span className="font-medium text-[42px] text-black">
                                            25°
                                        </span>            
                                    </div>
                                    
                                </div>

                                {/* <div className="flex flex-row justify-between mt-[25]">
                                    <div className="flex flex-col">
                                        <div className="flex flex-row">
                                            <img 
                                                className="w-[23] h-[23]"
                                                src="/images/temperature.svg" 
                                                alt="temperature"
                                            />
                                            <span className="font-medium text-[18px] text-gray-700 ml-[5]">
                                                60<span className="font-normal text-[12px]"> °C</span>
                                            </span>
                                        </div>
                                        <span className="font-normal text-[12px] text-gray-500 text-center">
                                            Temperature
                                        </span>
                                    </div>
                                    <div className="flex flex-col">
                                        <div className="flex flex-row">
                                            <img 
                                                className="w-[23] h-[23]"
                                                src="images/humidity.svg" 
                                                alt="humidity"
                                            />
                                            <span className="font-medium text-[18px] text-gray-700 ml-[5]">
                                                96<span className="font-normal text-[12px]"> %</span>
                                            </span>
                                        </div>
                                        <span className="font-normal text-[12px] text-gray-500 text-center">
                                            Humidity
                                        </span>
                                    </div>
                                    <div className="flex flex-col">
                                        <div className="flex flex-row">
                                            <img 
                                                className="w-[23] h-[23]"
                                                src="/images/wind.svg" 
                                                alt="temperature"
                                            />
                                            <span className="font-medium text-[18px] text-gray-700 ml-[5]">
                                                150<span className="font-normal text-[12px]"> ms</span>
                                            </span>
                                        </div>
                                        <span className="font-normal text-[12px] text-gray-500 text-center">
                                            Wind
                                        </span>
                                    </div>
                                </div> */}

                                <div className="w-full border-t border-gray-100 mt-[25]"></div>

                                <div className="flex flex-row justify-between mt-[15]">
                                    <div className="flex flex-col">
                                        <div className="flex flex-row">
                                            <img 
                                                className="w-[30] h-[30]"
                                                src="https://raw.githubusercontent.com/metno/weathericons/refs/heads/main/weather/png/heavyrainandthunder.png" 
                                                alt="temperature"
                                            />
                                            <span className="font-medium text-[18px] text-gray-700 ml-[5] mt-[4]">
                                                33<span className="font-normal text-[12px]"> °C</span>
                                            </span>
                                        </div>
                                        <span className="font-normal text-[12px] text-gray-500 text-center mt-[4]">
                                            Friday
                                        </span>
                                    </div>
                                    <div className="flex flex-col">
                                        <div className="flex flex-row">
                                            <img 
                                                className="w-[30] h-[30]"
                                                src="https://raw.githubusercontent.com/metno/weathericons/refs/heads/main/weather/png/heavysnowshowers_day.png" 
                                                alt="temperature"
                                            />
                                            <span className="font-medium text-[18px] text-gray-700 ml-[5] mt-[4]">
                                                25<span className="font-normal text-[12px]"> °C</span>
                                            </span>
                                        </div>
                                        <span className="font-normal text-[12px] text-gray-500 text-center mt-[4]">
                                            Saturday
                                        </span>
                                    </div>
                                    <div className="flex flex-col">
                                        <div className="flex flex-row">
                                            <img 
                                                className="w-[30] h-[30]"
                                                src="https://raw.githubusercontent.com/metno/weathericons/refs/heads/main/weather/png/heavysnowshowersandthunder_day.png" 
                                                alt="temperature"
                                            />
                                            <span className="font-medium text-[18px] text-gray-700 ml-[5] mt-[4]">
                                                22<span className="font-normal text-[12px]"> °C</span>
                                            </span>
                                        </div>
                                        <span className="font-normal text-[12px] text-gray-500 text-center mt-[4]">
                                            Sunday
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="w-full ml-[30] mt-[30] border border-[1px] border-gray-200 rounded-xl px-[20] py-[20]">

                                <div className="flex flex-row">
                                    
                                    <div className="w-[220] h-[80]">           
                                        <AQIRadialGauge aqiValue={Number(150) || 0} />
                                    </div>
                                    <div className="ml-[-90] w-[228]">
                                        <div className="flex flex-row justify-between">
                                            
                                            <div className="flex flex-col px-[15] pt-[24]">
                                                <span className="font-semibold text-[18px] text-gray-800">
                                                    Moderate
                                                </span>
                                                <span className="font-normal text-[13px] text-gray-500 mt-[-1]">
                                                    Air Quality
                                                </span>
                                            </div>
                                            
                                            <div className="flex flex-row justify-end pt-[18]">
                                                <span className="font-medium text-[42px] text-black">
                                                    25
                                                </span>
                                                <span className="font-medium text-[12px] text-gray-500">
                                                    AQI
                                                </span>
                                            </div>

                                        </div>
                                    </div>

                                </div>

                                {/* <div className="w-full border-t border-gray-100 mt-[25]"></div>

                                  <div className="flex flex-row justify-between mt-[0]"> 

                                     <div className="flex flex-row justify-between mt-[10]">
                                        <div className="flex flex-col">
                                            <div className="flex flex-row">
                                                <img 
                                                    className="w-[60] h-[60]"
                                                    src="https://airquality.aqi.in/public/sensors-meta-json-v2/sensor-icons/pm25.svg" 
                                                    alt="temperature"
                                                />
                                            </div>
                                            <div className="flex flex-col mt-[-5]">
                                                <span className="font-medium text-[18px] text-gray-700 ml-[5] text-center">
                                                    36<span className="font-normal text-[12px]"> µg/m³</span>
                                                </span>
                                                <span className="font-normal text-[12px] text-gray-500 text-center mt-[4]">
                                                    PM 2.5
                                                </span>
                                            </div>
                                        </div>
                                    </div> 

                                    <div className="flex flex-row justify-between mt-[10]">
                                        <div className="flex flex-col">
                                            <div className="flex flex-row">
                                                <img 
                                                    className="w-[60] h-[60]"
                                                    src="https://airquality.aqi.in/public/sensors-meta-json-v2/sensor-icons/pm10.svg" 
                                                    alt="temperature"
                                                />
                                            </div>
                                            <div className="flex flex-col mt-[-5]">
                                                <span className="font-medium text-[18px] text-gray-700 ml-[5] text-center">
                                                    76<span className="font-normal text-[12px]"> µg/m³</span>
                                                </span>
                                                <span className="font-normal text-[12px] text-gray-500 text-center mt-[4]">
                                                    PM 10
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-row justify-between mt-[10]">
                                        <div className="flex flex-col">
                                            <div className="flex flex-row">
                                                <img 
                                                    className="w-[60] h-[60]"
                                                    src="https://airquality.aqi.in/public/sensors-meta-json-v2/sensor-icons/co.svg" 
                                                    alt="temperature"
                                                />
                                            </div>
                                            <div className="flex flex-col mt-[-5]">
                                                <span className="font-medium text-[18px] text-gray-700 ml-[5] text-center">
                                                    409<span className="font-normal text-[12px]"> ppb</span>
                                                </span>
                                                <span className="font-normal text-[12px] text-gray-500 text-center mt-[4]">
                                                    Carbon
                                                </span>
                                            </div>
                                        </div>
                                    </div>           

                                </div>  */}

                                              
                                
                            </div>

                            <div className="w-full ml-[30] mt-[30] border border-[1px] border-gray-200 rounded-xl px-[20] pb-[25]">

                                {/* <div className="w-full mt-[16] pt-[10] ">
                                    <span className='font-medium text-[20px] text-black'>
                                        Seasonal travel tips
                                    </span>
                                </div>

                                <div className="w-full border-t border-gray-100 mt-[15]"></div> */}

                                <div className="flex flex-row justify-between pt-[30]">
                                    <div className="w-[80] h-[80] bg-gray-100 border border-gray-300 rounded-md justify-center items-center flex flex-row">
                                        <span className="font-semibold text-[26px] text-gray-600 p-[10px]">
                                            JAN
                                        </span>
                                    </div>
                                    <div className="flex-1 px-[20]">
                                        <div className="flex flex-col items-center justify-center mt-[20]">
                                            <div className="flex flex-row">
                                                <img 
                                                    src="https://www.svgrepo.com/show/409876/plane.svg"
                                                    alt="peak season"
                                                    className="w-[16] h-[16] mt-[2]"
                                                />
                                                <span className="font-medium text-[16px] text-gray-800 ml-[5]">
                                                    Peak Season
                                                </span>
                                            </div>
                                            <span className="font-normal text-[13px] text-gray-500">
                                                Most popular time
                                            </span>
                                        </div>
                                        <div className="w-full border-t border-gray-100 mt-[14]"></div>
                                    </div>
                                    <div className="w-[80] h-[80] bg-gray-100 border border-gray-300 rounded-md justify-center items-center flex flex-row">
                                        <span className="font-semibold text-[26px] text-gray-600 p-[10px]">
                                            DEC
                                        </span>
                                    </div>
                                </div>

                                {/* <div className="w-full border-t border-gray-100 mt-[25]"></div> */}

                                <div className="w-full flex flex-col">
                                    <span className="font-medium text-[14px] text-gray-800 mt-[25]">
                                        What to expect : <span className="font-normal text-[14px] text-gray-500 mt-[20]">
                                            Breezy weather, clear skies, and lush greenery.
                                        </span>
                                    </span>
                                    <span className="font-medium text-[14px] text-gray-800 mt-[15]">
                                        Things you will love : <span className="font-normal text-[14px] text-gray-500 mt-[20]">
                                            Pleasant temperatures, vibrant festivals, and a variety of local events.
                                        </span>
                                    </span>
                                </div>

                            </div>
                            

                        </div>

                    </div>

                    <div className="w-full">
  {/* Header */}
  <div className="w-full mt-[70px] px-[20px] flex flex-row justify-between">
    <div className="flex flex-col">
      <span className="text-2xl font-medium text-black">Stay at iconic locations</span>
      <span className="text-base font-normal text-gray-600 mt-[8px]">
        India's Top Iconic Locations And Destinations
      </span>
    </div>
    <div className="flex flex-row items-center gap-x-[5px] cursor-pointer group">
      <span className="text-[14px] font-normal text-gray-800 group-hover:underline group-hover:text-black">
        Show More
      </span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        aria-hidden="true"
        className="w-[25px] h-[25px] text-gray-800 group-hover:text-black"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
        />
      </svg>
    </div>
  </div>

  {/* Locations */}
  <div className="relative overflow-hidden">
    <div
      className="flex flex-row px-[20px] gap-x-[15px]"
      draggable="false"
      style={{ opacity: 1, transform: "none", userSelect: "none", touchAction: "pan-y" }}
    >
      {/* Card Example */}
      <div className="bg-gray-100 border border-gray-200 relative max-w-full overflow-hidden cursor-pointer h-[302px] rounded-2xl flex-1">
        <img
          className="w-full h-full object-cover rounded-2xl"
          alt="Trending location image Fort Kochi"
          src="https://media-cdn.tripadvisor.com/media/photo-s/06/cf/17/e9/view-from-the-hotel.jpg"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent rounded-2xl"></div>
        <div className="absolute inset-0 rounded-2xl flex flex-col items-end justify-end">
          <span className="text-white truncate w-full overflow-hidden whitespace-nowrap text-ellipsis font-medium text-lg px-[10px]">
            Fort Kochi
          </span>
          <span className="text-gray-200 truncate w-full overflow-hidden whitespace-nowrap text-ellipsis font-normal text-sm px-[10px] pb-[10px]">
            Ernakulam . Kerala
          </span>
        </div>
      </div>

      {/* Repeat other cards */}
      <div className="bg-gray-100 border border-gray-200 relative max-w-full overflow-hidden cursor-pointer h-[302px] rounded-2xl flex-1">
        <img
          className="w-full h-full object-cover rounded-2xl"
          alt="Trending location image Silent Valley National Park"
          src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/d3/51/1f/silent-valley-national.jpg?w=1200&h=1200&s=1"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent rounded-2xl"></div>
        <div className="absolute inset-0 rounded-2xl flex flex-col items-end justify-end">
          <span className="text-white truncate w-full overflow-hidden whitespace-nowrap text-ellipsis font-medium text-lg px-[10px]">
            Silent Valley National Park
          </span>
          <span className="text-gray-200 truncate w-full overflow-hidden whitespace-nowrap text-ellipsis font-normal text-sm px-[10px] pb-[10px]">
            Palakkad . Kerala
          </span>
        </div>
      </div>
      <div className="bg-gray-100 border border-gray-200 relative max-w-full overflow-hidden cursor-pointer h-[302px] rounded-2xl flex-1">
        <img
          className="w-full h-full object-cover rounded-2xl"
          alt="Trending location image Silent Valley National Park"
          src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/d3/51/1f/silent-valley-national.jpg?w=1200&h=1200&s=1"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent rounded-2xl"></div>
        <div className="absolute inset-0 rounded-2xl flex flex-col items-end justify-end">
          <span className="text-white truncate w-full overflow-hidden whitespace-nowrap text-ellipsis font-medium text-lg px-[10px]">
            Silent Valley National Park
          </span>
          <span className="text-gray-200 truncate w-full overflow-hidden whitespace-nowrap text-ellipsis font-normal text-sm px-[10px] pb-[10px]">
            Palakkad . Kerala
          </span>
        </div>
      </div>
      <div className="bg-gray-100 border border-gray-200 relative max-w-full overflow-hidden cursor-pointer h-[302px] rounded-2xl flex-1">
        <img
          className="w-full h-full object-cover rounded-2xl"
          alt="Trending location image Silent Valley National Park"
          src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/d3/51/1f/silent-valley-national.jpg?w=1200&h=1200&s=1"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent rounded-2xl"></div>
        <div className="absolute inset-0 rounded-2xl flex flex-col items-end justify-end">
          <span className="text-white truncate w-full overflow-hidden whitespace-nowrap text-ellipsis font-medium text-lg px-[10px]">
            Silent Valley National Park
          </span>
          <span className="text-gray-200 truncate w-full overflow-hidden whitespace-nowrap text-ellipsis font-normal text-sm px-[10px] pb-[10px]">
            Palakkad . Kerala
          </span>
        </div>
      </div>

      {/* Add the remaining 3 cards similarly... */}

    </div>

    {/* Right Arrow */}
    <div className="hidden sm:block absolute right-[0] top-[50%] -translate-y-1/2 z-10">
      <div className="w-[40px] h-[40px] cursor-pointer">
        <div className="bg-white rounded-full border border-gray-700 flex justify-center items-center w-full h-full">
          <img className="w-[25px] h-[25px]" alt="Right arrow" src="/images/arrow_right.png" />
        </div>
      </div>
    </div>
  </div>
</div>
               

                </div>
            </div>
            <GlobalFooter/>
        </>
    );
}