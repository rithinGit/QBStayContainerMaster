'use client';
import { userSessionData } from "@/dataSets/userSessionDataAtom";
import { ArrowRightStartOnRectangleIcon } from "@heroicons/react/24/outline";
import { useRouter } from 'next/navigation';
import { useAtom } from "jotai";

export default function LogoutManager({setIsUserAccountDropDownOpen}) {
    ////
    const router = useRouter();
    ////
    const [userSessionDataSet, setUserSessionDataSet] = useAtom(userSessionData);
    ////
    const proceedWithUserLogout = () => {
        /////
        setUserSessionDataSet(null);
        setIsUserAccountDropDownOpen(false);
        ////Don't use router.push here, it will cause a flash of the previous page
        router.replace('/home');
        ////
    };
    ////
    return (
        <div
            onClick={() => proceedWithUserLogout()} 
            className='flex flex-row w-full h-[55] items-center justify-left px-[20] group cursor-pointer hover:bg-gray-100'
        >
            <ArrowRightStartOnRectangleIcon className='w-[26] h-[26] text-gray-600 group-hover:text-red-800' />
            <span className='text-[16px] font-normal text-gray-600 ml-[15] mt-[3] group-hover:text-red-800'>
                Sign Out
            </span>
        </div>
    );
}
