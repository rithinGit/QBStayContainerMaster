'use client';

export default function MainFilterProgress() {
    return (
        <>
            <div className="border-b-1 border-gray-100 pb-[30]">
                <div className="flex flex-row mt-[20] justify-between">
                    <div>
                        <span className="text-[16px] font-medium text-gray-600">
                            ROOM TYPES
                        </span>
                    </div>
                </div>
                <div className="flex flex-row flex-wrap gap-x-[10] gap-y-[10] mt-[12]">
                    <div className="flex flex-wrap w-full overflow-hidden gap-y-[10px] gap-x-[10px]">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="flex flex-col rounded-md border border-gray-200 px-[8px] py-[5px] animate-pulse"
                                style={{ width: 'calc(33.333% - 7px)' }} // 3 items per row accounting for gap
                            >
                                <div className="w-[96%] h-[18px] mt-[3px] bg-gray-200 rounded-sm" />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mt-[12]">
                    <span className="text-[13px] font-normal text-black underline">
                        Show More
                    </span>
                </div>
            </div>
            <div className="border-b-1 border-gray-100 pb-[30]">
                <div className="flex flex-row mt-[20] justify-between">
                    <div>
                        <span className="text-[16px] font-medium text-gray-600">
                            PRICE RANGE
                        </span>
                    </div>
                    <div className="">
                    </div>
                </div>
                <div className="mt-[12]">
                    <div className="w-full h-[90] mt-[15] flex flex-row items-end gap-x-[2]">
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[5]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[25]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[35]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[25]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[60]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[50]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[80]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[70]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[25]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[50]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[50]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[80]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[70]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[25]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[60]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[40]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[90]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[80]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[75]"></div>
                        <div className="flex-1 bg-gray-200 animate-pulse round-t-sm h-[5]"></div>
                    </div>
                    <div className="flex flex-row justify-between mt-[20]">
                        <div className="flex-1 h-[50] border-1 border-gray-200 rounded-md">
                            <div className="px-[10] mt-[0]">
                                <span className="text-[12px] font-light text-gray-400">
                                    Min
                                </span>
                            </div>
                            <div className="px-[10] mt-[-3] flex flex-row justify-start">
                                <div className="h-[18] mt-[4] rounded-sm bg-gray-200 w-[90%] animate-pulse"></div>
                            </div>
                        </div>
                        <div className="w-[60] h-[50] flex flex-row justify-center items-center">
                            <div className="w-[30] border-t-1 border-gray-100"></div>
                        </div>
                        <div className="flex-1 h-[50] border-1 border-gray-200 rounded-md">
                            <div className="px-[10] mt-[4] flex flex-row justify-end">
                                <span className="text-[12px] font-light text-gray-400">
                                    Min
                                </span>
                            </div>
                            <div className="px-[10] mt-[-3] flex flex-row justify-end">
                                <div className="h-[18] mt-[4] rounded-sm bg-gray-200 w-[90%] animate-pulse"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="border-b-1 border-gray-100 pb-[30]">
                <div className="flex flex-row mt-[20] justify-between">
                    <div>
                        <span className="text-[16px] font-medium text-gray-600">
                            STAR RATING
                        </span>
                    </div>
                    <div className="">
                    </div>
                </div>
                <div className="flex flex-row gap-x-[5] mt-[16]">
                    {Array.from({ length: 5 }).map((_, index) => (
                        <div className="flex-1 h-[40] rounded-md border-1 border-gray-200 flex flex-row justify-center items-center" key={index}>
                            <div className="w-[80%] h-[24] mt-[0] bg-gray-200 rounded-sm animate-pulse"></div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="pb-[30]">
                <div className="flex flex-row mt-[20] justify-between">
                    <div>
                        <span className="text-[16px] font-medium text-gray-600">
                            ROOM FEATURES
                        </span>
                    </div>
                </div>
                <div className="flex flex-row flex-wrap gap-x-[10] gap-y-[10] mt-[12]">
                    <div className="flex flex-wrap w-full overflow-hidden gap-y-[10px] gap-x-[10px]">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="flex flex-col rounded-md border border-gray-200 px-[8px] py-[5px] animate-pulse"
                                style={{ width: 'calc(33.333% - 7px)' }} // 3 items per row accounting for gap
                            >
                                <div className="w-[96%] h-[18px] mt-[3px] bg-gray-200 rounded-sm" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}