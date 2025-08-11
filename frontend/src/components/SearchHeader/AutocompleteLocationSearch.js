'use client';
import { useEffect, useState } from "react";
import { getLocationAutoCompleteData } from "@/api/apiServices";
import { locationDataAlignOnStates } from "@/helpers/locationDataAlignOnStates";
import LocationLoadProgress from "../Progress/LocationLoadProgress";
import { useAtom } from "jotai";
import { usePathname, useRouter } from 'next/navigation';
import { locationFilterAtom } from "@/dataSets/currentUserSelectionLocationFiltorAtom";
import { MagnifyingGlassIcon, MapPinIcon, XMarkIcon } from "@heroicons/react/24/outline";
import '@/styles/SearchHeaderOpenInclude.css';

export default function AutocompleteLocationSearch({ dropdownRefLocation, triggerRef, isOpen, setIsOpen, viewType, theOpenBoxWidth, theOpenBoxLeft }) {
    ////Error #####
    const router = useRouter();
    const pathname = usePathname();
    ////
    const [currentSelectedLocation, setCurrentSelectedLocation] = useAtom(locationFilterAtom);
    const [defaultLocationData, setDefaultLocationData] = useState([]);
    const [theLocationDataSearch, setTheLocationDataSearch] = useState([]);
    const [isAnyPlaceEnabled, setIsAnyPlaceEnabled] = useState(false);
    const [searchText, setSearchText] = useState("");
    const [isGettingDataProgress, setIsGettingDataProgress] = useState(false);
    const [noDataFoundOnSearch, setNoDataFoundOnSearch] = useState(false);
    ////
    function highlightMatch(text, searchText) {
        ////
        if (!text || !searchText) return text;
        ////
        const regex = new RegExp(`(${searchText})`, 'gi');
        const parts = text.split(regex);
        ////
        return parts.map((part, index) =>
            ////
            part.toLowerCase() === searchText.toLowerCase() ? (
            <span key={index} className="text-[#672e88] font-medium">
                {part}
            </span>
            ) : (
                <span key={index}>{part}</span>
            )
        ///
        );
    }
    ////
    const fetchDefaultLocationDataApi = async () => {
        ////
        setIsGettingDataProgress(true);
        ////
        try {
            ////
            let thePostRequest = {};
            ////When search
            if(searchText.length > 0){
                thePostRequest = {
                    theSearchQuery: searchText,
                };
            }
            let theLocationData = await getLocationAutoCompleteData(thePostRequest);
            if(theLocationData?.data?.success){
                ////
                if(searchText.length > 0){
                    ////
                    if(theLocationData?.data?.data?.anyPlaceEnabled && theLocationData?.data?.data?.anyPlaceEnabled == 1){
                        setIsAnyPlaceEnabled(true);
                    }else{
                        setIsAnyPlaceEnabled(false);
                    }
                    if(theLocationData?.data?.data && theLocationData?.data?.data?.resultData?.length > 0){
                        ////
                        setNoDataFoundOnSearch(false);
                        setTheLocationDataSearch(theLocationData?.data?.data);
                        ////
                    }else{
                        setNoDataFoundOnSearch(true);
                        setTheLocationDataSearch([]);
                    }
                    ////
                }else{
                    ////
                    if(
                        theLocationData?.data?.data && 
                        Array.isArray(theLocationData?.data?.data) && 
                        theLocationData?.data?.data?.length > 0
                    ){
                        ////
                        let formateLocationData = locationDataAlignOnStates(theLocationData?.data?.data);
                        if(formateLocationData && formateLocationData.length > 0){
                            ////
                            setDefaultLocationData(formateLocationData);
                            ////
                        }
                        ////
                    }
                    ////
                }
                ////
            }
            ////
        } catch (error) {
        } finally {
            ////
            setIsGettingDataProgress(false);
            ////
        }
        ////
    };
    ////
    const getTheLocationDataAndArrangeIt = async () => {
        /////
        if(isOpen){
            ////
            if(defaultLocationData.length == 0 || searchText.length > 0){
                ////
                fetchDefaultLocationDataApi();
                ////
            }
            ////
        }
        /////
    };
    ////
    const userAlreadySelctedLocation = (selection , locationData) => {
        ////
        if(selection == 1){
            ////
            if(currentSelectedLocation?.locationState?.stateId == locationData?.location_state_id){
                return 1;
            }
            ////
        }
        ////
        if(selection == 2){
            ////
            if(locationData?.location_type_id && locationData?.location_type_id == 1){
                ////District
                const theCurrentDistrict = currentSelectedLocation?.locationDistrict;
                if (
                    !currentSelectedLocation?.locationPlace && 
                    Array.isArray(theCurrentDistrict) &&
                    theCurrentDistrict.some(
                        (item) => item?.districtId === locationData?.location_district_id
                    )
                ) {
                    return 1;
                }
                ////
            }else{
                ////Place
                const theCurrentDistrict = currentSelectedLocation?.locationDistrict;
                if (
                    Array.isArray(theCurrentDistrict) &&
                    theCurrentDistrict.some(
                        (item) => item?.districtId === locationData?.location_district_id
                    )
                ) {
                    const theCurrentPlace = currentSelectedLocation?.locationPlace;
                    if(locationData?.location_name == theCurrentPlace){
                        return 1;
                    }
                }
                ////
            }
            ////
        }
        ////
    }
    ////
    const userSelectedLocationFilter = (selection, locationData) => {
        ////
        const currentSelection = currentSelectedLocation;
        ////
        let locationState = {};
        let locationDistrict = [];
        let locationPlace = null;
        let locationCords = null;
        // State selection
        if (selection === 1 && locationData?.location_state_id && locationData?.location_state_name) {
            const newStateId = locationData.location_state_id;
            const currentStateId = currentSelection?.locationState?.stateId;
            if (!currentStateId || currentStateId !== newStateId) {
                locationState = {
                    stateId: newStateId,
                    stateName: locationData.location_state_name
                };
            }
        }
        // District/Place/Cords selection
        if (selection === 2 && locationData?.location_type_id) {
            const model = locationData.location_type_id;
            // Always assign state info if available
            if (locationData?.location_state_id && locationData?.location_state_name) {
                locationState = {
                    stateId: locationData.location_state_id,
                    stateName: locationData.location_state_name
                };
            }
            // If district info exists
            if (locationData?.location_district_id && locationData?.location_district_name) {
                const newDistrict = {
                    districtId: locationData.location_district_id,
                    districtName: locationData.location_district_name
                };
                locationDistrict = [newDistrict];
                // Place and cords
                if (locationData?.location_name) {
                    locationPlace = locationData.location_name;
                }
                if (locationData?.location_lat_long) {
                    locationCords = locationData.location_lat_long;
                }
                // If model is 2 and the state is same as current
                if (currentSelection?.locationState?.stateId === locationState?.stateId) {
                    if (model === 1) {
                        let existingDistricts = currentSelection.locationDistrict || [];
                        if(currentSelection?.locationPlace && currentSelection?.locationPlace.length > 0){
                            existingDistricts = [];
                        }
                        ////
                        const index = existingDistricts.findIndex(
                            (d) => d.districtId === newDistrict.districtId
                        );
                        if (index === -1) {
                            existingDistricts.push(newDistrict);
                        } else {
                            existingDistricts.splice(index, 1);
                        }
                        locationDistrict = existingDistricts;
                        ////
                    }
                    if (model === 2) {
                        ////District
                        if(currentSelection?.locationPlace == locationData?.location_name){
                            locationPlace = null;
                            locationCords = null;
                            locationDistrict = null;
                        }
                        ////
                    }
                }
                if (model === 1) {
                    locationPlace = null;
                    locationCords = null;
                }
            }
            // If model === 1, we keep district/place/cords as they are above
            // No special logic needed
        }
        ////
        setCurrentSelectedLocation({
            locationState:locationState,
            locationDistrict:locationDistrict,
            locationPlace:locationPlace,
            locationCords:locationCords,
            userTypedText: ""
        });
        ////
        //setIsOpen(false);
        moveToListingPageAfterSelection();
        ////
    };
    ////
    const userSelectedLocationFilterTypeTwo = (selection, stateItem, districtItem, placeItem) => {
        ////
        const currentSelection = currentSelectedLocation;
        ////
        let locationState = {};
        let locationDistrict = [];
        let locationPlace = null;
        let locationCords = null;
        ////
        if(selection == 1 && stateItem?.stateID && stateItem?.stateName){
            ////
            const newStateId = stateItem.stateID;
            const currentStateId = currentSelection?.locationState?.stateId;
            if (!currentStateId || currentStateId !== newStateId) {
                locationState = {
                    stateId: newStateId,
                    stateName: stateItem.stateName
                };
            }
            ////
        }
        ////
        if(selection == 2 && districtItem?.districtID && districtItem?.districtName){
            ////
            if(stateItem?.stateID && stateItem?.stateName){
                ////
                locationState = {
                    stateId: stateItem.stateID,
                    stateName: stateItem.stateName
                };
                ////
            }
            ////
            if(districtItem?.districtID && districtItem?.districtName){
                ////
                let newDistrict = {
                    districtId: districtItem.districtID,
                    districtName: districtItem.districtName
                };
                locationDistrict = [newDistrict];
                ////
            }
            ////
            if(stateItem?.stateID == currentSelection?.locationState?.stateId){
                // Same state
                let currentDistrict = currentSelection?.locationDistrict || [];
                // Check if district item is valid
                if (districtItem?.districtID && districtItem?.districtName) {
                    const existsIndex = currentDistrict.findIndex(
                        (d) => d.districtId === districtItem.districtID
                    );
                    if (existsIndex !== -1) {
                        // If found, remove it
                        currentDistrict.splice(existsIndex, 1);
                    } else {
                        // If not found, add it
                        currentDistrict.push({
                            districtId: districtItem.districtID,
                            districtName: districtItem.districtName
                        });
                    }
                    // Update the locationDistrict
                    locationDistrict = currentDistrict;
                }
                ////
            }
            ////
        }
        ////
        if(selection == 3){
            ////
            if(stateItem?.stateID && stateItem?.stateName){
                locationState = {
                    stateId: stateItem?.stateID,
                    stateName: stateItem.stateName
                };
                ////
                if(districtItem?.districtID && districtItem?.districtName){
                    let newDistrict = {
                        districtId: districtItem.districtID,
                        districtName: districtItem.districtName
                    };
                    locationDistrict = [newDistrict];
                    ////
                    if (placeItem?.placeName) {
                        locationPlace = placeItem.placeName;
                    }
                    if (placeItem?.placeLatLong) {
                        locationCords = placeItem.placeLatLong;
                    }
                    ////
                    if(placeItem?.placeName == currentSelection?.locationPlace){
                        locationState = null;
                        locationPlace = null;
                        locationCords = null;
                        locationDistrict = null;
                    }
                    ////
                }
                ////
            }
            ////
        }
        ////
        setCurrentSelectedLocation({
            locationState:locationState,
            locationDistrict:locationDistrict,
            locationPlace:locationPlace,
            locationCords:locationCords,
            userTypedText: searchText
        });
        ////
        //setIsOpen(false);
        moveToListingPageAfterSelection();
        ////
    };
    ////
    const moveToListingPageAfterSelection = () => {
        ////
        if (pathname !== '/listing') {
            //router.push('/listing');
        }else{
            setIsOpen(false);
        }
        ////
    };
    ////
    const userAlreadySelctedLocationTypeTwo = (selection, stateItem, districtItem, placeItem) => {
        ////
        if(selection == 1){
            ////
            if(currentSelectedLocation?.locationState?.stateId == stateItem?.stateID){
                return 1;
            }
            ////
        }
        ////
        if(selection == 2){
            ////
            let currentDistrict = currentSelectedLocation?.locationDistrict || [];
            ////
            if(districtItem?.districtID){
                ////
                if (
                    currentDistrict.some(
                        (item) => item?.districtId === districtItem?.districtID
                    )
                ) {
                    return 1;
                }
                ////
            }
            ////
        }
        ////
        if(selection == 3){
            ////
            if(currentSelectedLocation?.locationPlace == placeItem?.placeName){
                return 1;
            }
            ////
        }
        ////
    }; 
    ////
    useEffect(() => {
        ////
        getTheLocationDataAndArrangeIt();
        ////
    }, [isOpen]);
    ////
    useEffect(() => {
        if (searchText === ''){
            setTheLocationDataSearch([]);
            if(defaultLocationData.length < 1){
                ////
                getTheLocationDataAndArrangeIt();
                ////
            }
            return;
        }
        const timer = setTimeout(() => {
            // Perform network request here
            getTheLocationDataAndArrangeIt();
            ////
        }, 500); // delay in ms
        return () => clearTimeout(timer); // cleanup previous timer
    }, [searchText]);
    ////
    useEffect(() => {
        // When location filter on local store
        if (
            typeof window !== 'undefined' &&
            localStorage.getItem('locationFilter') !== null
        ) {
            const fromLocalStore = JSON.parse(
                localStorage.getItem('locationFilter')
            );
            if(fromLocalStore?.userTypedText){
                setSearchText(fromLocalStore?.userTypedText);
            }
            ////
        }
        ////
    }, []);
    ////
    return (
        <div
            ref={dropdownRefLocation}
            className={`absolute left-0 mt-2 bg-white rounded-3xl shadow-lg overflow-hidden transition-all duration-300 origin-top border border-gray-100 z-100 box_contain_shadow 
            ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
            style={{
                height: isOpen ? 'auto' : '0px',
                width: viewType === 1 
                    ? '456px' 
                    : theOpenBoxWidth || 'auto',
                left: theOpenBoxLeft || '0px'
            }}
        >
            <div className="pb-[5]">
                <div className="">
                    <div className='w-full h-[42] px-[20] mt-[25]'>
                        <div className='w-full h-full flex flex-row items-center border-[1.5] border-gray-300 rounded-lg'>
                            <div className='flex flex-row items-center'>
                                <MagnifyingGlassIcon className="w-[22] h-[22] ml-[10] text-gray-600" />
                            </div>
                            <div className='flex-1 h-full pl-[10] relative'>
                                <input 
                                    type="text"
                                    className='w-full h-full text-[15px] font-normal text-black outline-none pr-[34]'
                                    placeholder='Search here...'
                                    autoComplete='off'
                                    value={searchText}
                                    onChange={(e) => setSearchText(e.target.value)}
                                />
                                {searchText.length > 0 && (
                                    <div className="absolute w-[34] h-[40] top-[0] right-[0] flex flex-row items-center justify-center">
                                        <XMarkIcon 
                                            onClick={() => {
                                                setSearchText('');
                                            }}
                                            className="w-[20] h-[20] items-center justify-center mr-[10] cursor-pointer" 
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className='w-full px-[20] pt-[5] mt-[10] max-h-[400px] min-h-[400px] overflow-y-auto'>
                        {isGettingDataProgress && (
                            <LocationLoadProgress />
                        )}
                        {!isGettingDataProgress && (
                            <>
                                {searchText == '' && defaultLocationData && defaultLocationData.length > 0 && defaultLocationData.map((stateItem, stateIndex) => (
                                    <div key={stateIndex}>
                                        <div className='w-full h-[40] flex flex-row mt-[15]'>
                                            <div className='w-[30] h-[40]'>
                                                <MapPinIcon className="w-[25] h-[25] text-gray-800" />
                                            </div>
                                            <div 
                                                onClick={() => userSelectedLocationFilter(1,stateItem)}
                                                className='flex-1 h-[40] cursor-pointer'
                                            >
                                                <span 
                                                    className={`text-[17px] ${
                                                        userAlreadySelctedLocation(1, stateItem) ? 'text-[#e62252] font-medium' : 'text-gray-600 font-normal'
                                                    }`}
                                                >
                                                    {stateItem?.location_state_name}
                                                </span>
                                                <div className='mt-[-5]'>
                                                    <span className='text-[13px] font-normal text-gray-500'>India</span>
                                                </div>
                                            </div>
                                            <div className='w-[40] h-[40] pt-[2]'>
                                                <span className='text-[13px] font-normal text-gray-400'>State</span>
                                            </div>
                                        </div>
                                        {stateItem?.locations && stateItem?.locations.length > 0 && stateItem?.locations.map((placeItem, placeIndex) => (
                                            <div className="pl-[30]" key={placeIndex}>
                                                {placeIndex === 0 && (
                                                    <div className="flex flex-row h-[15] border-l border-gray-200"></div>
                                                )}
                                                <div 
                                                    onClick={() => userSelectedLocationFilter(2,placeItem)}
                                                    className={`flex flex-row h-[80px] ${
                                                        placeIndex === stateItem.locations.length - 1 ? "" : "border-l border-gray-200"
                                                    } hover:bg-gray-200 hover:rounded-md hover:cursor-pointer`}
                                                >
                                                    <div className="w-[20] h-[20]">
                                                        <img 
                                                            className={`w-[32] h-[26] opacity-30 ${
                                                                placeIndex === stateItem.locations.length - 1 ? "" : "ml-[-1]"
                                                            }`}
                                                            src="/images/curved_image.png"
                                                            alt="Curved Icon"
                                                        />
                                                    </div>
                                                    <div className="w-[60] h-[60] ml-[0] relative mt-[5]">
                                                        <img 
                                                            className="w-full h-full object-cover rounded-full"
                                                            src={placeItem?.location_full_image}
                                                            alt="Location Icon"
                                                        />
                                                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/20 to-transparent rounded-full" />
                                                    </div>
                                                    <div className="flex-1 h-[20] pl-[10] pt-[12]">
                                                        <div className="">
                                                            <span 
                                                                className={`text-[15px] ${
                                                                    userAlreadySelctedLocation(2, placeItem) ? 'text-[#e62252] font-medium' : 'text-gray-600 font-normal'
                                                                }`}
                                                            >
                                                                {placeItem?.location_name}
                                                            </span>
                                                        </div>
                                                        <div className="mt-[-4]">
                                                            <span className="font-normal text-[13px] text-gray-500">
                                                                {placeItem?.location_district_name} . {placeItem?.location_state_name}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ))}
                                {theLocationDataSearch && theLocationDataSearch?.resultData && theLocationDataSearch?.resultData.length > 0 && isAnyPlaceEnabled && 
                                theLocationDataSearch?.resultData.map((stateItem, stateIndex) => (
                                    <div key={stateIndex}>
                                        {stateItem && stateItem?.districtData && stateItem?.districtData.length > 0 && 
                                        stateItem?.districtData.map((districtItem, districtIndex) => (
                                            <div key={districtIndex} className="pb-[5] mt-[10] cursor-pointer">
                                                <div className='w-full h-[40] flex flex-row'>
                                                    <div className='w-[30] h-[40]'>
                                                        <MapPinIcon className="w-[25] h-[25] text-gray-800" />
                                                    </div>
                                                    <div className='flex-1 h-[40]'>
                                                        <span 
                                                            onClick={() => userSelectedLocationFilterTypeTwo(2, stateItem, districtItem, null)}
                                                            className={`text-[17px] cursor-pointer ${
                                                                userAlreadySelctedLocationTypeTwo(2, stateItem, districtItem, null)
                                                                ? 'text-[#e62252] font-medium' 
                                                                : 'text-gray-600 font-normal'
                                                            }`}
                                                        >
                                                            {
                                                                userAlreadySelctedLocationTypeTwo(2, stateItem, districtItem, null)
                                                                ? districtItem?.districtName
                                                                : highlightMatch(districtItem?.districtName, searchText)
                                                            }
                                                        </span>
                                                        <div className='mt-[-5]'>
                                                            <span className='text-[13px] font-normal text-gray-500'>
                                                                {stateItem?.stateName}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className='w-[40] h-[40] pt-[2]'>
                                                        <span className='text-[13px] font-normal text-gray-400'></span>
                                                    </div>
                                                </div>
                                                {districtItem?.placeData && districtItem?.placeData.length > 0 && districtItem?.placeData.map((placeItem, placeIndex) => (
                                                    <div className="pl-[30]" key={placeIndex}>
                                                        {placeIndex === 0 && (
                                                            <div className="flex flex-row h-[15] border-l border-gray-200"></div>
                                                        )}
                                                        <div 
                                                            onClick={() => userSelectedLocationFilterTypeTwo(3, stateItem, districtItem, placeItem)}
                                                            className={`flex flex-row h-[70px] ${
                                                                placeIndex === districtItem.placeData.length - 1 ? "" : "border-l border-gray-200"
                                                            } hover:bg-gray-200 hover:rounded-md hover:cursor-pointer`}
                                                        >
                                                            <div className="w-[20] h-[20]">
                                                                <img 
                                                                    className="w-[20] h-[20] object-cover opacity-30"
                                                                    src="/images/curved_image.png"
                                                                    alt="Curved Icon"
                                                                />
                                                            </div>
                                                            <div className="flex-1 h-[20] pl-[2] pt-[5]">
                                                                <div className="">
                                                                    <span 
                                                                        className={`text-[15px] cursor-pointer ${
                                                                            userAlreadySelctedLocationTypeTwo(3, stateItem, districtItem, placeItem)
                                                                            ? 'text-[#e62252] font-medium' 
                                                                            : 'text-gray-600 font-normal'
                                                                        }`}
                                                                    >
                                                                        {
                                                                            userAlreadySelctedLocationTypeTwo(3, stateItem, districtItem, placeItem)
                                                                            ? placeItem?.placeName
                                                                            : highlightMatch(placeItem?.placeName, searchText)
                                                                        }
                                                                    </span>
                                                                </div>
                                                                <div className="mt-[-4]">
                                                                    <span className="font-normal text-[13px] text-gray-600">
                                                                        {districtItem?.districtName} . {stateItem?.stateName}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ))}
                                    </div>
                                ))}
                                {theLocationDataSearch && theLocationDataSearch?.resultData && theLocationDataSearch?.resultData.length > 0 && !isAnyPlaceEnabled && 
                                theLocationDataSearch?.resultData.map((stateItem, stateIndex) => (
                                    <div key={stateIndex}>
                                        <div key={stateIndex} className="pb-[5] mt-[10]">
                                            <div className='w-full h-[40] flex flex-row'>
                                                <div className='w-[30] h-[40]'>
                                                    <MapPinIcon className="w-[25] h-[25] text-gray-800" />
                                                </div>
                                                <div className='flex-1 h-[40]'>
                                                    <span 
                                                        onClick={() => userSelectedLocationFilterTypeTwo(1, stateItem, null, null)}
                                                        className={`text-[17px] cursor-pointer ${
                                                            userAlreadySelctedLocationTypeTwo(1, stateItem, null, null) 
                                                            ? 'text-[#e62252] font-medium' 
                                                            : 'text-gray-600 font-normal'
                                                        }`}
                                                    >
                                                        {
                                                            userAlreadySelctedLocationTypeTwo(1, stateItem, null, null)
                                                            ? stateItem?.stateName
                                                            : highlightMatch(stateItem?.stateName, searchText)
                                                        }
                                                    </span>
                                                    <div className='mt-[-5]'>
                                                        <span className='text-[13px] font-normal text-gray-500'>
                                                            India
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className='w-[40] h-[40] pt-[2]'>
                                                    <span className='text-[13px] font-normal text-gray-400'></span>
                                                </div>
                                            </div>
                                            {stateItem && stateItem?.districtData && stateItem?.districtData.length > 0 && 
                                            stateItem?.districtData.map((districtItem, districtIndex) => (
                                                <div className="pl-[30]" key={districtIndex}>
                                                    {districtIndex === 0 && (
                                                        <div className="flex flex-row h-[15] border-l border-gray-200"></div>
                                                    )}
                                                    <div 
                                                        onClick={() => userSelectedLocationFilterTypeTwo(2, stateItem, districtItem, null )}
                                                        className={`flex flex-row h-[70px] ${
                                                            districtIndex === stateItem?.districtData.length - 1 ? "" : "border-l border-gray-200"
                                                        } hover:bg-gray-200 hover:rounded-md hover:cursor-pointer`}
                                                    >
                                                        <div className="w-[20] h-[20]">
                                                            <img 
                                                                className="w-[20] h-[20] object-cover opacity-30"
                                                                src="/images/curved_image.png"
                                                                alt="Curved Icon"
                                                            />
                                                        </div>
                                                        <div className="flex-1 h-[20] pl-[2] pt-[5]">
                                                            <div className="">
                                                                <span 
                                                                    className={`text-[15px] cursor-pointer ${
                                                                        userAlreadySelctedLocationTypeTwo(2, stateItem, districtItem, null)
                                                                        ? 'text-[#e62252] font-medium' 
                                                                        : 'text-gray-600 font-normal'
                                                                    }`}
                                                                >
                                                                    {
                                                                        userAlreadySelctedLocationTypeTwo(2, stateItem, districtItem, null)
                                                                        ? districtItem?.districtName
                                                                        : highlightMatch(districtItem?.districtName, searchText)
                                                                    }
                                                                </span>
                                                            </div>
                                                            <div className="mt-[-4]">
                                                                <span className="font-normal text-[13px] text-gray-600">
                                                                    {stateItem?.stateName} . India
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                                {searchText.length > 0 && noDataFoundOnSearch  && (
                                    <div className="flex flex-row items-center justify-center h-[350]">
                                        <div className="w-[250] flex flex-col items-center justify-center">
                                            <img 
                                                className="w-[150] h-[100] object-cover"
                                                src="/images/no_result_found.png"
                                                alt="Curved Icon"
                                            />
                                            <div className="flex flex-col items-center justify-center">
                                                <span className="font-medium text-[32px] text-gray-600">
                                                    Ooooops!
                                                </span>
                                                <span className="font-light text-[13px] text-gray-400">
                                                    No result found for your search.
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {/* Error for state based view */}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}