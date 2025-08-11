'use client';

import { MapPinIcon } from "@heroicons/react/24/outline";

export default function LocationLoadProgress() {
    return (
        <div>
            <div className='w-full h-[40] flex flex-row'>
                <div className='w-[30] h-[40]'>
                    <MapPinIcon className="w-[25] h-[25] text-gray-800" />
                </div>
                <div className='flex-1 h-[40]'>
                    <div className='w-[120] h-[20] bg-gray-200 rounded-md animate-pulse'/>
                    <div className='mt-[6] w-[60] h-[15] bg-gray-200 rounded-md animate-pulse'/>
                </div>
                <div className='w-[40] h-[15] pt-[2] bg-gray-200 rounded-md animate-pulse'/>
            </div>
            {Array.from({ length: 5 }).map((_, index) => (
                <div className="pl-[30]" key={index}>
                    {index === 0 && (
                        <div className="flex flex-row h-[15] border-l border-gray-200"></div>
                    )}
                    <div
                        className={`flex flex-row h-[80px] ${
                            index === 5 - 1 ? "" : "border-l border-gray-200"
                        }`}
                    >
                        <div className="w-[20] h-[20]">
                            <img 
                                className="w-[20] h-[20] object-cover opacity-30"
                                src="/images/curved_image.png"
                                alt="Curved Icon"
                            />
                        </div>
                        <div className="w-[60] h-[60] ml-[0] relative">
                            <div className="w-full h-full bg-gray-200 rounded-full animate-pulse" />
                        </div>
                        <div className="flex-1 h-[20] pl-[10] pt-[7] mt-[3]">
                            <div className="w-[120] h-[20] bg-gray-200 rounded-md animate-pulse"/>
                            <div className="mt-[10] w-[120] h-[15] bg-gray-200 rounded-md animate-pulse"/>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}