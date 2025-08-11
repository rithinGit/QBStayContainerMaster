import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

export default function HomePageTabSelect() {
    return (
        <>
            {/* <div className="flex flex-row justify-center items-center">
                <div className="h-[10] w-[40] bg-blue-100"></div>
                <div className="h-[10] w-[40] bg-red-100"></div>
                <div className="h-[10] w-[40] bg-green-100"></div>
                <div className="h-[10] w-[40] bg-yellow-100"></div>
                <div className="h-[10] w-[40] bg-gray-100"></div>
            </div> */}
            <div className="flex flex-row justify-center items-center mt-[50] gap-x-[40]">
                <div className="h-[30]">
                    <div className="flex flex-row items-center justify-center">
                        <MagnifyingGlassIcon className="w-[20] h-[20] text-gray-800" />
                        <span className="pl-2 text-lg font-medium pr-1">
                            Search All
                        </span>
                    </div>
                    <div className="border-b-2 border-[#f93f6c] pt-[4]"></div>
                </div>
                <div className="h-[30]">
                    <div className="flex flex-row items-center justify-center">
                        <img 
                            className="w-[20] h-[20]"
                            src="/images/suitcase.png"
                            alt="Search Icon"
                        />
                        <span className="pl-2 text-lg font-medium pr-1">
                            Packages
                        </span>
                    </div>
                </div>
                <div className="h-[30]">
                    <div className="flex flex-row items-center justify-center">
                        <img 
                            className="w-[23] h-[23]"
                            src="/images/breakfast_icon.png"
                            alt="Search Icon"
                        />
                        <span className="pl-2 text-lg font-medium pr-1">
                            Resturants
                        </span>
                    </div>
                </div>
                <div className="h-[30]">
                    <div className="flex flex-row items-center justify-center">
                        <img 
                            className="w-[20] h-[20]"
                            src="/images/car.png"
                            alt="Search Icon"
                        />
                        <span className="pl-2 text-lg font-medium pr-1">
                            Cabs
                        </span>
                    </div>
                </div>
                <div className="h-[30]">
                    <div className="flex flex-row items-center justify-center">
                        <img 
                            className="w-[20] h-[20]"
                            src="/images/vacation.png"
                            alt="Search Icon"
                        />
                        <span className="pl-2 text-lg font-medium pr-1">
                            Vacations
                        </span>
                    </div>
                </div>
            </div>
        </>
    );
}