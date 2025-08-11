import HomeSliderIntraction from "@/components/Home/HomeIntractions/HomeSliderIntraction";

export default function HomeSliderContent({sliderContent}) {
    return (
        <>
            {/* SSR */}
            <div className="px-[20]">
                <div className="w-full h-[500] bg-gray-100 rounded-2xl mt-[60]" id="homeSliderSSR">
                    <img 
                        className="w-full h-full rounded-2xl object-cover"
                        src={sliderContent?.[0]?.imageLocation}
                        alt="Slider Image"
                    />
                </div>
                {/* CSR */}
                <HomeSliderIntraction sliderContent={sliderContent} />
            </div>
        </>
    );
}