'use client';
import { useState } from "react";
import { HeartIcon } from "@heroicons/react/24/outline";
import CommonToastManageInfo from "../InfoAndError/CommonToastManageInfo";

export default function DetailPageMakeItemLove() {
    ////
    const [showErrorToastState, setShowErrorToastState] = useState(false);
    ////
    const userClieckedLoveThisAdHere = () => {
        ////Show error toast
        setShowErrorToastState(true);
        // Hide it after 4 seconds
        setTimeout(() => {
            setShowErrorToastState(false);
        }, 4000);
        ////
    }
    ////
    return (
        <>
            <div 
                onClick={() => userClieckedLoveThisAdHere()}
                className='w-[40] h-[40] md:bg-gray-100 bg-gray-200 rounded-full flex flex-row items-center justify-center mr-[15]
                hover:bg-[#e62252] hover:border-[#e62252] group transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer'
            >
                <HeartIcon className="w-[20] h-[20] text-gray-800 group-hover:text-white" />
            </div>
            {showErrorToastState && 
                <CommonToastManageInfo info="Sorry" message="This feature is under development" />
            }
        </>
    );
}