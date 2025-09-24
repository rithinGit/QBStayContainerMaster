'use client';

import { useEffect, useRef, useState } from "react";
import { useAtom } from "jotai";
import ReactRangeSliderInput from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
import '@/styles/SliderStyleForInputSlider.css';
import EditableAmount from "../FormItems/EditTextFieldPrice";
import { currentUserSelectionFilterAtom } from "@/dataSets/currentUserSelectionFilterAtom";


export default function ListingePagePriceSlider({theAttribute}) {
    ////
    const [userMadePriceSelection, setUserMadePriceSelection] = useState(0);
    const [theSelectedRange, setTheSelectedRange] = useState([0, 100000]);
    const tempRangeForSelection = useRef([...theSelectedRange]);
    const [sliderKey, setSliderKey] = useState(0); // To reset defaultValue on update
    ////
    const [currentUserSelectedFilter, setCurrentUserSelectedFilter] = useAtom(currentUserSelectionFilterAtom);
    ////
    const whenChangeOnInputValue = (val) => {
        tempRangeForSelection.current = val;
    };
    ////
    const changeCompletedHereAfterUser = () => {
        let [min, max] = tempRangeForSelection.current;
        if (max < min) max = min;
        setTheSelectedRange([min, max]);
        changeInSliderDataHereInit();
    };
    ////
    const theValueChangedEditFiled = (type , value) => {
        ////
        if(type == 1){
            if(value > theSelectedRange[1]) value = theSelectedRange[1];
            if(value < 0) value = 0;
            setTheSelectedRange([value, theSelectedRange[1]]);
        }else{
            if(value < theSelectedRange[0]) value = theSelectedRange[0];
            if(value > 100000) value = 100000;
            setTheSelectedRange([theSelectedRange[0], value]);
        }
        changeInSliderDataHereInit();
        ////
    }
    ////
    const changeInSliderDataHereInit = () => {
        ////
        if(sliderKey == -1){
            setSliderKey(1);
        }else{
            setSliderKey(prev => prev + 1);
        }
        ////
    }
    ////
    const updateUserSelectionInFilterGlobal = () => {
        ////
        let currentSelectedFilter = currentUserSelectedFilter?.selectedAttributes || [];
        ////
        if (Array.isArray(currentSelectedFilter)) {
            ////
            const theSelectedFilterId = theAttribute?.attribute_master_id;
            const theSelectedFilterName = theAttribute?.attribute_master_name;
            ////
            const existingIndex = currentSelectedFilter.findIndex(
                (item) => item.selectedFilterId === theSelectedFilterId
            );
            ////
            const isDefaultRange = theSelectedRange[0] === 0 && theSelectedRange[1] === 100000;
            // Clone the array to avoid mutating original state directly
            const updatedSelectedAttributes = [...currentSelectedFilter];
            ////
            if (existingIndex === -1) {
                if (!isDefaultRange) {
                    updatedSelectedAttributes.push({
                        selectedFilterId: theSelectedFilterId,
                        selectedFilterName: theSelectedFilterName,
                        selectedFilterType: 4,
                        selectedPriceRange: [
                            theSelectedRange[0],
                            theSelectedRange[1],
                        ],
                    });
                }
            } else {
                if (isDefaultRange) {
                    updatedSelectedAttributes.splice(existingIndex, 1);
                } else {
                    updatedSelectedAttributes[existingIndex] = {
                        selectedFilterId: theSelectedFilterId,
                        selectedFilterName: theSelectedFilterName,
                        selectedFilterType: 4,
                        selectedPriceRange: [
                            theSelectedRange[0],
                            theSelectedRange[1],
                        ],
                    };
                }
            }
            ////
            setCurrentUserSelectedFilter({
                ...currentUserSelectedFilter,
                selectedAttributes: updatedSelectedAttributes,
            });
            ////
        }
    };
    ////
    useEffect(() => {
        // Run only if atom is hydrated and contains selectedAttributes
        if (
            typeof window !== 'undefined' &&
            localStorage.getItem('selectedFilter') !== null &&
            currentUserSelectedFilter &&
            Array.isArray(currentUserSelectedFilter.selectedAttributes)
        ) {
            const matched = currentUserSelectedFilter.selectedAttributes.find(
                (attr) => attr.selectedFilterId === 29
            );
            if (
                matched &&
                Array.isArray(matched.selectedPriceRange) &&
                matched.selectedPriceRange.length === 2 &&
                typeof matched.selectedPriceRange[0] === 'number' &&
                typeof matched.selectedPriceRange[1] === 'number' &&
                matched.selectedPriceRange[0] <= matched.selectedPriceRange[1]
            ) {
                setTheSelectedRange(matched.selectedPriceRange);
                setSliderKey(-1);
                setUserMadePriceSelection(1); 
            }
        }
        // run only on first mount
    }, []);
    ////
    useEffect(() => {
        ////
        if(sliderKey > 0){
            ////
            if(theSelectedRange[0] == 0 && theSelectedRange[1] == 100000){
                setUserMadePriceSelection(0);
            }else{
                setUserMadePriceSelection(1);
            }
            ////
            updateUserSelectionInFilterGlobal();
            ////
        }
        ////
    }, [theSelectedRange]);
    ////
    useEffect(() => {
        ////
        const filterItem = currentUserSelectedFilter?.selectedAttributes?.find(
            (item) => item?.selectedFilterId === 29
        );
        if (!filterItem) {
            // Should need a reset here
            // Check if theSelectedRange is NOT [0, 100000]
            if (theSelectedRange[0] !== 0 || theSelectedRange[1] !== 100000) {
                setTheSelectedRange([0, 100000]);
                setSliderKey(0);
                setUserMadePriceSelection(0);
            }
        }
        ////
    }, [currentUserSelectedFilter]);
    ////
    return (
        <>
            <div className="border-b-1 border-gray-100 pb-[30]">
                <div className="flex flex-row mt-[20] justify-between">
                    <div>
                        <span className="text-[16px] font-medium md:text-gray-600 text-black">
                            PRICE RANGE
                        </span>
                    </div>
                    <div className="">
                    </div>
                </div>
                <div className="mt-[12]">
                    <div className="w-full h-[90] mt-[15] flex flex-row items-end gap-x-[2]">
                        {   
                            theAttribute?.dataSetAmount &&
                            Array.isArray(theAttribute.dataSetAmount) &&
                            theAttribute.dataSetAmount.length > 0 &&
                            theAttribute.dataSetAmount.map((item, index) => (
                                <div
                                    key={index}
                                    className={`flex-1 rounded-t-sm ${
                                        (
                                            (theSelectedRange[0] > 0 || theSelectedRange[1] < 100000) && 
                                            (item?.amount >= theSelectedRange[0] && item?.amount <= theSelectedRange[1])
                                        )
                                        ? 'bg-[#f93f6c]'
                                        : 'bg-gray-200'
                                    }`}
                                    style={{ height: `${item?.value}%` }}
                                ></div>
                            ))
                        }
                    </div>
                    <div className={userMadePriceSelection ? '' : 'not-selection'}>
                        <ReactRangeSliderInput 
                            key={sliderKey}
                            min={0}
                            max={100000}
                            step={1000}
                            defaultValue={theSelectedRange}
                            onInput={whenChangeOnInputValue}
                            onThumbDragEnd={changeCompletedHereAfterUser}
                            onRangeDragEnd={changeCompletedHereAfterUser}
                        />
                    </div>
                    <div className="flex flex-row justify-between mt-[20]">
                        <EditableAmount
                            value={theSelectedRange[0]}
                            onChange={theValueChangedEditFiled}
                            type={1}
                        />
                        <div className="w-[60] h-[50] flex flex-row justify-center items-center">
                            <div className="w-[30] border-t-1 border-gray-100"></div>
                        </div>
                        <EditableAmount
                            value={theSelectedRange[1]}
                            onChange={theValueChangedEditFiled}
                            type={2}
                        /> 
                    </div>
                </div>
            </div>
        </>
    );
}