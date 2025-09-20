'use client';
import { XMarkIcon } from "@heroicons/react/24/solid";
import { useEffect, useRef, useState } from "react";
import GoogleLoginManager from "./GoogleLoginManager";
import FacebookLoginManager from "./FacebookLoginManager";

export default function LoginOrRegisterWindow({isLoginOrRegisterOn,setLoginOrRegisterOn}) {
    ////
    const theLoginRegisterWindowRef = useRef();
    ////
    const [isRegisterOrLoginWindow, setIsRegisterOrLoginWindow] = useState(1);
    ////
    const closeThisLoginRegisterWindow = () => {
        setLoginOrRegisterOn(false);
    }
    ////
    const changeRegisterLoginWindow = (state) => {
        setIsRegisterOrLoginWindow(state);
    }
    ////
    useEffect(() => {
        ////
        const handleClickOutside = (e) => {
            ////
            const clickedOutsideTrigger = theLoginRegisterWindowRef.current && !theLoginRegisterWindowRef.current.contains(e.target);
            ////
            if (clickedOutsideTrigger) {
                setLoginOrRegisterOn(false);
            }
            ////
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
        ////
    }, []);
    ////Disable body scroll only when dropdown is open
    useEffect(() => {
        if (isLoginOrRegisterOn) {
            ////When home scroll when selected item to top
            document.body.style.overflow = "hidden";
            /////
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isLoginOrRegisterOn]);
    ////
    return (
        <>
            {isLoginOrRegisterOn && (
                <div className="fixed top-0 left-0 w-full h-full z-[100]">
                    <div className="absolute top-0 left-0 w-full h-full bg-black opacity-80 pointer-events-none"></div>
                    <div className="relative flex items-center justify-center w-full h-full px-[5] md:px-[0]">
                        <div 
                            ref={theLoginRegisterWindowRef}
                            className="w-[900] h-[600] bg-white rounded-lg flex flex-row"
                        >
                            <div className="w-full md:w-[500] h-full flex flex-col items-center justify-center">
                                <div className="w-full h-[50]">
                                    <img
                                        src="/images/main_logo.svg"
                                        alt="Logo"
                                        className="w-[200] h-[40] mx-auto mt-4"
                                    />
                                </div>
                                <div className="w-full text-center mt-[80] flex flex-col items-center">
                                    <span className="text-[26px] font-medium text-gray-800">
                                        {isRegisterOrLoginWindow === 1 ? 
                                            'Welcome Back' : 
                                            'Start Your Journey'
                                        }
                                    </span>
                                    <span className="text-[13px] font-normal text-gray-400 mt-[3]">
                                        {isRegisterOrLoginWindow === 1 ? 
                                            'Your journey with QBStay continues.' : 
                                            'Find, book, and enjoy — it all begins here.'
                                        }
                                    </span>
                                </div>
                                <div className="w-[340] h-[60] mt-[25] rounded-xl bg-gray-100 border border-gray-100 flex flex-row items-center justify-between px-[4] py-[4]">
                                    <div 
                                        onClick={() => changeRegisterLoginWindow(1)}
                                        className={`w-[50%] h-full rounded-xl flex flex-row items-center justify-center cursor-pointer  ${
                                            isRegisterOrLoginWindow === 1 ? 'bg-white' : ''
                                        }`}
                                    >
                                        <span className="text-[14px] font-normal text-gray-800">
                                            Sign In
                                        </span>
                                    </div>
                                    <div 
                                        onClick={() => changeRegisterLoginWindow(2)}
                                        className={`w-[50%] h-full rounded-xl flex flex-row items-center justify-center cursor-pointer  ${
                                            isRegisterOrLoginWindow === 2 ? 'bg-white' : ''
                                        }`}
                                    >
                                        <span className="text-[14px] font-normal text-gray-800">
                                            Sign Up
                                        </span>
                                    </div>
                                </div>
                                <div className="w-full flex flex-col items-center mt-[30]">
                                    <GoogleLoginManager 
                                        isRegisterOrLoginWindow={isRegisterOrLoginWindow}
                                    />
                                </div>
                                <div className="w-full flex flex-col items-center mt-[20]">
                                    <FacebookLoginManager 
                                        isRegisterOrLoginWindow={isRegisterOrLoginWindow}
                                    />
                                </div>
                                <div className="w-full flex flex-col items-center justify-center mt-[90] pb-[20]">
                                    <span className="text-[13px] font-normal text-gray-500">
                                        By creating an account, you agree to QBstay
                                    </span>
                                    <div className="flex flex-row items-center mt-[2]">
                                        <span className="text-[14px] font-normal text-[#e62252]">
                                            Terms and Service
                                        </span>
                                        <span className="text-[13px] font-normal text-gray-500 px-[5]">
                                            and
                                        </span>
                                        <span className="text-[14px] font-normal text-[#e62252]">
                                            Privacy Policy
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="hidden md:block w-[400] h-full relative">
                                <img
                                    src="/images/bg_login.png"
                                    alt="Login or Register"
                                    className="w-full h-full object-cover rounded-r-lg"
                                />
                                <div 
                                    onClick={() => closeThisLoginRegisterWindow()}
                                    className="w-[40] h-[40] bg-gray-300 border border-gray-300 absolute top-[15] right-[15] rounded-full 
                                    flex flex-row items-center justify-center hover:bg-[#e62252] hover:border-[#e62252] group transition-transform 
                                    duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer"
                                >
                                    <XMarkIcon className="w-[25] h-[25] text-gray-800 group-hover:text-white" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
  }
  