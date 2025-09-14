'use client';

export default function ListingPageProgress({ numberOfItems }) {
    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[15] gap-y-[15] mt-[11]">
                {Array.from({ length: numberOfItems }).map((_, index) => (
                    <div className="flex-1 relative max-w-full overflow-hidden border border-gray-200 rounded-2xl" key={index}>
                        <div className="h-[240] bg-gray-200 animate-pulse">
                            <div className="absolute left-[10] w-[30] h-[28] rounded-md flex flex-row items-center justify-center top-[195] bg-gray-300 animate-pulse"></div>
                        </div>
                        <div className="w-full">
                            <div className="px-[8]">
                                <div className="w-full h-[30] mt-[15] bg-gray-200 animate-pulse rounded-md"></div>
                                <div className="w-[80] h-[20] mt-[8] bg-gray-200 animate-pulse rounded-md"></div>
                                <div className="flex flex-row">
                                    <div className="h-[30] flex flex-row gap-x-[4] mt-[13]">
                                        {Array.from({ length: 5 }).map((_, index) => (
                                            <div key={index} className="w-[10] h-[10] bg-gray-200 animate-pulse rounded-full"></div>
                                        ))}
                                    </div>
                                    <div className="flex-1 flex flex-row justify-end ">
                                        <div className="w-[80] h-[20] bg-gray-200 animate-pulse rounded-md"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}