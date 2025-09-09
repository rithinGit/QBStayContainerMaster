'use client';
import { ArrowLongRightIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';

export default function HomeShowMoreCommon() {
    ////States and constants
    const router = useRouter();
    ////
    const redirectToListingPage = () => {
        ////
        router.push('/listing');
        ////
    }
    ////
    return (
        <div 
            onClick={() => redirectToListingPage()}
            className="hidden md:flex flex-row items-center gap-x-[5] cursor-pointer group"
        >
            <span className="text-[14px] font-normal text-gray-800 group-hover:underline group-hover:text-black">
                Show More
            </span>
            <ArrowLongRightIcon className="w-[25] h-[25] text-gray-800 group-hover:text-black" />
        </div>
    );
}
