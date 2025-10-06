'use client';
import { ShieldCheckIcon, ShieldExclamationIcon } from "@heroicons/react/24/outline";
import { userSessionData } from "@/dataSets/userSessionDataAtom";
import { use, useEffect, useRef, useState } from "react";
import { useAtom } from "jotai";


export default function ReservePageUserInfo({proceedWithIt, setValidUserInfoData}) {
    ////
    const hasHydratedRef = useRef(false);
    ////
    const [userSessionDataSet, setUserSessionDataSet] = useAtom(userSessionData);
    ////
    const [userFirname, setUserFirname] = useState("");
    const [userLastname, setUserLastname] = useState("");
    const [userEmail, setUserEmail] = useState("");
    const [userPhone, setUserPhone] = useState("");
    ////
    const [userFirnameError, setUserFirnameError] = useState("");
    const [userLastnameError, setUserLastnameError] = useState("");
    const [userEmailError, setUserEmailError] = useState("");
    const [userPhoneError, setUserPhoneError] = useState("");
    ////
    const [firstNameValid, setFirstNameValid] = useState(false);
    const [lastNameValid, setLastNameValid] = useState(false);
    const [emailValid, setEmailValid] = useState(false);
    const [phoneValid, setPhoneValid] = useState(false);
    ////
    const [isValidContactInfo, setIsValidContactInfo] = useState(false);
    ////
    const userUpdatedAnyField = (type, value) => {
        ////
        if(type == 1 || type == -1){
            ////
            if(type == -1){
                value = userFirname;
            }else{
                setUserFirname(value);
            }
            ////
            if(value.length < 3){
                setUserFirnameError("* First name must be at least 3 characters");
                setFirstNameValid(false);
            }else{
                setUserFirnameError("");
                setFirstNameValid(true);
            }
            ////
        }
        ////
        if(type == 2 || type == -1){
            ////
            if(type == -1){
                value = userLastname;
            }else{
                setUserLastname(value);
            }
            ////
            if(value.length < 1){
                setUserLastnameError("* Last name must be at least 1 character");
                setLastNameValid(false);
            }else{
                setUserLastnameError("");
                setLastNameValid(true);
            }
            ////
        }
        ////
        if(type == 3 || type == -1){
            ////
            if(type == -1){
                value = userEmail;
            }else{
                setUserEmail(value);
            }
            ////
            if (value.length < 6) {
                setUserEmailError("* Email must be at least 6 character");
                setEmailValid(false);
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                setEmailValid(false);
                setUserEmailError("* Please enter a valid email address");
            } else {
                setUserEmailError("");
                setEmailValid(true);
            }
            ////
        }
        ////
        if(type == 4 || type == -1){
            ////
            if(type == -1){
                value = userPhone;
            }else{
                if (value.startsWith("0")) {
                    value = value.slice(1);
                }
                setUserPhone(value);
            }
            ////
            if (value.length < 10) {
                setUserPhoneError("* Phone number is required");
                setPhoneValid(false);
            } else if (!/^\d{10}$/.test(value)) {
                setUserPhoneError("* Phone number must be exactly 10 digits");
                setPhoneValid(false);
            } else {
                setUserPhoneError("");
                setPhoneValid(true);
            }
            ////
        }
        ////
    };
    ////
    const workWithLoginUserDataIfFoundValid = () => {
        ////
        if(userSessionDataSet?.theUserData){
            ////
            if (
                userSessionDataSet?.theUserData?.fullName && 
                userSessionDataSet?.theUserData?.fullName.length > 0
            ) {
                ////
                const fullName = userSessionDataSet?.theUserData?.fullName;
                if (typeof fullName === 'string' && fullName.trim().length > 0) {
                    ////
                    const nameParts = fullName.trim().split(/\s+/); // splits by one or more spaces
                    const firstName = nameParts[0];
                    const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';
                    ////
                    setUserFirname(firstName);
                    setUserLastname(lastName);
                    ////
                }
                ////
            }
            ////
            if (
                userSessionDataSet?.theUserData?.emailAddress && 
                userSessionDataSet?.theUserData?.emailAddress.length > 5 && 
                typeof userSessionDataSet?.theUserData?.emailAddress === 'string'
            ) {
                ////
                setUserEmail(userSessionDataSet?.theUserData?.emailAddress);
                ////
            }
            ////
        }
        ////
    };
    ////
    const updateTheGlobalDataSet = () => {
        ////
        if(firstNameValid && lastNameValid && emailValid && phoneValid){
            ////
            setValidUserInfoData(
                {
                    firstName: userFirname,
                    lastName: userLastname,
                    email: userEmail,
                    phone: userPhone
                }
            );
            ////
        }else{
            ////
            setValidUserInfoData(null);
            ////
        }
        ////
    };
    ////
    useEffect(() => {
        ////
        if(proceedWithIt > 0){
            ////
            userUpdatedAnyField(-1,null);
            ////
        }
        ////
    }, [proceedWithIt]);
    ////
    // useEffect(() => {
    //     ////With local store atom
    //     if (!hasHydratedRef.current) {
    //         // Skip first run — this is likely triggered by initial hydration
    //         hasHydratedRef.current = true;
    //         return;
    //     }
    //     ////
    //     workWithLoginUserDataIfFoundValid();
    //     ////
    // }, [userSessionDataSet])
    useEffect(() => {
        // Skip SSR render and wait until browser has loaded localStorage
        if (typeof window === 'undefined') return;
        // Wait for Jotai's atomWithStorage to sync value from localStorage
        const timer = setTimeout(() => {
            if (Object.keys(userSessionDataSet || {}).length > 0) {
            workWithLoginUserDataIfFoundValid();
            }
        }, 50); // short delay for hydration
        ////
        return () => clearTimeout(timer);
        ////
    }, [userSessionDataSet]);
    ////
    useEffect(() => {
        ////
        //if(proceedWithIt > 0){
            ////
            userUpdatedAnyField(-1,null);
            ////
        //}
        ////
    }, [userFirname, userLastname, userEmail, userPhone]);
    ////
    useEffect(() => {
        ////
        setIsValidContactInfo(firstNameValid && lastNameValid && emailValid && phoneValid);
        ////
        updateTheGlobalDataSet();
        ////
    }, [firstNameValid, lastNameValid, emailValid, phoneValid]);
    ////
    return (
        <>
            <div className="md:px-[0] px-[10] md:pb-[0] pb-[40]">
                <div className="w-full md:mt-[40] mt-[30]" id="UserInfoHold">
                    <span className='font-medium text-[20px] text-gray-700'>
                        Your info
                    </span>
                </div>
                <div className="md:flex flex-row mt-[20] gap-x-[30]">
                    <div className="md:w-[50%]">
                        <div className="flex flex-col">
                            <div className="w-full">
                                <span className='lable-style font-medium'>
                                    FIRST NAME
                                </span>
                            </div>
                            <div className="w-full md:mt-[0] mt-[-6]">
                                <input 
                                    value={userFirname}
                                    onChange={(e) => userUpdatedAnyField(1,e.target.value)}
                                    type="text" 
                                    placeholder="Enter your first name" 
                                    className="input-box-style font-normal"
                                />
                                {userFirnameError ? (
                                    <div className="mt-[5px] h-[40px]">
                                        <span className="text-[12px] font-normal text-red-400">
                                            {userFirnameError}
                                        </span>
                                    </div>
                                ) : (
                                    <div className="md:mt-[5px] md:h-[20px]"></div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="md:w-[50%] mt-[10] md:mt-[0]">
                        <div className="w-full">
                            <span className='lable-style font-medium'>
                                LAST NAME
                            </span>
                        </div>
                        <div className="w-full md:mt-[0] mt-[-6]">
                            <input 
                                value={userLastname}
                                onChange={(e) => userUpdatedAnyField(2,e.target.value)}
                                type="text" 
                                placeholder="Enter your last name" 
                                className="input-box-style font-normal"
                            />
                            {userLastnameError ? (
                                <div className="mt-[5px] h-[40px]">
                                    <span className="text-[12px] font-normal text-red-400">
                                        {userLastnameError}
                                    </span>
                                </div>
                            ) : (
                                <div className="md:mt-[5px] md:h-[20px]"></div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="md:flex flex-row gap-x-[30]">
                    <div className="md:w-[50%] mt-[10] md:mt-[0]">
                        <div className="flex flex-col">
                            <div className="w-full">
                                <span className='lable-style font-medium'>
                                    EMAIL ADDRRESS
                                </span>
                            </div>
                            <div className="w-full md:mt-[0] mt-[-6]">
                                <input 
                                    value={userEmail}
                                    onChange={(e) => userUpdatedAnyField(3,e.target.value)}
                                    type="text"
                                    placeholder="Enter your email address" 
                                    className="input-box-style font-normal"
                                />
                                {userEmailError ? (
                                    <div className="mt-[5px] h-[20px]">
                                        <span className="text-[12px] font-normal text-red-400">
                                            {userEmailError}
                                        </span>
                                    </div>
                                ) : (
                                    <div className="md:mt-[5px] md:h-[2px]"></div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="md:w-[50%] mt-[10] md:mt-[0]">
                        <div className="w-full">
                            <span className='lable-style font-medium'>
                                PHONE NUMBER
                            </span>
                        </div>
                        <div className="w-full relative md:mt-[0] mt-[-6]">
                            <div className="absolute left-[3] top-[18] w-[50] h-[44] bg-gray-50 rounded-l-md flex flex-row items-center justify-center">
                                <img 
                                    src="/images/india_icon.png"
                                    alt="India icon"
                                    className="w-[30] h-[30]"
                                />
                            </div>
                            <input 
                                value={userPhone}
                                onChange={(e) => userUpdatedAnyField(4,e.target.value)}
                                type="text" 
                                placeholder="Enter your phone number" 
                                className="input-box-style font-normal phone_input"
                            />
                            {userPhoneError ? (
                                <div className="mt-[5px] h-[20px]">
                                    <span className="text-[12px] font-normal text-red-400">
                                        {userPhoneError}
                                    </span>
                                </div>
                            ) : (
                                <></>
                            )}
                        </div>
                    </div>
                </div>
                <div className="flex flex-row w-full mt-[0] gap-x-[30]">
                    {!isValidContactInfo ? (
                        <div className="bg-[#fff4e5] rounded-md mt-6 py-[10] px-[15] items-center justify-center flex flex-row">
                            <ShieldExclamationIcon className="w-[20] h-[20] text-gray-600" />
                            <span className="ml-[8] text-[14px] font-normal text-gray-600">
                                A primary contact is required to complete the booking.
                            </span>
                        </div>
                    ) : (
                        <div className="bg-[#e5ffeb] rounded-md mt-6 py-[10] px-[15] items-center justify-center flex flex-row">
                            <ShieldCheckIcon className="w-[20] h-[20] text-gray-600" />
                            <span className="ml-[8] text-[14px] font-normal text-gray-600">
                                Only useful updates. No spam, guaranteed.
                            </span>
                        </div>
                    )}
                </div>
            </div>
            <div className="md:hidden block w-full h-[6] bg-gray-100"></div>
        </>
    );
}