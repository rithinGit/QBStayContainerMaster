'use client';

export default function ListingPageDynamicHeaderOne() {
    return (
        <>
            <div className="w-full hidden md:block">
                <div className="flex flex-row">
                    <div className="flex-1 mt-[5]">
                        <span className="text-[25px] font-semibold text-gray-800">
                            Kerala Free classifieds - Resorts
                        </span>
                    </div>
                </div>
                <div className="w-full mt-[2] border-b-1 border-gray-100"></div>
            </div>
        </>
    );
}