'use client';
import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import '@/styles/SearchHeaderOpenInclude.css';
import { useEffect, useState } from "react";
import CommonToastManageInfo from "../InfoAndError/CommonToastManageInfo";
import { currentGuestsDataAtom } from "@/dataSets/currentGuestsDataAtom";
import { useAtom } from "jotai";

export default function GuestPeopleSelection({ dropdownRefGuest, triggerRef, isOpen, setIsOpen, viewType, theOpenBoxWidth, theOpenBoxLeft }) {
    ////Constants and states
    const [showInfoToastState, setShowInfoToastState] = useState(false);
    const [theInformationDataSet, setTheInformationDataSet] = useState(null);
    ////List items
    const guestItems = [
        { key: 'rooms', title: 'Rooms', subtitle: 'No of rooms' },
        { key: 'adults', title: 'Adults', subtitle: 'Ages 13 or above' },
        { key: 'children', title: 'Children', subtitle: 'Ages 2-12' },
        { key: 'infants', title: 'Infants', subtitle: 'Under 2' },
        { key: 'pets', title: 'Pets', subtitle: 'Bringing a service animal?', underline: true },
    ];
    ////Data set
    const [selectedUserList, setSelectedUserList] = useAtom(currentGuestsDataAtom);
    ////When selection
    const updateUserList = (type, increment = true) => {
        ////
        setSelectedUserList((prev) => {
            ////
            const updated = { ...prev };
            const current = updated[type];
            // Reset all if rooms is decremented from 1
            if (type === 'rooms' && !increment && current === 1) {
                return { rooms: 0, adults: 0, children: 0, infants: 0, pets: 0 };
            }
            // Handle adults logic with room dependency
            if (type === 'adults') {
                if (increment) {
                    updated.adults = current + 1;
                    if (prev.rooms < 1) {
                        updated.rooms = 1;
                    }
                } else {
                    if (current > 0) {
                        updated.adults = current - 1;
                        if (updated.adults < 1 && updated.rooms > 0) {
                            updated.rooms = 0;
                            updated.children = 0;
                            updated.infants = 0;
                            updated.pets = 0;
                        }
                    }
                }
                return updated;
            }
            // Prevent adding others if no adult
            if (type !== 'adults' && type !== 'rooms' && updated.adults === 0 && increment) {
                // errorFromSelection?.('Please add at least one adult first');
                showInformationToastHere('Info', 'Please add at least one adult first');
                ////
                return prev;
            }
            // Default increment/decrement
            if (increment) {
                updated[type] = current + 1;
            } else if (current > 0) {
                updated[type] = current - 1;
            }
            ////
            return updated;
        });
        ////
    };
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
    const userClickedClearGuestsHere = () => {
        ////
        setSelectedUserList({
            rooms: 0,
            adults: 0,
            children: 0,
            infants: 0,
            pets: 0,
        });
        ////
    };
    ////
    const userClickedCloseHere = () => {
        ////
        setIsOpen(false);
        ////
    };
    ////
    useEffect(() => {
        // Run only if atom is hydrated and contains selectedAttributes
        if (
            typeof window !== 'guestsSelected' &&
            localStorage.getItem('guestsSelected') !== null
        ) {
            const guestData = JSON.parse(localStorage.getItem('guestsSelected'));
            if (guestData?.rooms) {
                setSelectedUserList(JSON.parse(localStorage.getItem('guestsSelected')));
            }else{
                setSelectedUserList({
                    rooms: 0,
                    adults: 0,
                    children: 0,
                    infants: 0,
                    pets: 0,
                });
            }
        }
        // run only on first mount
    }, []);
    ////
    useEffect(() => {
        ////
        if (selectedUserList.rooms > 0 && selectedUserList.adults === 0) {
            ////
            setSelectedUserList(prev => ({ ...prev, adults: 1 }));
            ////
        }
        ////
    }, [selectedUserList.rooms]);
    ////
    return (
        <>
            <div
                ref={dropdownRefGuest}
                className={`absolute left-0 mt-2 bg-white rounded-3xl shadow-lg overflow-hidden transition-all duration-300 origin-top border border-gray-100 z-100 box_contain_shadow 
                ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
                style={{
                    height: isOpen ? 'auto' : '0px',
                    width: viewType === 1 
                        ? '456px' 
                        : theOpenBoxWidth || 'auto',
                    left: viewType === 1 
                        ? '955px' 
                        : theOpenBoxLeft || '0px',
                }}
            >
                <div className="px-[15] pt-[10] pb-[0]">
                    <div className="">
                        {guestItems.map((item, index) => (
                            <div
                                key={item?.key}
                                className={`${index !== 0 ? 'mt-[2px]' : ''} px-[20px]`}
                            >
                                <div className="flex flex-row items-center justify-between py-[10px] h-[68px]">
                                    <div className="flex-1">
                                        <div className="flex flex-col">
                                            <span className="text-gray-700 text-[16px] font-medium">
                                                {item?.title}
                                            </span>
                                            <span className={`text-gray-500 text-[14px] font-light ${item?.underline ? 'underline' : ''}`}>
                                                {item?.subtitle}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex flex-row items-center justify-center">
                                        <div
                                            onClick={() => updateUserList(item?.key, false)}
                                            className="w-[40px] h-[40px] rounded-full flex items-center justify-center border border-gray-300 cursor-pointer"
                                        >
                                            <MinusIcon className={`w-[20px] h-[20px] ${selectedUserList[item?.key] === 0 ? 'text-gray-300' : 'text-gray-500'}`} />
                                        </div>
                                        <div className="w-[45px] h-full flex items-center justify-center">
                                            <span className="text-gray-700 text-[16px] font-semibold">
                                                {selectedUserList[item?.key]}
                                            </span>
                                        </div>
                                        <div
                                            onClick={() => updateUserList(item?.key, true)}
                                            className="w-[40px] h-[40px] rounded-full flex items-center justify-center border border-gray-300 cursor-pointer"
                                        >
                                            <PlusIcon className="w-[20px] h-[20px] text-gray-500" />
                                        </div>
                                    </div>
                                </div>
                                {/* {index !== guestItems.length - 1 && (
                                    <div className="border-b border-gray-100 w-full mt-[10px]" />
                                )} */}
                                <div className="border-b border-gray-100 w-full mt-[10px]" />
                            </div>
                        ))}
                        <div className='flex flex-row justify-end mt-[5]'>
                            <div className='pt-[15] flex flex-row pr-[18] gap-x-[15] pb-[20] h-[71]'>
                                {selectedUserList && selectedUserList?.rooms > 0 && (
                                    <div 
                                        onClick={() => userClickedClearGuestsHere()}
                                        className='flex flex-row items-center cursor-pointer'
                                    >
                                        <span className='text-gray-800 text-[14px] font-normal ml-[5] group-hover:text-[#e62252] underline cursor-pointer'>
                                            Clear Guests
                                        </span>
                                    </div>
                                )}
                                <div 
                                    onClick={() => userClickedCloseHere()}
                                    className='flex flex-row items-center bg-[#e62252] px-[18] rounded-lg cursor-pointer'
                                >
                                    <span className='text-white text-[14px] font-normal cursor-pointer'>
                                        Close
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {showInfoToastState &&
                <CommonToastManageInfo info={theInformationDataSet?.info} message={theInformationDataSet?.message} />
            }
        </>
    );
}