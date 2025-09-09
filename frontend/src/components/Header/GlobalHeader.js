'use client';
import HomeSearchManage from "../Home/HomeSearchManage";
import { useRouter } from 'next/navigation';
import UserAccountHeader from "./UserAccountHeader";


export default function GlobalHeader({viewType}) {
    ////
    const router = useRouter();
    ////
    const navigateToHomePageFromHere = () => {
        ////
        router.push('/');
        ////
    }
    ////
    return (
        <>
            <div className="md:flex md:flex-row w-full md:h-[60] pt-[15] px-[10] md:px-[20]">
                <div className="w-[130] md:w-[188] mt-[0]">
                    <img 
                        onClick={navigateToHomePageFromHere}
                        src="/images/main_logo.svg" 
                        alt="QbStay Main Logo"
                        className="cursor-pointer"
                    />
                </div>
                <div className="flex-1 h-[60] mt-[20] md:mt-[0] md:px-[20]">
                    {viewType === 1 ? (
                        <div className="flex flex-row items-center justify-center gap-x-[40] mt-[16]">
                            <span className="font-medium text-md text-black">Discover</span>
                            <span className="font-medium text-md text-black">Trips</span>
                            <span className="font-medium text-md text-black">Cabs</span>
                        </div>
                    ) : (
                        <HomeSearchManage viewType={2}/>
                    )}
                </div>
                <UserAccountHeader />
            </div>
        </>
    );
}
  