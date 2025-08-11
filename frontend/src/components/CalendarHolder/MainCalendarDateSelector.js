'use client';
import { currentDatesDataAtom } from '@/dataSets/cuurentDateSelectDataAtom';
import '@/styles/SearchHeaderOpenInclude.css';
import { ArrowLongLeftIcon, ArrowLongRightIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import dayjs from 'dayjs';
import { useAtom } from 'jotai';
import { useEffect, useState } from 'react';

export default function MainCalendarDateSelector({ dropdownRefCalendar, triggerRef, isOpen, viewType, setIsOpen, theOpenBoxWidth, theOpenBoxLeft }) {
    ////
    const [userDateSelection, setUserDateSelection] = useAtom(currentDatesDataAtom);
    const [theCurrentMonth, setTheCurrentMonth] = useState(null);
    const [currentMonth, setCurrentMonth] = useState(dayjs().month());
    const [currentYear, setCurrentYear] = useState(dayjs().year());
    ////
    const makeDateObj = (day, month, year) => dayjs(`${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`);
    ////
    const today = dayjs();
    ////
    const daysArray = [
        'SUN',
        'MON',
        'TUE',
        'WED',
        'THU',
        'FRI',
        'SAT',
    ];
    ////
    useEffect(() => {
        ////
        const startOfMonth = dayjs(`${currentYear}-${currentMonth + 1}-01`);
        const daysInMonth = startOfMonth.daysInMonth();
        ////
        const dateArray = Array.from({ length: daysInMonth }, (_, i) => {
            const date = startOfMonth.add(i, 'day');
            return {
                day: date.date(),
                month: date.month() + 1,
                year: date.year(),
                fullDate: date.format('YYYY-MM-DD'),
            };
        });
        ////
        setTheCurrentMonth({
            firstDayIndex: startOfMonth.day(),
            lastDayIndex: startOfMonth.endOf('month').day(),
            dateArray: dateArray,
        });
        ////
    }, [currentMonth, currentYear]);
    ////handlers for changing month
    const goToNextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(prev => prev + 1);
        } else {
            setCurrentMonth(prev => prev + 1);
        }
    };
    ////
    const canGotoPrevMonth = () => {
        // Calculate the previous month/year
        const targetMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        const targetYear = currentMonth === 0 ? currentYear - 1 : currentYear;
        // Check if the target month/year is before today
        return !(targetYear < today.year() || (targetYear === today.year() && targetMonth < today.month()));
    };
    ////
    const goToPrevMonth = () => {
        // Calculate the previous month/year
        const targetMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        const targetYear = currentMonth === 0 ? currentYear - 1 : currentYear;
        // Block if target is before today
        const isPast = targetYear < today.year() || (targetYear === today.year() && targetMonth < today.month());
        if (isPast) return; // Block past navigation
        //Update state if allowed
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(prev => prev - 1);
        } else {
            setCurrentMonth(prev => prev - 1);
        }
        ////
    };
    ////
    const isThisDateIsToday= (day, month, year) => {
        const today = dayjs();
        return (
            today.date() === day &&
            today.month() + 1 === month && // dayjs month is 0-indexed
            today.year() === year
        );
    }
    ////
    const isThisDateIsPastDate = (day, month, year) => {
        const today = dayjs();
        return (
            today.year() > year ||
            (today.year() === year && today.month() + 1 > month) ||
            (today.year() === year && today.month() + 1 === month && today.date() > day)
        );
    }
    ////Check if date is today or future
    const isTodayOrFuture = (day, month, year) => {
        ////
        const today = dayjs().startOf('day');
        const selected = makeDateObj(day, month, year);
        return selected.isSame(today) || selected.isAfter(today);
        ////
    };
    // Generate array of date objects between two dates (inclusive)
    const generateDateRange = (startDate, endDate) => {
        ////
        const range = [];
        let current = startDate.clone(); // Always clone to avoid mutating input
        ////
        while (!current.isAfter(endDate, 'day')) {
            range.push({
                day: current.date(),
                month: current.month() + 1,
                year: current.year(),
                fullDate: current.format('YYYY-MM-DD')
            });
            current = current.add(1, 'day');
        }
        ////
        return range;
    };
    ////
    const saveTheSelectedDate = (day, month, year) => {
        ////
        if (!isTodayOrFuture(day, month, year)) {
            console.log('Invalid: Cannot select a past date.');
            return;
        }
        ////
        const selected = makeDateObj(day, month, year);
        ////
        if (userDateSelection === null || userDateSelection.length === 0) {
            // First selection
            setUserDateSelection([{
                day,
                month,
                year,
                fullDate: selected.format('YYYY-MM-DD')
            }]);
            return;
        }
        ////
        const first = userDateSelection[0];
        const firstDate = makeDateObj(first.day, first.month, first.year);
        const last = userDateSelection[userDateSelection.length - 1];
        const lastDate = makeDateObj(last.day, last.month, last.year);
        // New date is already selected — ignore or reset
        if (userDateSelection.find(d => d.fullDate === selected.format('YYYY-MM-DD'))) {
            ////
            const selectedDateStr = selected.format('YYYY-MM-DD');
            const foundIndex = userDateSelection.findIndex(d => d.fullDate === selectedDateStr); 
            if (foundIndex !== -1) {
                const updatedSelection = userDateSelection.slice(0, foundIndex); // keep everything before clicked date
                setUserDateSelection(updatedSelection);
                return;
            }
            ////
        }
        // Is selected date the next day after current last date?
        if (selected.isSame(lastDate.add(1, 'day'), 'day')) {
            setUserDateSelection(prev => [
                ...prev,
                {
                    day,
                    month,
                    year,
                    fullDate: selected.format('YYYY-MM-DD')
                }
            ]);
            return;
        }
        // Is selected date earlier than the first? (new starting point)
        if (selected.isBefore(firstDate, 'day')) {
            const newRange = generateDateRange(selected, lastDate);
            setUserDateSelection(newRange);
            return;
        }
        // Check if selected is within a continuous valid range from first
        const newRange = generateDateRange(firstDate, selected);
        const isValidContinuous = newRange.every(dateObj => isTodayOrFuture(dateObj.day, dateObj.month, dateObj.year));
        ////
        if (isValidContinuous) {
            setUserDateSelection(newRange);
        } else {
            // Reset with only new date
            setUserDateSelection([{
                day,
                month,
                year,
                fullDate: selected.format('YYYY-MM-DD')
            }]);
        }
        ///
    };
    ////
    const ifUserHasSelectedDate = (day, month, year) => {
        ////
        if (!userDateSelection || userDateSelection.length === 0) return false;
        ////
        const selectedDate = makeDateObj(day, month, year).format('YYYY-MM-DD');
        return userDateSelection.some(d => d.fullDate === selectedDate);
        ////
    }
    ////
    const isThisDateIsFirstItem = (day, month, year) => {
        ////
        if (!userDateSelection || userDateSelection.length === 0) return false;
        ////
        const selectedDate = makeDateObj(day, month, year).format('YYYY-MM-DD');
        if(userDateSelection.length === 1) return false;
        return userDateSelection[0].fullDate === selectedDate;
        ////
    }
    ////
    const isThisDateIsLastItem = (day, month, year) => {
        ////
        if (!userDateSelection || userDateSelection.length === 0) return false;
        ////
        const selectedDate = makeDateObj(day, month, year).format('YYYY-MM-DD');
        if(userDateSelection.length === 1) return false;
        return userDateSelection[userDateSelection.length - 1].fullDate === selectedDate;
        ////
    }
    ////
    const checkTheDateHasPastDateThenUpdate = () => {
        ////
        const today = dayjs().startOf('day');
        // Filter to get only valid (today or future) dates
        const filteredDates = userDateSelection.filter(item => {
            const itemDate = dayjs(item.fullDate).startOf('day');
            return itemDate.isSame(today) || itemDate.isAfter(today);
        });
        // Only update if something was removed
        if (filteredDates.length !== userDateSelection.length) {
            setUserDateSelection(filteredDates);
        }
        ////
    }
    ////
    const userClickedClearDatesHere = () => {
        ////
        setUserDateSelection([]);
        ////
    }
    ////
    const userClickedCloseHere = () => {
        ////
        setIsOpen(false);
        ////
    }
    ////
    useEffect(() => {
        ////
        checkTheDateHasPastDateThenUpdate();
        ////
    }, [userDateSelection]);
    ////
    return (
        <div
            ref={dropdownRefCalendar}
            className={`absolute left-0 mt-2 bg-white rounded-3xl shadow-lg overflow-hidden transition-all duration-300 origin-top border border-gray-100 z-100 box_contain_shadow 
            ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
            style={{
                height: isOpen ? 'auto' : '0px',
                width: viewType === 1 
                    ? '500px' 
                    : theOpenBoxWidth || 'auto',
                left: viewType === 1 
                    ? '758px' 
                    : theOpenBoxLeft || '0px',
            }}
        >
            <div className="">
                <div className="min-h-[350]">
                    <div className='flex flex-row px-[5] mt-[15] justify-end items-center'>
                        <div className='flex-1 pt-[2]'>
                            <span className='text-[36px] font-semibold text-gray-800 pl-[15]'>
                               {dayjs().month(currentMonth).format('MMM')}
                            </span>
                            <span className='text-[22px] font-semibold text-gray-600 mt-[11] ml-[10]'>
                                {currentYear? currentYear : 'NA'}
                            </span>
                        </div>
                        <div className='pr-[15]'>
                            <div className='flex flex-row justify-end items-center'>
                                {/* <span className='text-[22px] font-semibold text-gray-800 mt-[11]'>
                                    {currentYear? currentYear : 'NA'}
                                </span> */}
                                <div className='flex flex-row gap-x-[10] pl-[20]'>
                                    {canGotoPrevMonth() && (
                                        <div 
                                            onClick={goToPrevMonth}
                                            className='flex flex-row items-center justify-center group cursor-pointer rounded-lg border border-gray-300 pl-[10] pr-[15] py-[5] bg-gray-50'
                                        >
                                            <ChevronLeftIcon 
                                                className="w-[16] h-[16] text-gray-600 group-hover:text-[#e62252] cursor-pointer"
                                            />
                                            <span className='text-gray-800 text-[16px] font-normal ml-[5] group-hover:text-[#e62252]'>
                                                {dayjs().month(currentMonth - 1).format('MMM')}
                                            </span>
                                        </div>
                                    )}
                                    <div 
                                        onClick={goToNextMonth}
                                        className='flex flex-row items-center justify-center group cursor-pointer rounded-lg border border-gray-300 pl-[15] pr-[10] py-[5] bg-gray-50'
                                    >
                                        <span className='text-gray-600 text-[16px] font-normal mr-[5] group-hover:text-[#e62252]'>
                                            {dayjs().month(currentMonth + 1).format('MMM')}
                                        </span>
                                        <ChevronRightIcon 
                                            className="w-[16] h-[16] text-gray-800 group-hover:text-[#e62252] cursor-pointer"
                                        />
                                    </div>
                                </div>
                                {/* <ChevronDownIcon className='w-[20px] h-[20px] text-gray-600 ml-[5]' /> */}
                            </div>
                        </div>
                    </div>
                    <div className='grid grid-cols-7 gap-x-[5] px-[20] mt-[15]'>
                        {daysArray.map((day, index) => (
                            <div key={index} className='flex flex-row items-center justify-center'>
                                <span className='text-gray-600 font-medium text-[12px]'>
                                    {day}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-7 gap-x-[5] gap-y-[5] px-[20] mt-[15]">
                        {theCurrentMonth && theCurrentMonth.firstDayIndex > 0 && (
                            Array.from({ length: theCurrentMonth.firstDayIndex }).map((_, i) =>
                                <div key={`empty-${i}`} className="basis-[14.28%] text-center">
                                    &nbsp;
                                </div>
                            )
                        )} 
                        {theCurrentMonth && theCurrentMonth.dateArray.map((dateItem, index) => (
                            ////
                            isThisDateIsToday(dateItem.day, dateItem.month, dateItem.year) && 
                            !ifUserHasSelectedDate(dateItem.day, dateItem.month, dateItem.year) ? (
                                <div 
                                    key={index}
                                    onClick={() => saveTheSelectedDate(dateItem.day, dateItem.month, dateItem.year)}
                                    className='h-[45] flex flex-row items-center justify-center border border-gray-200 bg-gray-100 
                                    cursor-pointer group hover:bg-[#e62252] transition-transform duration-300 ease-in-out hover:scale-105 
                                    hover:shadow-lg hover:border-[2] hover:border-[#dd1b4b] hover:rounded-sm'
                                >
                                    <span 
                                        className='text-[17px] font-semibold text-gray-800 text-center group-hover:text-white'
                                    >
                                        {dateItem?.day}
                                    </span>
                                </div>
                            ) : (
                                isThisDateIsPastDate(dateItem.day, dateItem.month, dateItem.year) ? (
                                    <div 
                                        key={index}
                                        className='h-[45] flex flex-row items-center justify-center cursor-not-allowed rounded-sm border border-gray-100'
                                    >
                                        <span 
                                            className='text-[17px] font-semibold text-gray-400 text-center group-hover:text-white'
                                        >
                                            {dateItem?.day}
                                        </span>
                                    </div>
                                ) : (
                                    <div 
                                        key={index}
                                        onClick={() => saveTheSelectedDate(dateItem.day, dateItem.month, dateItem.year)}
                                        className={`
                                            h-[45px] flex flex-row items-center justify-center cursor-pointer group
                                            transition-transform duration-300 ease-in-out hover:bg-[#e62252] hover:scale-105
                                            hover:shadow-lg hover:border-[2px] hover:border-[#dd1b4b] hover:rounded-sm
                                            border border-gray-100
                                            ${isThisDateIsFirstItem(dateItem.day, dateItem.month, dateItem.year)
                                                ? 'bg-[#f53765] rounded-l-lg'
                                                : isThisDateIsLastItem(dateItem.day, dateItem.month, dateItem.year)
                                                ? 'bg-[#f53765] rounded-r-lg'
                                                : ifUserHasSelectedDate(dateItem.day, dateItem.month, dateItem.year)
                                                ? `${userDateSelection.length === 1 ? 'rounded-sm' : ''} bg-[#f93f6c]`
                                                : ''
                                            }
                                        `}
                                    >
                                        <span 
                                            className={`
                                                text-[17px] font-semibold text-center 
                                                group-hover:text-white 
                                                ${ifUserHasSelectedDate(dateItem.day, dateItem.month, dateItem.year) ? 'text-white' : 'text-gray-800'}
                                            `}
                                        >
                                            {dateItem?.day}
                                        </span>
                                    </div>
                                )
                            )
                            ////
                        ))}
                    </div>
                    <div className='flex flex-row justify-end mt-[5] pb-[25]'>
                        <div className='pt-[15] flex flex-row pr-[20] gap-x-[15]'>
                            {userDateSelection.length > 0 && (
                                <div 
                                    onClick={() => userClickedClearDatesHere()}
                                    className='flex flex-row items-center cursor-pointer h-[36]'
                                >
                                    <span className='text-gray-800 text-[14px] font-normal ml-[5] group-hover:text-[#e62252] underline cursor-pointer'>
                                        Clear Dates
                                    </span>
                                </div>
                            )}
                            <div 
                                onClick={() => userClickedCloseHere()}
                                className='flex flex-row items-center bg-[#e62252] px-[18] rounded-lg cursor-pointer h-[36]'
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
    );
}