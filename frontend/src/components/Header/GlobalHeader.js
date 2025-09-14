'use client';
import HomeSearchManage from "../Home/HomeSearchManage";
import { useRouter } from 'next/navigation';
import UserAccountHeader from "./UserAccountHeader";
import { useIsMobile } from "@/helpers/checkMobileOrNot";


export default function GlobalHeader({viewType}) {
    ////Check is mobile
    const isMobile = useIsMobile();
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
            {!isMobile && (
                <div className="flex flex-row w-full h-[60] pt-[15] px-[20]">
                    <div className="w-[188] mt-[0]">
                        <img 
                            onClick={navigateToHomePageFromHere}
                            src="/images/main_logo.svg" 
                            alt="QbStay Main Logo"
                            className="cursor-pointer"
                        />
                    </div>
                    <div className="flex-1 h-[60] mt-[0] px-[20]">
                        <HomeSearchManage viewType={2}/>
                    </div>
                    <UserAccountHeader/>
                </div>
            )}
            {isMobile && (
                <>
                    <div className="flex flex-row w-full mt-[15] px-[10] justify-between overflow-hidden h-[41]">
                        <div className="w-[139] mt-[0]">
                            <img 
                                onClick={navigateToHomePageFromHere}
                                src="/images/main_logo.svg" 
                                alt="QbStay Main Logo"
                                className="cursor-pointer"
                            />
                        </div>
                        <UserAccountHeader/>
                    </div>
                    <div className="flex-1 h-[60] mt-[25] px-[10]">
                        <HomeSearchManage viewType={2}/>
                    </div>
                </>
            )}
        </>
    );
}
  















// {viewType === 1 ? (
//     <div className="flex flex-row items-center justify-center gap-x-[40] mt-[16]">
//         <span className="font-medium text-md text-black">Discover</span>
//         <span className="font-medium text-md text-black">Trips</span>
//         <span className="font-medium text-md text-black">Cabs</span>
//     </div>
// ) : (
// )}