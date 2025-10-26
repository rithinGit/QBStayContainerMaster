'use client';
import { useEffect, useRef, useState } from "react";
import LoginOrRegisterWindow from "../LoginRegister/LoginOrRegisterWindow";
import CommonToastManageInfo from "../InfoAndError/CommonToastManageInfo";
import { userSessionData } from "@/dataSets/userSessionDataAtom";
import { useAtom } from "jotai";
import LoginUserDropDown from "../UserAccount/LoginUserDropDown";
import GlobalQbilaHolder from "./GlobalQbilaHolder";
import { useIsMobile } from "@/helpers/checkMobileOrNot";


export default function UserAccountHeader() {
    ////Check is mobile
    const isMobile = useIsMobile();
    //const hasHydratedRef = useRef(false);
    const accountDropDownRef = useRef(null);
    ////
    const [isMounted, setIsMounted] = useState(false);
    ////
    const [userSessionDataSet, setUserSessionDataSet] = useAtom(userSessionData);
    ////
    const [showErrorToastState, setShowErrorToastState] = useState(false);
    const [isLoginOrRegisterOn, setLoginOrRegisterOn] = useState(false);
    const [isInLoginActiveSession, setIsInLoginActiveSession] = useState(null);
    const [isUserAccountDropDownOpen, setIsUserAccountDropDownOpen] = useState(false);
    ////
    const userClickedNotification = () => {
        ////Show error toast
        setShowErrorToastState(true);
        // Hide it after 4 seconds
        setTimeout(() => {
            setShowErrorToastState(false);
        }, 4000);
        ////
    }
    ////
    const returnUserAvatarFromStorage = () => {
        ////
        if(
            userSessionDataSet?.theUserData && 
            userSessionDataSet?.theUserData?.avatarUrl && 
            userSessionDataSet?.theUserData?.avatarUrl.length > 0
        ){
            return  userSessionDataSet?.theUserData?.avatarUrl;
        }else{
            return '/images/no_user.jpg';
        }
        ////
    }
    ////
    const userClickedAccountInfoDropDown = () => {
        ////
        if(!isUserAccountDropDownOpen){
            setIsUserAccountDropDownOpen(true);
        }else{
            setIsUserAccountDropDownOpen(false);
        }
        ////
    }
    ////
    // useEffect(() => {
    //     ////With local store atom
    //     if (!hasHydratedRef.current) {
    //         // Skip first run — this is likely triggered by initial hydration
    //         hasHydratedRef.current = true;
    //         return;
    //     }
    //     ////
    //     if(
    //         userSessionDataSet?.refreshToken && 
    //         userSessionDataSet?.refreshToken.length > 0
    //     ){
    //         ////
    //         setIsInLoginActiveSession(true);
    //         ////Also do when logging in
    //         if(isLoginOrRegisterOn){
    //             setLoginOrRegisterOn(false);
    //         }
    //         ////
    //     }else{
    //         setIsInLoginActiveSession(false);
    //     }
    //     ////
    // }, [userSessionDataSet])
    // ✅ Make sure the component waits for client-side hydration
    useEffect(() => {
        setIsMounted(true);
    }, []);
    ////
    useEffect(() => {
        ////
        if (!isMounted) return; // Don’t run until client hydration is complete
        ////
        if (userSessionDataSet?.refreshToken?.length > 0) {
            setIsInLoginActiveSession(true);
        if (isLoginOrRegisterOn) setLoginOrRegisterOn(false);
        } else {
            setIsInLoginActiveSession(false);
        }
        ////
    }, [isMounted, userSessionDataSet]);

    if (!isMounted) return null; // Optional: prevent flicker on SSR
    ////
    return (
        <>
            <div className="flex flex-row justify-end">
                <GlobalQbilaHolder />
                {isInLoginActiveSession && userSessionDataSet && (
                        <>
                            {/* <div 
                                onClick={() => userClickedNotification()}
                                className="w-[40] h-[40] mr-[22] items-center justify-center flex flex-row cursor-pointer"
                            >
                                <BellAlertIcon className="w-[25] h-[25] text-gray-600" />
                            </div> */}
                            <div className="w-[5] h-[22] md:h-[34] mr-[6] md:mr-[10] mt-[10] md:mt-[9] border-r border-gray-200"></div>
                            <div className="w-[40] h-[40] mr-[5] items-center justify-center flex flex-row pt-[5] md:pt-[0] md:mt-[7]">
                                <span className="font-medium">Hi,</span>
                            </div>
                            <div 
                                ref={accountDropDownRef}
                                onClick={() => userClickedAccountInfoDropDown()}
                                id="userAvatarHolder"
                                className="w-[40] h-[40] md:w-[54] md:h-[54] cursor-pointer border border-gray-100 rounded-full"
                            >
                                <img
                                    className="w-full h-full rounded-full"
                                    src={returnUserAvatarFromStorage()}
                                    alt="User Avatar Icon"
                                    referrerPolicy="no-referrer"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = '/images/no_user.jpg';
                                    }}
                                />
                            </div>
                    </>
                )}
                {!isInLoginActiveSession && (
                    <>
                        <div className="hidden md:flex flex-row justify-end">
                            <div 
                                onClick={() => setLoginOrRegisterOn(true)}
                                className='hidden md:flex w-[90] h-[42] mt-[6] bg-[#e62252] rounded-full flex-row items-center justify-center
                                transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer md:ml-[30]'
                            >
                                <span className='font-medium md:text-[13px] text-white'>
                                    Sign In
                                </span>
                            </div>  
                        </div>
                        <div 
                            className="flex md:hidden flex-row justify-end" 
                            onClick={() => setLoginOrRegisterOn(true)}
                        >
                            <div className="w-[8] h-[22] mr-[0] mt-[10] border-r border-gray-300"></div>
                            <div 
                                onClick={() => setLoginOrRegisterOn(true)}
                                className='flex w-[63] h-[42] mt-[0] rounded-full flex-row items-center justify-end
                                transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer md:ml-[30]'
                            >
                                <span className='font-medium text-[16px] text-black'>
                                    Login
                                </span>
                            </div>  
                        </div>
                    </>    
                )}
            </div>
            {showErrorToastState && 
                <CommonToastManageInfo info="Sorry" message="This feature is under development" />
            }
            {isLoginOrRegisterOn &&
                <LoginOrRegisterWindow 
                    isLoginOrRegisterOn={isLoginOrRegisterOn}
                    setLoginOrRegisterOn={setLoginOrRegisterOn}
                />
            }
            {isUserAccountDropDownOpen &&
                <LoginUserDropDown 
                    accountDropDownRef={accountDropDownRef}
                    isUserAccountDropDownOpen={isUserAccountDropDownOpen}
                    setIsUserAccountDropDownOpen={setIsUserAccountDropDownOpen}
                    isMobile={isMobile}
                />
            }
        </>
    );
}