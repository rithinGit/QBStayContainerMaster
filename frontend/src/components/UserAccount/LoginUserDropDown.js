'use client';
import { useEffect, useRef, useState } from 'react';
import '@/styles/SearchHeaderOpenInclude.css';
import { useRouter,usePathname } from 'next/navigation';
import { CreditCardIcon, LifebuoyIcon, ShoppingBagIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import LogoutManager from './LogoutManager';
import CommonToastManageInfo from '../InfoAndError/CommonToastManageInfo';
import { useIsMobile } from "@/helpers/checkMobileOrNot";


export default function LoginUserDropDown({accountDropDownRef,isUserAccountDropDownOpen,setIsUserAccountDropDownOpen}) {
    ////Check is mobile
    const isMobile = useIsMobile();
    ////
    const router = useRouter();
    const pathname = usePathname();
    ////
    const mainContainerRef = useRef();
    ////
    const [dropdownLeftPosition, setDropdownLeftPosition] = useState(0);
    const [dropdownTopPosition, setDropdownTopPosition] = useState(0);
    ////
    const [showInfoToastState, setShowInfoToastState] = useState(false);
    const [theInformationDataSet, setTheInformationDataSet] = useState(null);
    const [currentPathname, setCurrentPathname] = useState(null);
    ////
    const showInformationToastHere = (info , message) => {
        ////
        setTheInformationDataSet({info , message});
        ////Show info toast
        setShowInfoToastState(true);
        // Hide it after 4 seconds
        setTimeout(() => {
            setShowInfoToastState(false);
        }, 4000);
        ////
    };
    ////
    const userClickedOnMyBookingsHere = () => {
        ////
        router.push('/my-booking');
        ////
    };
    ////
    useEffect(() => {
        ////
        if (pathname === '/my-booking') {
            setCurrentPathname(pathname);
        }
        ////
    }, [pathname]);
    ////
    useEffect(() => {
        ////
        if (isUserAccountDropDownOpen) {
            const selector = document.getElementById('userAvatarHolder');
            if (selector) {
                const rect = selector.getBoundingClientRect();
                const top = rect.top + window.scrollY;
                const left = rect.left + window.scrollX;
                //const right = rect.right + window.scrollX;
                ////
                if(top && top > 0) {
                    ////
                    if(useIsMobile){
                        setDropdownTopPosition(top + 46);
                    }else{
                        setDropdownTopPosition(top + 58);
                    }
                    ////
                }
                ////
                if(left && left > 0) {
                    ////
                    if(useIsMobile){
                        setDropdownLeftPosition(left - 210);
                    }else{
                        setDropdownLeftPosition(left - 188);
                    }
                    ////
                }
                ////
            }
            ////
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
        ////
    }, [isUserAccountDropDownOpen]);
    ////
    useEffect(() => {
        ////
        const handleClickOutside = (e) => {
            ////
            const clickedOutSideTrigger = accountDropDownRef.current && !accountDropDownRef.current.contains(e.target);
            const clickedOutSideDropDown = mainContainerRef.current && !mainContainerRef.current.contains(e.target);
            ////
            if (clickedOutSideTrigger && clickedOutSideDropDown) {
                setIsUserAccountDropDownOpen(false);
            }
            ////
        };
        const handleResize = () => {
            setIsUserAccountDropDownOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        window.addEventListener('resize', handleResize);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            window.removeEventListener('resize', handleResize);
        };
        ////
    }, []);
    ////
    return (
        <>
            {dropdownTopPosition && dropdownLeftPosition ? (
                <div
                    ref={mainContainerRef}
                    className="box_contain_shadow w-[250px] fixed top-[80px] bg-white z-50 overflow-hidden py-[5]  
                    border border-gray-100 z-100 rounded-lg"
                    style={{
                        top: dropdownTopPosition || '0px',
                        left: dropdownLeftPosition || '0px'
                    }}
                >
                    <div 
                        onClick={() => showInformationToastHere('info' , 'This feature is not available yet')}
                        className='flex flex-row w-full h-[50] items-center justify-left px-[20] group cursor-pointer hover:bg-gray-100'
                    >
                        <UserCircleIcon className='w-[26] h-[26] text-gray-600 group-hover:text-black' />
                        <span className='text-[16px] font-normal text-gray-600 ml-[15] mt-[3] group-hover:text-black'>
                            User Account
                        </span>
                    </div>
                    <div 
                        onClick={() => showInformationToastHere('info' , 'This feature is not available yet')}
                        className='flex flex-row w-full h-[50] items-center justify-left px-[20] group cursor-pointer hover:bg-gray-100'
                    >
                        <LifebuoyIcon className='w-[26] h-[26] text-gray-600 group-hover:text-black' />
                        <span className='text-[16px] font-normal text-gray-600 ml-[15] mt-[3] group-hover:text-black'>
                            Help Center
                        </span>
                    </div>
                    <div className='w-full border-t border-gray-100 mt-[3] mb-[3]'></div>
                    <div 
                        onClick={() => userClickedOnMyBookingsHere()}
                        className={`flex flex-row w-full h-[50] items-center justify-left px-[20] group cursor-pointer hover:bg-gray-100 
                            ${currentPathname === '/my-booking' ? 'bg-gray-200' : ''}`
                        }
                    >
                        <ShoppingBagIcon className='w-[26] h-[26] text-gray-600 group-hover:text-black' />
                        <span className='text-[16px] font-normal text-gray-600 ml-[15] mt-[3 group-hover:text-black]'>
                            My Bookings
                        </span>
                    </div>
                    <div 
                        onClick={() => showInformationToastHere('info' , 'This feature is not available yet')}
                        className='flex flex-row w-full h-[50] items-center justify-left px-[20] group cursor-pointer hover:bg-gray-100'
                    >
                        <CreditCardIcon className='w-[26] h-[26] text-gray-600 group-hover:text-black' />
                        <span className='text-[16px] font-normal text-gray-600 ml-[15] mt-[3] group-hover:text-black'>
                            Payment Info
                        </span>
                    </div>
                    <div className='w-full border-t border-gray-100 mt-[3] mb-[3]'></div>
                    <LogoutManager 
                        setIsUserAccountDropDownOpen={setIsUserAccountDropDownOpen}
                    />
                </div>
            ) : null}
            {showInfoToastState &&
                <CommonToastManageInfo info={theInformationDataSet.info} message={theInformationDataSet.message} />
            }
        </>
    );
}
