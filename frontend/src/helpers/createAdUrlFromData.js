export const createAndReturnAdUrlFromData = (theAdMasterItem) => {
    ////
    if(
        theAdMasterItem?.add_master_unique_id && 
        theAdMasterItem?.ad_master_seo_url && 
        theAdMasterItem?.ad_master_seo_url.length > 0 && 
        theAdMasterItem?.add_master_unique_id.length > 0
    ){
        ////
        return theAdMasterItem?.ad_master_seo_url + '-qb-' + theAdMasterItem?.add_master_unique_id;
        ////
    }else if(
        theAdMasterItem?.add_master_unique_id && 
        theAdMasterItem?.add_master_unique_id.length > 0
    ){
        ////
        return theAdMasterItem?.add_master_unique_id;
        ////
    }else{
        ////
        return "";
        ////
    }
    ////
};

export const createAndReturnAdUrlFromDetails = (theAdMasterDetails) => {
    ////
    if(theAdMasterDetails?.ad_details_hold_main_data){
        ////
        let theAdMasterItem = {
            add_master_unique_id: theAdMasterDetails?.ad_details_hold_main_data?.ad_details_page_ad_id,
            ad_master_seo_url: theAdMasterDetails?.ad_details_hold_main_data?.seo_data_url
        }
        ////
        return createAndReturnAdUrlFromData(theAdMasterItem);
        ////
    }else{
        ////
        return "";
        ////
    }
    ////
}

export const createBookingRoomCountParams = (currentSelectedGuest,currentSelectedDate,returnType = 1) => {
    ////
    let numberOfRooms = 0;
    let numberOfAdults = 0;
    let startOfDate = null;
    let endOfDate = null;
    ////
    if(
        currentSelectedGuest && 
        typeof currentSelectedGuest === 'object'
        && currentSelectedGuest.adults > 0
        && currentSelectedGuest.rooms > 0 && 
        currentSelectedDate && 
        Array.isArray(currentSelectedDate) &&
        currentSelectedDate.length > 0
    ){
        ////
        numberOfRooms = currentSelectedGuest?.rooms || 0;
        numberOfAdults = currentSelectedGuest?.adults || 0;
        ////
        if(currentSelectedDate.length > 1){
            ////
            startOfDate = currentSelectedDate?.[0]?.fullDate;
            endOfDate = currentSelectedDate?.[currentSelectedDate.length - 1]?.fullDate;
            ////
        }else{
            ////
            startOfDate = currentSelectedDate?.[0].fullDate;
            endOfDate = currentSelectedDate?.[0].fullDate;
            ////
        }
        ////
        if(
            startOfDate && endOfDate && 
            numberOfRooms > 0 && numberOfAdults > 0
        ){
            ////
            if(returnType == 2){
                return {
                    rooms: numberOfRooms,
                    adults: numberOfAdults,
                    checkin: startOfDate,
                    checkout: endOfDate
                };
            }else{
                return `?rooms=${numberOfRooms}&adults=${numberOfAdults}&checkin=${startOfDate}&checkout=${endOfDate}`;
            }
            ////
        }else{
            return null;
        }
        ////
    }else{
        return null;
    }
    ////
}